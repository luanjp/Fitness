import { Hono } from 'hono';
import { z } from 'zod';
import { AsaasClient } from '../lib/asaas';
import { authMiddleware } from '../../worker/middleware/auth';

const app = new Hono<{ Bindings: Env; Variables: { userId: number } }>();

// Apply auth middleware to all routes
app.use('*', authMiddleware);

// Plan definitions
export const PLANS = {
  base: {
    id: 'base',
    name: 'Plano Base',
    price: 0,
    features: [
      'Acesso a treinos básicos',
      'Dashboard de performance',
      'Biblioteca de exercícios',
      'Histórico de treinos',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Plano Pro',
    price: 29.90,
    features: [
      'Tudo do Plano Base',
      'Treinos personalizados avançados',
      'Coach IA com análises detalhadas',
      'Planos nutricionais',
      'Suporte prioritário',
    ],
  },
  elite: {
    id: 'elite',
    name: 'Plano Elite',
    price: 79.90,
    features: [
      'Tudo do Plano Pro',
      'Consultoria individual semanal',
      'Ajustes personalizados ilimitados',
      'Acesso a lives exclusivas',
      'Comunidade VIP',
      'Relatórios avançados de progresso',
    ],
  },
};

const createSubscriptionSchema = z.object({
  planType: z.enum(['pro', 'elite']),
  billingType: z.enum(['BOLETO', 'CREDIT_CARD', 'PIX']),
  billingCycle: z.enum(['MONTHLY', 'QUARTERLY', 'YEARLY']),
});

// Create or update subscription
app.post('/', async (c) => {
  try {
    const userId = c.get('userId');

    const body = await c.req.json();
    const data = createSubscriptionSchema.parse(body);

    const asaasClient = new AsaasClient(c.env.ASAAS_API_KEY);
    const db = c.env.DB;

    // Get user info
    const user = await db
      .prepare('SELECT email, full_name FROM users WHERE id = ?')
      .bind(userId)
      .first<{ email: string; full_name: string }>();

    if (!user) {
      return c.json({ error: 'User not found' }, 404);
    }

    // Check if user already has a subscription record
    const existingSubscription = await db
      .prepare('SELECT asaas_customer_id FROM subscriptions WHERE user_id = ? AND status IN (?, ?)')
      .bind(userId, 'active', 'pending')
      .first<{ asaas_customer_id: string }>();

    let asaasCustomerId: string;

    if (existingSubscription && existingSubscription.asaas_customer_id) {
      // Use existing Asaas customer
      asaasCustomerId = existingSubscription.asaas_customer_id;
    } else {
      // Create new Asaas customer
      const asaasCustomer = await asaasClient.createCustomer({
        name: user.full_name,
        email: user.email,
      });
      asaasCustomerId = asaasCustomer.id;
    }

    // Calculate next due date (7 days from now for first payment)
    const nextDueDate = new Date();
    nextDueDate.setDate(nextDueDate.getDate() + 7);
    const nextDueDateStr = nextDueDate.toISOString().split('T')[0];

    // Get plan price
    const plan = PLANS[data.planType];
    let amount = plan.price;

    // Apply discount for yearly billing
    if (data.billingCycle === 'YEARLY') {
      amount = amount * 12 * 0.8; // 20% discount
    } else if (data.billingCycle === 'QUARTERLY') {
      amount = amount * 3 * 0.9; // 10% discount
    }

    // Create Asaas subscription
    const asaasSubscription = await asaasClient.createSubscription({
      customer: asaasCustomerId,
      billingType: data.billingType,
      value: amount,
      nextDueDate: nextDueDateStr,
      cycle: data.billingCycle,
      description: `${plan.name} - FitFlow`,
    });

    // Save subscription to database
    const now = new Date().toISOString();
    await db
      .prepare(
        `INSERT INTO subscriptions (
          user_id, asaas_customer_id, asaas_subscription_id, plan_type, 
          status, amount, billing_cycle, next_due_date, payment_method, 
          started_at, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        userId,
        asaasCustomerId,
        asaasSubscription.id,
        data.planType,
        'pending',
        amount,
        data.billingCycle,
        nextDueDateStr,
        data.billingType,
        now,
        now,
        now
      )
      .run();

    // Update user profile plan
    await db
      .prepare('UPDATE user_profiles SET current_plan = ?, updated_at = ? WHERE user_id = ?')
      .bind(data.planType, now, userId)
      .run();

    // Get first payment details
    const payments = await asaasClient.getSubscriptionPayments(asaasSubscription.id);
    const firstPayment = payments.data[0];

    return c.json({
      subscription: {
        id: asaasSubscription.id,
        planType: data.planType,
        status: 'pending',
        amount,
        billingCycle: data.billingCycle,
        nextDueDate: nextDueDateStr,
      },
      payment: firstPayment
        ? {
            id: firstPayment.id,
            status: firstPayment.status,
            dueDate: firstPayment.dueDate,
            invoiceUrl: firstPayment.invoiceUrl,
            bankSlipUrl: firstPayment.bankSlipUrl,
            pixQrCode: firstPayment.pixQrCodeUrl,
            pixCopyPaste: firstPayment.pixCopyAndPaste,
          }
        : null,
    });
  } catch (error) {
    console.error('Error creating subscription:', error);
    return c.json({ error: 'Failed to create subscription' }, 500);
  }
});

// Get current subscription
app.get('/current', async (c) => {
  try {
    const userId = c.get('userId');

    const db = c.env.DB;

    const subscription = await db
      .prepare(
        'SELECT * FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC LIMIT 1'
      )
      .bind(userId)
      .first();

    if (!subscription) {
      return c.json({ subscription: null });
    }

    return c.json({ subscription });
  } catch (error) {
    console.error('Error fetching subscription:', error);
    return c.json({ error: 'Failed to fetch subscription' }, 500);
  }
});

// Cancel subscription
app.delete('/cancel', async (c) => {
  try {
    const userId = c.get('userId');

    const asaasClient = new AsaasClient(c.env.ASAAS_API_KEY);
    const db = c.env.DB;

    const subscription = await db
      .prepare('SELECT * FROM subscriptions WHERE user_id = ? AND status = ?')
      .bind(userId, 'active')
      .first<{ id: number; asaas_subscription_id: string }>();

    if (!subscription) {
      return c.json({ error: 'No active subscription found' }, 404);
    }

    // Cancel in Asaas
    await asaasClient.cancelSubscription(subscription.asaas_subscription_id);

    // Update database
    const now = new Date().toISOString();
    await db
      .prepare(
        'UPDATE subscriptions SET status = ?, canceled_at = ?, updated_at = ? WHERE id = ?'
      )
      .bind('canceled', now, now, subscription.id)
      .run();

    // Downgrade user to base plan
    await db
      .prepare('UPDATE user_profiles SET current_plan = ?, updated_at = ? WHERE user_id = ?')
      .bind('base', now, userId)
      .run();

    return c.json({ success: true });
  } catch (error) {
    console.error('Error canceling subscription:', error);
    return c.json({ error: 'Failed to cancel subscription' }, 500);
  }
});

// Get subscription invoices
app.get('/invoices', async (c) => {
  try {
    const userId = c.get('userId');

    const db = c.env.DB;

    const subscription = await db
      .prepare('SELECT id FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC LIMIT 1')
      .bind(userId)
      .first<{ id: number }>();

    if (!subscription) {
      return c.json({ invoices: [] });
    }

    const invoices = await db
      .prepare(
        'SELECT * FROM subscription_invoices WHERE subscription_id = ? ORDER BY created_at DESC'
      )
      .bind(subscription.id)
      .all();

    return c.json({ invoices: invoices.results });
  } catch (error) {
    console.error('Error fetching invoices:', error);
    return c.json({ error: 'Failed to fetch invoices' }, 500);
  }
});

// Webhook endpoint for Asaas notifications
app.post('/webhook', async (c) => {
  try {
    const event = await c.req.json();
    const db = c.env.DB;
    const now = new Date().toISOString();

    console.log('Asaas webhook received:', event);

    // Handle payment events
    if (event.event === 'PAYMENT_RECEIVED' || event.event === 'PAYMENT_CONFIRMED') {
      const payment = event.payment;

      // Find subscription by Asaas subscription ID
      if (payment.subscription) {
        const subscription = await db
          .prepare('SELECT * FROM subscriptions WHERE asaas_subscription_id = ?')
          .bind(payment.subscription)
          .first<{ id: number }>();

        if (subscription) {
          // Update subscription status to active
          await db
            .prepare('UPDATE subscriptions SET status = ?, updated_at = ? WHERE id = ?')
            .bind('active', now, subscription.id)
            .run();

          // Update or create invoice record
          const existingInvoice = await db
            .prepare('SELECT id FROM subscription_invoices WHERE asaas_payment_id = ?')
            .bind(payment.id)
            .first<{ id: number }>();

          if (existingInvoice) {
            await db
              .prepare(
                'UPDATE subscription_invoices SET status = ?, payment_date = ?, updated_at = ? WHERE id = ?'
              )
              .bind('paid', now, now, existingInvoice.id)
              .run();
          } else {
            await db
              .prepare(
                `INSERT INTO subscription_invoices (
                  subscription_id, asaas_payment_id, amount, status, 
                  due_date, payment_date, invoice_url, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
              )
              .bind(
                subscription.id,
                payment.id,
                payment.value,
                'paid',
                payment.dueDate,
                now,
                payment.invoiceUrl || null,
                now,
                now
              )
              .run();
          }
        }
      }
    }

    // Handle subscription events
    if (event.event === 'SUBSCRIPTION_CREATED' || event.event === 'SUBSCRIPTION_UPDATED') {
      const subscription = event.subscription;

      await db
        .prepare(
          'UPDATE subscriptions SET status = ?, next_due_date = ?, updated_at = ? WHERE asaas_subscription_id = ?'
        )
        .bind(
          subscription.status.toLowerCase(),
          subscription.nextDueDate,
          now,
          subscription.id
        )
        .run();
    }

    return c.json({ received: true });
  } catch (error) {
    console.error('Error processing webhook:', error);
    return c.json({ error: 'Webhook processing failed' }, 500);
  }
});

export default app;
