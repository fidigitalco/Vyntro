import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Programas de treino ilimitados', description: 'O plano gratuito inclui {{limit}} programa ativo.' },
    history: { title: 'Histórico completo de treinos', description: 'Veja todos os treinos registrados. O gratuito mostra os últimos {{days}} dias; os treinos mais antigos continuam salvos.' },
    ai: { title: 'Mais pedidos à IA', description: 'Muito mais perguntas ao treinador de IA e análises de comida por mês.' },
    photos: { title: 'Mais fotos de progresso', description: 'Mantenha um longo registro em fotos do seu progresso.' },
    measurements: { title: 'Medidas corporais ilimitadas', description: 'Registre medidas corporais sempre que quiser.' },
    stats: { title: 'Estatísticas avançadas e relatório', description: 'Volume por músculo, tendências de força, períodos de gráfico maiores e o relatório semanal detalhado.' },
    templates: { title: 'Mais modelos de plano', description: 'Push/Pull/Legs, divisão de 5 dias e planos só com halteres.' },
    compare: { title: 'Comparação de medidas e fotos', description: 'Compare duas datas lado a lado.' },
    csv: { title: 'Exportação CSV', description: 'Exportações de treinos, peso e nutrição prontas para planilhas.' },
  },
  disclosure:
    'Os planos mensal e anual são renovados automaticamente, a menos que sejam cancelados pelo menos 24 horas antes do fim do período atual. A renovação é cobrada na sua conta nas 24 horas anteriores ao fim do período. Gerencie ou cancele a qualquer momento nos ajustes da sua conta da App Store ou do Google Play. O vitalício é uma compra única. Se o Pro terminar, nada é excluído: todos os seus dados continuam neste dispositivo e os limites gratuitos voltam a valer.',
};
