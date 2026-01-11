import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';

interface Subscription {
  id: number;
  planType: 'base' | 'pro' | 'elite';
  status: string;
  amount: number;
  billingCycle: string;
  nextDueDate: string;
  canceledAt?: string;
}

export const useSubscription = () => {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const fetchSubscription = async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/subscriptions/current', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setSubscription(data.subscription);
      }
    } catch (error) {
      console.error('Error fetching subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, [isAuthenticated]);

  const createSubscription = async (data: {
    planType: 'pro' | 'elite';
    billingType: 'BOLETO' | 'CREDIT_CARD' | 'PIX';
    billingCycle: 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
  }) => {
    if (!isAuthenticated) throw new Error('Not authenticated');

    const response = await fetch('/api/subscriptions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create subscription');
    }

    const result = await response.json();
    await fetchSubscription();
    return result;
  };

  const cancelSubscription = async () => {
    if (!isAuthenticated) throw new Error('Not authenticated');

    const response = await fetch('/api/subscriptions/cancel', {
      method: 'DELETE',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to cancel subscription');
    }

    await fetchSubscription();
  };

  return {
    subscription,
    loading,
    createSubscription,
    cancelSubscription,
    refetch: fetchSubscription,
  };
};
