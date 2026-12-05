import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Programas ilimitados', description: 'La versión gratuita incluye {{limit}} programa activo.' },
    history: { title: 'Historial completo', description: 'Ve todos los entrenamientos que registraste. La versión gratuita muestra los últimos {{days}} días; los anteriores siguen guardados.' },
    ai: { title: 'Más consultas de IA', description: 'Muchas más preguntas al coach de IA y escaneos de comida cada mes.' },
    photos: { title: 'Más fotos de progreso', description: 'Guarda un largo registro fotográfico de tu progreso.' },
    measurements: { title: 'Medidas corporales ilimitadas', description: 'Registra tus medidas corporales tan seguido como quieras.' },
    stats: { title: 'Estadísticas e informe avanzados', description: 'Volumen muscular, tendencias de fuerza, rangos de gráfico más largos y el informe semanal detallado.' },
    templates: { title: 'Más plantillas de plan', description: 'Push/Pull/Legs, rutina de 5 días y planes solo con mancuernas.' },
    compare: { title: 'Comparar medidas y fotos', description: 'Compara dos fechas cualesquiera lado a lado.' },
    csv: { title: 'Exportar a CSV', description: 'Exporta entrenamientos, peso y nutrición en formato para hojas de cálculo.' },
  },
  disclosure:
    'Los planes mensual y anual se renuevan automáticamente salvo que se cancelen al menos 24 horas antes del final del periodo actual. La renovación se cobra a tu cuenta dentro de las 24 horas previas al final del periodo. Gestiona o cancela cuando quieras en los ajustes de tu cuenta de App Store o Google Play. El plan de por vida es un pago único. Si Pro termina, no se elimina nada: todos tus datos se quedan en este dispositivo y vuelven a aplicarse los límites gratuitos.',
};
