import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Cuerpo completo · 2 días', description: 'Dos sesiones de cuerpo completo por semana. Un punto de partida simple y sostenible.' },
    fb3: { name: 'Cuerpo completo · 3 días', description: 'Tres sesiones de cuerpo completo con un día de descanso entre cada una. Ideal para principiantes.' },
    ul4: { name: 'Torso / Pierna · 4 días', description: 'Cada músculo se entrena dos veces por semana en dos días de torso y dos de pierna.' },
    bw3: { name: 'Peso corporal · 3 días', description: 'Sesiones de cuerpo completo con poco o ningún equipo. Suma reps y luego variantes más difíciles.' },
    db3: { name: 'Mancuernas cuerpo completo · 3 días', description: 'Tres sesiones de cuerpo completo usando solo mancuernas y un banco.' },
    ppl3: { name: 'Push / Pull / Legs · 3 días', description: 'Cada sesión se centra en un patrón de movimiento. Cada músculo se entrena una vez por semana.' },
    pplul5: { name: 'PPL + Torso/Pierna · 5 días', description: 'Empuje, tirón y pierna, seguidos de un día de torso y uno de pierna. Para levantadores con experiencia.' },
  },
  days: {
    fullBodyA: 'Cuerpo completo A',
    fullBodyB: 'Cuerpo completo B',
    fullBodyC: 'Cuerpo completo C',
    upperA: 'Torso A',
    upperB: 'Torso B',
    lowerA: 'Pierna A',
    lowerB: 'Pierna B',
    bodyweightA: 'Peso corporal A',
    bodyweightB: 'Peso corporal B',
    bodyweightC: 'Peso corporal C',
    dumbbellA: 'Mancuernas A',
    dumbbellB: 'Mancuernas B',
    dumbbellC: 'Mancuernas C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'Torso',
    lower: 'Pierna',
  },
};
