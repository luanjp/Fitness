import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Crown, Zap, Star } from 'lucide-react';
import { plans } from '../data/plans';
import { useSubscription } from '../hooks/useSubscription';
import { useUserStore } from '../store/useUserStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const Plans: React.FC = () => {
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);
  const { createSubscription } = useSubscription();
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'elite' | null>(null);
  const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'YEARLY'>('MONTHLY');
  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'BOLETO' | 'CREDIT_CARD'>('PIX');
  const [loading, setLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const currentPlan = profile?.currentPlan || 'base';

  const handleSelectPlan = (planId: 'base' | 'pro' | 'elite') => {
    if (planId === 'base') {
      return;
    }
    setSelectedPlan(planId);
    setShowPayment(true);
  };

  const handleSubscribe = async () => {
    if (!selectedPlan) return;

    setLoading(true);
    try {
      const result = await createSubscription({
        planType: selectedPlan,
        billingType: paymentMethod,
        billingCycle,
      });

      // Show payment details
      if (result.payment) {
        if (paymentMethod === 'PIX' && result.payment.pixQrCode) {
          alert('QR Code PIX gerado! Copie o código PIX para pagar.');
          if (result.payment.pixCopyPaste) {
            navigator.clipboard.writeText(result.payment.pixCopyPaste);
          }
        } else if (paymentMethod === 'BOLETO' && result.payment.bankSlipUrl) {
          window.open(result.payment.bankSlipUrl, '_blank');
        }
      }

      navigate('/subscription');
    } catch (error) {
      console.error('Error creating subscription:', error);
      alert('Erro ao criar assinatura. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'pro':
        return <Zap className="w-6 h-6" />;
      case 'elite':
        return <Crown className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  const getPlanColor = (color: string) => {
    switch (color) {
      case 'emerald':
        return 'from-emerald-500 to-teal-600';
      case 'purple':
        return 'from-purple-500 to-pink-600';
      default:
        return 'from-slate-500 to-slate-700';
    }
  };

  if (showPayment && selectedPlan) {
    const plan = plans.find(p => p.id === selectedPlan)!;
    const price = billingCycle === 'YEARLY' ? plan.yearlyPrice : plan.price;
    const monthlyEquivalent = billingCycle === 'YEARLY' ? price / 12 : price;

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Button variant="ghost" size="sm" onClick={() => setShowPayment(false)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <div className="text-center mb-8">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${getPlanColor(plan.color)} text-white mb-4`}>
                {getPlanIcon(plan.id)}
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h2>
              <div className="text-3xl font-bold text-slate-800">
                R$ {monthlyEquivalent.toFixed(2)}
                <span className="text-lg text-slate-600 font-normal">/mês</span>
              </div>
              {billingCycle === 'YEARLY' && (
                <p className="text-sm text-emerald-600 mt-2">
                  R$ {price.toFixed(2)}/ano - Economize 20%
                </p>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Período de cobrança
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setBillingCycle('MONTHLY')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      billingCycle === 'MONTHLY'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-800">Mensal</div>
                    <div className="text-sm text-slate-600">R$ {plan.price.toFixed(2)}/mês</div>
                  </button>
                  <button
                    onClick={() => setBillingCycle('YEARLY')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      billingCycle === 'YEARLY'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-800">Anual</div>
                    <div className="text-sm text-emerald-600">Economize 20%</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Forma de pagamento
                </label>
                <div className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod('PIX')}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      paymentMethod === 'PIX'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-800">PIX</div>
                    <div className="text-sm text-slate-600">Aprovação instantânea</div>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('BOLETO')}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      paymentMethod === 'BOLETO'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-800">Boleto Bancário</div>
                    <div className="text-sm text-slate-600">Aprovação em até 2 dias úteis</div>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('CREDIT_CARD')}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      paymentMethod === 'CREDIT_CARD'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-semibold text-slate-800">Cartão de Crédito</div>
                    <div className="text-sm text-slate-600">Aprovação rápida</div>
                  </button>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleSubscribe}
                disabled={loading}
              >
                {loading ? 'Processando...' : 'Confirmar Assinatura'}
              </Button>

              <p className="text-xs text-center text-slate-500">
                Ao confirmar, você concorda com nossos termos de serviço e política de privacidade.
                Você pode cancelar a qualquer momento.
              </p>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <h1 className="text-xl font-bold text-slate-800">Planos e Preços</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Escolha o plano ideal para você
          </h2>
          <p className="text-lg text-slate-600">
            Comece grátis ou desbloqueie recursos premium
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative ${
                plan.highlighted
                  ? 'border-2 border-emerald-500 shadow-xl'
                  : currentPlan === plan.id
                  ? 'border-2 border-blue-500'
                  : ''
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Mais Popular
                  </div>
                </div>
              )}
              
              {currentPlan === plan.id && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Plano Atual
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${getPlanColor(plan.color)} text-white mb-4`}>
                  {getPlanIcon(plan.id)}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                <p className="text-slate-600 mb-4">{plan.description}</p>
                <div className="text-4xl font-bold text-slate-800">
                  {plan.price === 0 ? 'Grátis' : `R$ ${plan.price.toFixed(2)}`}
                  {plan.price > 0 && (
                    <span className="text-lg text-slate-600 font-normal">/mês</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? 'primary' : 'outline'}
                fullWidth
                onClick={() => handleSelectPlan(plan.id)}
                disabled={currentPlan === plan.id || plan.id === 'base'}
              >
                {currentPlan === plan.id
                  ? 'Plano Atual'
                  : plan.id === 'base'
                  ? 'Plano Grátis'
                  : 'Assinar Agora'}
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600">
            Todas as assinaturas podem ser canceladas a qualquer momento
          </p>
        </div>
      </main>
    </div>
  );
};
