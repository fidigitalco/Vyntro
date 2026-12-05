import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: "Historique des séances",
  sessions: { one: "{{count}}{{more}} séance", other: "{{count}}{{more}} séances" },
  minutes: "{{count}} min",
  emptyTitle: "Aucune séance",
  emptyBody: "Les séances terminées apparaissent ici.",
  olderTitle: {
    one: "{{count}} séance plus ancienne",
    other: "{{count}} séances plus anciennes",
  },
  olderBody: "La version gratuite affiche les {{days}} derniers jours. Les séances plus anciennes restent sauvegardées et réapparaissent avec Pro.",
};
