import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: 'Erkenntnisse',
  subtitle: 'Basierend auf deinen eigenen Daten.',
  weekTargetMet: {
    one: 'Du hast diese Woche {{count}} Training absolviert – dein Wochenziel ist erreicht.',
    other: 'Du hast diese Woche {{count}} Trainings absolviert – dein Wochenziel ist erreicht.',
  },
  weekBehind: '{{done}} von {{target}} geplanten Trainings diese Woche erledigt.',
  manyTrainingDays: 'Du hast an {{count}} der letzten 7 Tage trainiert. Geplante Ruhetage gehören zu den meisten Programmen.',
  proteinBelow: {
    one: 'An {{count}} zuletzt erfassten Tag lag dein Protein unter dem Ziel.',
    other: 'An den letzten {{count}} erfassten Tagen lag dein Protein unter dem Ziel.',
  },
  proteinMet: {
    one: 'An {{count}} zuletzt erfassten Tag hast du dein Proteinziel erreicht.',
    other: 'An jedem der letzten {{count}} erfassten Tage hast du dein Proteinziel erreicht.',
  },
  lowVolume: 'Du hast diese Woche weniger direkte Sätze für {{muscle}} erfasst ({{sets}}).',
  strengthUp: '{{exercise}}: geschätztes 1RM um {{pct}} % gestiegen in {{weeks}} Wochen.',
  stalled: '{{exercise}}: seit 3 Einheiten dasselbe Höchstgewicht. Der Zielvorschlag zeigt, wie du weiter vorankommst.',
  weightChange: 'Körpergewicht {{change}} in {{days}} Tagen.',
  weightStable: 'Körpergewicht stabil seit {{days}} Tagen.',
  empty: 'Erfasse ein paar Trainings und Mahlzeiten – Erkenntnisse erscheinen, sobald genug Daten da sind.',
  openReport: 'Wochenbericht öffnen',
};
