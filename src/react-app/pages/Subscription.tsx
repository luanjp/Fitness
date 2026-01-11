import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Calendar, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useSubscription } from '../hooks/useSubscription';
import { useUserStore } from '../store/useUserStore';
import { getPlanById } from '../data/plans';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const Subscription: React.FC = () => {
  const navigate = useNavigate();
  const { subscription, loading, cancelSubscription } = useSubscription();
  const profile = useUserStore((state) => state.profile);
  const updatePlan = useUserStore((state) => state.updatePlan);

  const handleCancelSubscription = async () => {
    if (!confirm('Tem certeza que deseja cancelar sua assinatura?')) {
      return;
    }

    try {
      await cancelSubscription();
      updatePlan('base');
      alert('Assinatura cancelada com sucesso');
    } catch (error) {
      console.error('Error canceling subscription:', error);
      alert('Erro ao cancelar assinatura');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Carregando...</p>
        </div>
      </div>
    );
  }

  const currentPlan = getPlanById(profile?.currentPlan || 'base');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            Ativa
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-sm font-medium">
            <AlertCircle className="w-4 h-4" />
            Aguardando Pagamento
          </span>
        );
      case 'canceled':
        return (
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
            <AlertCircle className="w-4 h-4" />
            Cancelada
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
            {status}
          </span>
        );
    }
  };

  const getBillingCycleLabel = (cycle: string) => {
    switch (cycle) {
      case 'MONTHLY':
        return 'Mensal';
      case 'QUARTERLY':
        return 'Trimestral';
      case 'YEARLY':
        return 'Anual';
      default:
        return cycle;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <h1 className="text-xl font-bold text-slate-800">Minha Assinatura</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Current Plan */}
          <Card>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  {currentPlan?.name}
                </h2>
                <p className="text-slate-600">{currentPlan?.description}</p>
              </div>
              {subscription && (
                <div>{getStatusBadge(subscription.status)}</div>
              )}
            </div>

            {currentPlan && currentPlan.id !== 'base' && (
              <ul className="space-y-2 mb-6">
                {currentPlan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            {!subscription || subscription.status === 'canceled' ? (
              <Button variant="primary" onClick={() => navigate('/plans')}>
                Escolher Plano
              </Button>
            ) : null}
          </Card>

          {/* Subscription Details */}
          {subscription && subscription.status !== 'canceled' && (
            <>
              <Card>
                <h3 className="text-lg font-bold text-slate-800 mb-4">
                  Detalhes da Assinatura
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-slate-200">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-slate-400" />
                      <span className="text-slate-700">Valor</span>
                    </div>
                    <span className="font-semibold text-slate-800">
                      R$ {subscription.amount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-200">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-slate-400" />
                      <span className="text-slate-700">Ciclo de Cobrança</span>
                    </div>
                    <span className="font-semibold text-slate-800">
                      {getBillingCycleLabel(subscription.billingCycle)}
                    </span>
                  </div>
                  {subscription.nextDueDate && subscription.status === 'active' && (
                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-slate-400" />
                        <span className="text-slate-700">Próxima Cobrança</span>
                      </div>
                      <span className="font-semibold text-slate-800">
                        {new Date(subscription.nextDueDate).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  )}
                </div>
              </Card>

              {subscription.status === 'pending' && (
                <Card className="bg-yellow-50 border-2 border-yellow-200">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-yellow-900 mb-2">
                        Pagamento Pendente
                      </h3>
                      <p className="text-yellow-800 mb-4">
                        Sua assinatura será ativada assim que o pagamento for confirmado.
                        Isso pode levar alguns minutos (PIX) ou até 2 dias úteis (boleto).
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Cancel Subscription */}
              {subscription.status === 'active' && (
                <Card>
                  <h3 className="text-lg font-bold text-slate-800 mb-4">
                    Gerenciar Assinatura
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-slate-700 mb-2">
                          Deseja mudar de plano ou cancelar sua assinatura?
                        </p>
                        <p className="text-sm text-slate-500">
                          Ao cancelar, você manterá acesso aos recursos premium até o fim do período pago.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => navigate('/plans')}>
                        Mudar Plano
                      </Button>
                      <Button variant="outline" onClick={handleCancelSubscription}>
                        Cancelar Assinatura
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </>
          )}

          {/* Free Plan CTA */}
          {(!subscription || profile?.currentPlan === 'base') && (
            <Card className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
              <div className="text-center py-4">
                <h3 className="text-2xl font-bold mb-2">
                  Desbloqueie Todo o Potencial
                </h3>
                <p className="text-white/90 mb-6">
                  Upgrade para Pro ou Elite e acelere seus resultados
                </p>
                <Button
                  variant="outline"
                  className="bg-white text-emerald-600 hover:bg-white/90 border-0"
                  onClick={() => navigate('/plans')}
                >
                  Ver Planos
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};
