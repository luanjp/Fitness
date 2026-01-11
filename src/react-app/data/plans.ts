export interface Plan {
  id: 'base' | 'pro' | 'elite';
  name: string;
  price: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  highlighted?: boolean;
  color: string;
}

export const plans: Plan[] = [
  {
    id: 'base',
    name: 'Plano Base',
    price: 0,
    yearlyPrice: 0,
    description: 'Comece sua jornada fitness',
    color: 'slate',
    features: [
      'Acesso a treinos básicos',
      'Dashboard de performance',
      'Biblioteca de exercícios',
      'Histórico de treinos',
    ],
  },
  {
    id: 'pro',
    name: 'Plano Pro',
    price: 29.90,
    yearlyPrice: 287.04, // 20% discount
    description: 'Para resultados acelerados',
    color: 'emerald',
    highlighted: true,
    features: [
      'Tudo do Plano Base',
      'Treinos personalizados avançados',
      'Coach IA com análises detalhadas',
      'Planos nutricionais',
      'Suporte prioritário',
    ],
  },
  {
    id: 'elite',
    name: 'Plano Elite',
    price: 79.90,
    yearlyPrice: 767.04, // 20% discount
    description: 'Máximo desempenho e acompanhamento',
    color: 'purple',
    features: [
      'Tudo do Plano Pro',
      'Consultoria individual semanal',
      'Ajustes personalizados ilimitados',
      'Acesso a lives exclusivas',
      'Comunidade VIP',
      'Relatórios avançados de progresso',
    ],
  },
];

export const getPlanById = (id: string): Plan | undefined => {
  return plans.find(p => p.id === id);
};
