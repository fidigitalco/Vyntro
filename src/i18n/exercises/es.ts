import type { ExerciseTextMap } from './types';
import { exercisesMoreA_es } from './more/es-a';
import { exercisesMoreB_es } from './more/es-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Pecho ----------
  bench_press: {
    name: 'Press de banca con barra',
    instructions: 'Acuéstate en el banco con los ojos bajo la barra. Agarra un poco más ancho que los hombros, con las escápulas hacia atrás. Baja la barra con control a la mitad del pecho y luego empuja hacia arriba y un poco hacia atrás.',
    safetyNotes: 'Usa un compañero que te asista o barras de seguridad cuando entrenes cerca del fallo. Mantén los pies firmes y no rebotes la barra en el pecho.',
  },
  incline_db_press: {
    name: 'Press inclinado con mancuernas',
    instructions: 'Ajusta el banco a unos 30°. Empuja las mancuernas sobre la parte alta del pecho y luego bájalas a los lados del pecho con los codos ligeramente pegados.',
    safetyNotes: 'Lleva las mancuernas al pecho antes de recostarte y antes de incorporarte.',
  },
  db_bench_press: {
    name: 'Press de banca con mancuernas',
    instructions: 'Acuéstate en un banco plano con las mancuernas sobre el pecho. Baja con control hasta sentir estiramiento en el pecho y vuelve a empujar hacia arriba.',
    safetyNotes: 'Controla la posición baja; no dejes que los codos caigan muy por debajo del banco.',
  },
  incline_bench_press: {
    name: 'Press inclinado con barra',
    instructions: 'En un banco inclinado, baja la barra a la parte alta del pecho y empújala de vuelta sobre los hombros.',
    safetyNotes: 'Usa barras de seguridad o un compañero cerca del fallo.',
  },
  machine_chest_press: {
    name: 'Press de pecho en máquina',
    instructions: 'Ajusta el asiento para que los agarres queden a la altura de la mitad del pecho. Empuja hasta que los brazos estén casi rectos y vuelve despacio.',
    safetyNotes: 'Mantén la espalda contra el respaldo todo el tiempo.',
  },
  cable_fly: {
    name: 'Aperturas en polea',
    instructions: 'Con los codos ligeramente flexionados, junta los agarres frente al pecho en un arco amplio y vuelve a abrir con control.',
    safetyNotes: 'Mantén fijo el ángulo del codo; no lo conviertas en un press.',
  },
  push_up: {
    name: 'Flexiones',
    instructions: 'Manos un poco más abiertas que los hombros, cuerpo en línea recta. Baja el pecho hacia el suelo y vuelve a empujar hacia arriba.',
    safetyNotes: 'Apoya las manos en algo elevado para hacerlo más fácil. No dejes que la cadera se hunda.',
  },
  dip: {
    name: 'Fondos en paralelas',
    instructions: 'Sostente en barras paralelas, inclínate un poco hacia delante y baja hasta que los hombros queden justo por debajo de los codos; luego empuja hacia arriba.',
    safetyNotes: 'Baja solo hasta donde tus hombros estén cómodos.',
  },
  assisted_dip: {
    name: 'Fondos asistidos (máquina)',
    instructions: 'Arrodíllate en la plataforma de asistencia y haz un fondo. Más asistencia lo hace más fácil.',
    safetyNotes: 'Sube y baja de la plataforma con cuidado.',
  },
  // ---------- Espalda ----------
  deadlift: {
    name: 'Peso muerto',
    instructions: 'Barra sobre la mitad del pie. Flexiona la cadera para agarrarla, aprieta el core y empuja el suelo manteniendo la barra cerca. Ponte de pie erguido y baja con control.',
    safetyNotes: 'Mantén la columna neutra y la barra cerca del cuerpo. Aprende el movimiento primero con poco peso.',
  },
  barbell_row: {
    name: 'Remo con barra',
    instructions: 'Inclínate desde la cadera con la espalda recta. Tira de la barra hacia las costillas bajas juntando las escápulas y baja con control.',
    safetyNotes: 'Mantén estable el ángulo del torso; no subas el peso a tirones.',
  },
  db_row: {
    name: 'Remo con mancuerna a una mano',
    instructions: 'Apóyate en un banco. Tira de la mancuerna hacia la cadera y baja hasta que el brazo quede recto.',
    safetyNotes: 'Mantén la espalda recta y no gires el torso.',
  },
  lat_pulldown: {
    name: 'Jalón al pecho',
    instructions: 'Agarra la barra un poco más ancho que los hombros. Llévala a la parte alta del pecho bajando los codos y vuelve despacio.',
    safetyNotes: 'No te inclines mucho hacia atrás ni tires por detrás de la nuca.',
  },
  pull_up: {
    name: 'Dominadas',
    instructions: 'Cuélgate con agarre prono. Sube hasta que la barbilla pase la barra y baja con control hasta colgar por completo.',
    safetyNotes: 'Usa la variante asistida o bandas si aún no puedes hacer repeticiones completas.',
  },
  assisted_pull_up: {
    name: 'Dominadas asistidas (máquina)',
    instructions: 'Arrodíllate o párate en la plataforma de asistencia y haz una dominada. Más asistencia lo hace más fácil.',
    safetyNotes: 'Sube y baja de la plataforma con cuidado.',
  },
  seated_cable_row: {
    name: 'Remo sentado en polea',
    instructions: 'Siéntate erguido, tira del agarre hacia el abdomen juntando las escápulas y luego deja que los brazos se extiendan por completo.',
    safetyNotes: 'Mantén el torso casi quieto; no te balancees.',
  },
  chest_supported_row: {
    name: 'Remo con apoyo en el pecho',
    instructions: 'Con el pecho contra el respaldo, tira de los agarres hacia atrás hasta que los codos pasen el torso y vuelve despacio.',
    safetyNotes: 'Mantén el pecho en contacto con el respaldo.',
  },
  inverted_row: {
    name: 'Remo invertido',
    instructions: 'Cuélgate bajo una barra o anillas con el cuerpo recto. Lleva el pecho a la barra y baja con control.',
    safetyNotes: 'Flexiona las rodillas para hacerlo más fácil.',
  },
  // ---------- Hombros ----------
  overhead_press: {
    name: 'Press militar',
    instructions: 'De pie, con la barra delante de los hombros. Aprieta el core y empuja por encima de la cabeza, moviendo la cabeza un poco hacia atrás para dejar pasar la barra; luego baja.',
    safetyNotes: 'Evita arquear demasiado la zona lumbar; aprieta los glúteos.',
  },
  db_shoulder_press: {
    name: 'Press de hombros con mancuernas',
    instructions: 'Sentado o de pie, empuja las mancuernas desde la altura de los hombros hasta arriba y baja con control.',
    safetyNotes: 'Usa un banco con respaldo si tiendes a arquear la espalda.',
  },
  lateral_raise: {
    name: 'Elevaciones laterales con mancuernas',
    instructions: 'Con los codos ligeramente flexionados, sube las mancuernas hacia los lados hasta la altura de los hombros y baja despacio.',
    safetyNotes: 'Usa poco peso; no te balancees.',
  },
  cable_lateral_raise: {
    name: 'Elevación lateral en polea',
    instructions: 'De lado a una polea baja, sube el agarre hacia el lado hasta la altura del hombro y baja despacio.',
    safetyNotes: 'Mantén el movimiento suave y controlado.',
  },
  face_pull: {
    name: 'Face pull',
    instructions: 'Con una cuerda a la altura de la cara, tira hacia la cara separando la cuerda y girando las manos hacia atrás.',
    safetyNotes: 'Usa cargas moderadas y mantén los hombros abajo.',
  },
  rear_delt_fly: {
    name: 'Pec deck inverso',
    instructions: 'De frente al respaldo, lleva los agarres hacia atrás en un arco amplio, guiando con los codos, y vuelve despacio.',
    safetyNotes: 'Mantén el pecho apoyado en el respaldo.',
  },
  // ---------- Brazos ----------
  barbell_curl: {
    name: 'Curl con barra',
    instructions: 'Con los codos pegados a los costados, sube la barra hacia los hombros y baja por completo.',
    safetyNotes: 'No balancees el torso para subir el peso.',
  },
  db_curl: {
    name: 'Curl con mancuernas',
    instructions: 'Sube las mancuernas girando las palmas hacia arriba y baja con control hasta extender por completo.',
    safetyNotes: 'Mantén los codos cerca del cuerpo.',
  },
  hammer_curl: {
    name: 'Curl martillo',
    instructions: 'Con las palmas enfrentadas, sube las mancuernas y baja despacio.',
    safetyNotes: 'No te balancees.',
  },
  cable_curl: {
    name: 'Curl en polea',
    instructions: 'De frente a una polea baja, sube la barra o el agarre y baja despacio.',
    safetyNotes: 'Mantén los codos quietos.',
  },
  triceps_pushdown: {
    name: 'Extensión de tríceps en polea',
    instructions: 'Con los codos pegados a los costados, empuja la barra o la cuerda hacia abajo hasta estirar los brazos y vuelve despacio.',
    safetyNotes: 'Mantén los codos fijos; no te inclines sobre el peso.',
  },
  overhead_triceps_ext: {
    name: 'Extensión de tríceps sobre la cabeza en polea',
    instructions: 'De espaldas a la polea, extiende los brazos por encima de la cabeza desde los codos flexionados y vuelve despacio.',
    safetyNotes: 'Pon un pie adelantado para tener equilibrio.',
  },
  skull_crusher: {
    name: 'Press francés con barra Z',
    instructions: 'Acostado en un banco, baja la barra hacia la frente o detrás de la cabeza flexionando los codos y luego extiende.',
    safetyNotes: 'Usa cargas moderadas y controla la bajada.',
  },
  close_grip_bench: {
    name: 'Press de banca con agarre cerrado',
    instructions: 'Press de banca con las manos a la anchura de los hombros, manteniendo los codos más cerca del cuerpo.',
    safetyNotes: 'Usa un compañero o barras de seguridad cerca del fallo.',
  },
  // ---------- Piernas ----------
  back_squat: {
    name: 'Sentadilla trasera con barra',
    instructions: 'Barra en la parte alta de la espalda, pies a la anchura de los hombros. Aprieta el core, baja entre las caderas hasta una profundidad cómoda y sube.',
    safetyNotes: 'Haz sentadillas dentro de un rack con las barras de seguridad justo por debajo de tu posición más baja.',
  },
  front_squat: {
    name: 'Sentadilla frontal',
    instructions: 'Barra apoyada delante de los hombros, codos altos. Baja manteniendo el torso erguido y sube.',
    safetyNotes: 'Usa barras de seguridad. Suelta la barra hacia delante si pierdes la posición.',
  },
  goblet_squat: {
    name: 'Sentadilla goblet',
    instructions: 'Sostén una mancuerna junto al pecho. Baja entre las rodillas con el torso erguido y sube.',
    safetyNotes: 'Mantén los talones apoyados.',
  },
  leg_press: {
    name: 'Prensa de piernas',
    instructions: 'Pies en la plataforma a la anchura de los hombros. Baja hasta flexionar bien las rodillas sin que se despegue la zona lumbar y empuja.',
    safetyNotes: 'No bloquees las rodillas con fuerza arriba; mantén la zona lumbar en el respaldo.',
  },
  hack_squat: {
    name: 'Sentadilla hack (máquina)',
    instructions: 'Con la espalda contra el respaldo, baja hasta una profundidad cómoda y vuelve a subir con fuerza.',
    safetyNotes: 'Activa los seguros antes de salir de la máquina.',
  },
  leg_extension: {
    name: 'Extensión de piernas',
    instructions: 'Extiende las rodillas hasta que las piernas queden rectas, haz una breve pausa y baja despacio.',
    safetyNotes: 'Alinea la rodilla con el eje de giro de la máquina.',
  },
  bulgarian_split_squat: {
    name: 'Sentadilla búlgara',
    instructions: 'Con el pie trasero sobre un banco, baja la rodilla de atrás hacia el suelo y sube empujando con el pie delantero.',
    safetyNotes: 'Empieza con tu peso corporal para encontrar el equilibrio.',
  },
  walking_lunge: {
    name: 'Zancadas caminando',
    instructions: 'Da un paso al frente y baja la rodilla de atrás hacia el suelo; luego avanza a la siguiente repetición.',
    safetyNotes: 'Asegúrate de tener el camino despejado.',
  },
  bodyweight_squat: {
    name: 'Sentadilla con peso corporal',
    instructions: 'Pies a la anchura de los hombros, baja entre las caderas y vuelve a subir.',
    safetyNotes: 'Sujétate de un apoyo si te cuesta mantener el equilibrio.',
  },
  romanian_deadlift: {
    name: 'Peso muerto rumano',
    instructions: 'Rodillas ligeramente flexionadas, lleva la cadera atrás y baja la barra pegada a las piernas hasta sentir estiramiento en los isquiotibiales; luego sube.',
    safetyNotes: 'Mantén la columna neutra; baja solo hasta donde puedas sin redondear la espalda.',
  },
  db_romanian_deadlift: {
    name: 'Peso muerto rumano con mancuernas',
    instructions: 'Flexiona la cadera con las mancuernas cerca de las piernas hasta sentir estiramiento y vuelve a ponerte de pie.',
    safetyNotes: 'Mantén la espalda neutra.',
  },
  lying_leg_curl: {
    name: 'Curl femoral acostado',
    instructions: 'Lleva el rodillo hacia los glúteos y baja despacio hasta extender por completo.',
    safetyNotes: 'Mantén la cadera apoyada en el banco.',
  },
  seated_leg_curl: {
    name: 'Curl femoral sentado',
    instructions: 'Lleva el rodillo hacia abajo y atrás, y vuelve despacio.',
    safetyNotes: 'Ajusta el rodillo del muslo para quedar bien sentado.',
  },
  // ---------- Glúteos ----------
  hip_thrust: {
    name: 'Hip thrust con barra',
    instructions: 'Parte alta de la espalda en un banco, barra sobre la cadera. Sube la cadera hasta que el cuerpo quede recto de hombros a rodillas y baja.',
    safetyNotes: 'Usa una almohadilla en la barra. Evita arquear de más arriba.',
  },
  glute_bridge: {
    name: 'Puente de glúteos',
    instructions: 'Acostado boca arriba con las rodillas flexionadas, sube la cadera apretando los glúteos y baja.',
    safetyNotes: 'Haz el movimiento con la cadera, no con la zona lumbar.',
  },
  cable_kickback: {
    name: 'Patada de glúteo en polea',
    instructions: 'Con una tobillera, lleva la pierna hacia atrás y un poco arriba manteniendo el torso quieto.',
    safetyNotes: 'Sujétate de la máquina para tener equilibrio.',
  },
  hip_abduction: {
    name: 'Abducción de cadera (máquina)',
    instructions: 'Empuja los apoyos hacia fuera con las rodillas, haz una pausa y vuelve despacio.',
    safetyNotes: 'Usa un ritmo controlado.',
  },
  // ---------- Pantorrillas ----------
  standing_calf_raise: {
    name: 'Elevación de talones de pie',
    instructions: 'Con la punta de los pies en el escalón, baja los talones para estirar y sube lo más alto posible.',
    safetyNotes: 'Haz una pausa abajo en lugar de rebotar.',
  },
  seated_calf_raise: {
    name: 'Elevación de talones sentado',
    instructions: 'Con las rodillas bajo el apoyo, baja los talones y súbelos lo más alto que puedas.',
    safetyNotes: 'Controla el estiramiento abajo.',
  },
  // ---------- Core ----------
  plank: {
    name: 'Plancha',
    instructions: 'Antebrazos en el suelo, cuerpo recto de la cabeza a los talones. Mantén la posición respirando con calma. Registra los segundos como reps.',
    safetyNotes: 'Para cuando no puedas mantener la cadera nivelada.',
  },
  hanging_knee_raise: {
    name: 'Elevación de rodillas colgado',
    instructions: 'Cuélgate de una barra y sube las rodillas hacia el pecho enrollando la pelvis; luego baja despacio.',
    safetyNotes: 'No te balancees.',
  },
  cable_crunch: {
    name: 'Crunch en polea',
    instructions: 'De rodillas, sostén la cuerda junto a la cabeza y lleva las costillas hacia la cadera; luego vuelve.',
    safetyNotes: 'Muévete con la columna, no con la cadera.',
  },
  ab_wheel: {
    name: 'Rueda abdominal',
    instructions: 'Desde las rodillas, rueda hacia delante con el core firme y vuelve hacia atrás.',
    safetyNotes: 'Rueda solo hasta donde puedas sin que se hunda la zona lumbar.',
  },
  kb_swing: {
    name: 'Swing con pesa rusa',
    instructions: 'Flexiona la cadera y lleva la pesa hacia atrás entre las piernas, luego extiende la cadera con fuerza para balancearla hasta la altura del pecho.',
    safetyNotes: 'Es una bisagra de cadera, no una sentadilla ni una elevación de brazos.',
  },

  // ---------- Cardio ----------
  running: {
    name: 'Correr',
    instructions: 'Al aire libre o en cinta. Corre erguido con los hombros relajados, apoya suave bajo la cadera y mantén un ritmo que puedas sostener. Registra los minutos y, si la sabes, la distancia.',
    safetyNotes: 'Aumenta el tiempo y la distancia poco a poco. Calienta con unos minutos de trote suave o caminando.',
  },
  incline_walk: {
    name: 'Caminata en cinta inclinada',
    instructions: 'Ajusta una inclinación y una velocidad de paso enérgico. Mantente erguido y balancea los brazos con naturalidad, sin agarrarte a las barras.',
    safetyNotes: 'Baja la inclinación o la velocidad si necesitas agarrarte. Engancha la llave de seguridad a tu ropa.',
  },
  cycling: {
    name: 'Bicicleta estática',
    instructions: 'Ajusta el sillín para que la rodilla quede ligeramente flexionada en el punto más bajo del pedaleo. Pedalea con suavidad a una cadencia constante y ajusta la resistencia a tu esfuerzo.',
    safetyNotes: 'Un sillín demasiado bajo sobrecarga las rodillas. Mantén relajada la parte superior del cuerpo.',
  },
  rowing_machine: {
    name: 'Máquina de remo',
    instructions: 'Empuja primero con las piernas, luego inclínate un poco hacia atrás y tira del agarre hacia las costillas bajas. Vuelve en orden inverso: brazos, tronco y luego piernas.',
    safetyNotes: 'Mantén la espalda recta y no la redondees al inicio de la remada. La mayor parte de la fuerza viene de las piernas.',
  },
  elliptical: {
    name: 'Elíptica',
    instructions: 'Mantente erguido, empuja y tira de las manijas mientras mueves los pedales con una zancada fluida. Sube la resistencia o la inclinación para trabajar más duro.',
    safetyNotes: 'Mantén todo el pie sobre los pedales y las rodillas sin bloquear.',
  },
  stair_climber: {
    name: 'Escaladora',
    instructions: 'Sube a un ritmo constante con todo el pie en cada escalón. Mantente erguido y usa las barras solo para equilibrarte.',
    safetyNotes: 'Empieza despacio; apoyarte en las barras les quita el trabajo a las piernas.',
  },
  jump_rope: {
    name: 'Saltar la cuerda',
    instructions: 'Gira la cuerda con las muñecas, con los codos cerca del cuerpo. Da saltos pequeños y rápidos sobre la parte delantera de los pies.',
    safetyNotes: 'Salta sobre una superficie que amortigüe y aumenta el tiempo poco a poco para cuidar pantorrillas y espinillas.',
  },
  swimming: {
    name: 'Natación',
    instructions: 'Cualquier estilo a ritmo constante. Respira de forma rítmica y mantén el cuerpo alargado y cerca de la superficie.',
    safetyNotes: 'Nada en un lugar seguro y vigilado, y descansa en el borde siempre que lo necesites.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesEs: ExerciseTextMap = { ...core, ...exercisesMoreA_es, ...exercisesMoreB_es };
