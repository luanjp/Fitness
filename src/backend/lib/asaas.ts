// Asaas API Integration

const ASAAS_API_URL = 'https://www.asaas.com/api/v3';

export interface AsaasCustomer {
  id: string;
  name: string;
  email: string;
  cpfCnpj?: string;
  phone?: string;
}

export interface AsaasSubscription {
  id: string;
  customer: string;
  billingType: 'BOLETO' | 'CREDIT_CARD' | 'PIX';
  value: number;
  nextDueDate: string;
  cycle: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'SEMIANNUALLY' | 'YEARLY';
  description?: string;
  status: 'ACTIVE' | 'EXPIRED' | 'INACTIVE';
}

export interface AsaasPayment {
  id: string;
  customer: string;
  subscription?: string;
  billingType: 'BOLETO' | 'CREDIT_CARD' | 'PIX';
  value: number;
  dueDate: string;
  status: 'PENDING' | 'RECEIVED' | 'CONFIRMED' | 'OVERDUE' | 'REFUNDED' | 'RECEIVED_IN_CASH' | 'REFUND_REQUESTED';
  invoiceUrl?: string;
  bankSlipUrl?: string;
  pixQrCodeUrl?: string;
  pixCopyAndPaste?: string;
}

export class AsaasClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(method: string, endpoint: string, data?: any) {
    const url = `${ASAAS_API_URL}${endpoint}`;
    
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'access_token': this.apiKey,
      },
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(`Asaas API error: ${response.status} - ${JSON.stringify(error)}`);
    }

    return response.json();
  }

  // Customer methods
  async createCustomer(data: {
    name: string;
    email: string;
    cpfCnpj?: string;
    phone?: string;
  }): Promise<AsaasCustomer> {
    return this.request('POST', '/customers', data) as Promise<AsaasCustomer>;
  }

  async getCustomer(customerId: string): Promise<AsaasCustomer> {
    return this.request('GET', `/customers/${customerId}`) as Promise<AsaasCustomer>;
  }

  async updateCustomer(customerId: string, data: Partial<AsaasCustomer>): Promise<AsaasCustomer> {
    return this.request('POST', `/customers/${customerId}`, data) as Promise<AsaasCustomer>;
  }

  // Subscription methods
  async createSubscription(data: {
    customer: string;
    billingType: 'BOLETO' | 'CREDIT_CARD' | 'PIX';
    value: number;
    nextDueDate: string;
    cycle: 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
    description?: string;
  }): Promise<AsaasSubscription> {
    return this.request('POST', '/subscriptions', data) as Promise<AsaasSubscription>;
  }

  async getSubscription(subscriptionId: string): Promise<AsaasSubscription> {
    return this.request('GET', `/subscriptions/${subscriptionId}`) as Promise<AsaasSubscription>;
  }

  async updateSubscription(
    subscriptionId: string,
    data: Partial<AsaasSubscription>
  ): Promise<AsaasSubscription> {
    return this.request('POST', `/subscriptions/${subscriptionId}`, data) as Promise<AsaasSubscription>;
  }

  async cancelSubscription(subscriptionId: string): Promise<AsaasSubscription> {
    return this.request('DELETE', `/subscriptions/${subscriptionId}`) as Promise<AsaasSubscription>;
  }

  // Payment methods
  async getPayment(paymentId: string): Promise<AsaasPayment> {
    return this.request('GET', `/payments/${paymentId}`) as Promise<AsaasPayment>;
  }

  async getSubscriptionPayments(subscriptionId: string): Promise<{ data: AsaasPayment[] }> {
    return this.request('GET', `/payments?subscription=${subscriptionId}`) as Promise<{ data: AsaasPayment[] }>;
  }
}
