import type { ExerciseTextMap } from './types';
import { exercisesMoreA_fr } from './more/fr-a';
import { exercisesMoreB_fr } from './more/fr-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Pectoraux ----------
  bench_press: {
    name: "Développé couché à la barre",
    instructions: "Allonge-toi sur le banc, les yeux sous la barre. Prends la barre un peu plus large que les épaules, omoplates serrées. Descends la barre au milieu de la poitrine avec contrôle, puis pousse vers le haut et légèrement vers l'arrière.",
    safetyNotes: "Utilise un pareur ou des barres de sécurité quand tu t'approches de l'échec. Garde les pieds ancrés au sol et ne fais pas rebondir la barre sur la poitrine.",
  },
  incline_db_press: {
    name: "Développé incliné aux haltères",
    instructions: "Règle le banc à environ 30°. Pousse les haltères au-dessus du haut de la poitrine, puis redescends-les sur les côtés de la poitrine, coudes légèrement rentrés.",
    safetyNotes: "Ramène les haltères contre ta poitrine avant de t'allonger et avant de te relever.",
  },
  db_bench_press: {
    name: "Développé couché aux haltères",
    instructions: "Allonge-toi à plat, haltères au-dessus de la poitrine. Descends avec contrôle jusqu'à sentir un étirement dans les pectoraux, puis pousse à nouveau vers le haut.",
    safetyNotes: "Contrôle la position basse ; ne laisse pas les coudes descendre bien en dessous du banc.",
  },
  incline_bench_press: {
    name: "Développé incliné à la barre",
    instructions: "Sur un banc incliné, descends la barre vers le haut de la poitrine puis pousse-la au-dessus des épaules.",
    safetyNotes: "Utilise des barres de sécurité ou un pareur près de l'échec.",
  },
  machine_chest_press: {
    name: "Presse pectorale (machine)",
    instructions: "Règle le siège pour que les poignées soient à mi-hauteur de la poitrine. Pousse vers l'avant jusqu'à ce que les bras soient presque tendus, puis reviens lentement.",
    safetyNotes: "Garde le dos contre le dossier pendant tout le mouvement.",
  },
  cable_fly: {
    name: "Écarté à la poulie",
    instructions: "Coudes légèrement fléchis, rapproche les poignées devant la poitrine en décrivant un large arc, puis rouvre avec contrôle.",
    safetyNotes: "Garde l'angle des coudes fixe ; ne transforme pas le mouvement en développé.",
  },
  push_up: {
    name: "Pompes",
    instructions: "Mains un peu plus écartées que les épaules, corps bien aligné. Descends la poitrine vers le sol puis repousse.",
    safetyNotes: "Surélève les mains pour faciliter l'exercice. Ne laisse pas les hanches s'affaisser.",
  },
  dip: {
    name: "Dips",
    instructions: "En appui sur des barres parallèles, penche-toi légèrement en avant et descends jusqu'à ce que les épaules soient juste sous les coudes, puis remonte.",
    safetyNotes: "Ne descends pas plus bas que ce qui est confortable pour tes épaules.",
  },
  assisted_dip: {
    name: "Dips assistés (machine)",
    instructions: "Mets-toi à genoux sur le support d'assistance et fais un dip. Plus d'assistance rend l'exercice plus facile.",
    safetyNotes: "Monte et descends du support avec précaution.",
  },
  // ---------- Dos ----------
  deadlift: {
    name: "Soulevé de terre",
    instructions: "Barre au-dessus du milieu du pied. Plie les hanches pour l'attraper, gaine-toi et pousse le sol en gardant la barre près du corps. Redresse-toi complètement, puis redescends avec contrôle.",
    safetyNotes: "Garde le dos neutre et la barre près du corps. Apprends le mouvement avec des charges légères d'abord.",
  },
  barbell_row: {
    name: "Rowing barre",
    instructions: "Penche-toi en avant, dos plat. Tire la barre vers le bas des côtes en serrant les omoplates, puis redescends avec contrôle.",
    safetyNotes: "Garde l'inclinaison du buste stable ; évite de tirer la charge par à-coups.",
  },
  db_row: {
    name: "Rowing haltère à un bras",
    instructions: "Prends appui sur un banc. Tire l'haltère vers la hanche, puis redescends jusqu'à ce que le bras soit tendu.",
    safetyNotes: "Garde le dos plat et évite de tourner le buste.",
  },
  lat_pulldown: {
    name: "Tirage vertical",
    instructions: "Prends la barre un peu plus large que les épaules. Tire-la vers le haut de la poitrine en abaissant les coudes, puis remonte lentement.",
    safetyNotes: "Évite de trop te pencher en arrière ou de tirer derrière la nuque.",
  },
  pull_up: {
    name: "Tractions",
    instructions: "Suspends-toi en prise pronation. Tire jusqu'à ce que le menton dépasse la barre, puis redescends en suspension complète avec contrôle.",
    safetyNotes: "Utilise la version assistée ou des élastiques si tu ne fais pas encore de répétitions complètes.",
  },
  assisted_pull_up: {
    name: "Tractions assistées (machine)",
    instructions: "Mets-toi à genoux ou debout sur la plateforme d'assistance et fais une traction. Plus d'assistance rend l'exercice plus facile.",
    safetyNotes: "Monte et descends de la plateforme avec précaution.",
  },
  seated_cable_row: {
    name: "Tirage horizontal assis",
    instructions: "Assieds-toi bien droit, tire la poignée vers le ventre en serrant les omoplates, puis laisse les bras s'allonger complètement.",
    safetyNotes: "Garde le buste quasi immobile ; évite de te balancer.",
  },
  chest_supported_row: {
    name: "Rowing poitrine appuyée",
    instructions: "Poitrine contre le support, tire les poignées vers l'arrière jusqu'à ce que les coudes dépassent le buste, puis reviens lentement.",
    safetyNotes: "Garde la poitrine en contact avec le support.",
  },
  inverted_row: {
    name: "Rowing inversé",
    instructions: "Suspends-toi sous une barre ou des anneaux, corps droit. Tire la poitrine vers la barre, puis redescends avec contrôle.",
    safetyNotes: "Plie les genoux pour faciliter l'exercice.",
  },
  // ---------- Épaules ----------
  overhead_press: {
    name: "Développé militaire",
    instructions: "Debout, barre devant les épaules. Gaine-toi et pousse au-dessus de la tête en reculant légèrement la tête pour laisser passer la barre, puis redescends.",
    safetyNotes: "Évite de trop cambrer le bas du dos ; serre les fessiers.",
  },
  db_shoulder_press: {
    name: "Développé épaules aux haltères",
    instructions: "Assis ou debout, pousse les haltères de la hauteur des épaules jusqu'au-dessus de la tête, puis redescends avec contrôle.",
    safetyNotes: "Utilise un banc avec dossier si tu as tendance à te cambrer.",
  },
  lateral_raise: {
    name: "Élévations latérales aux haltères",
    instructions: "Coudes légèrement fléchis, monte les haltères sur les côtés jusqu'à environ la hauteur des épaules, puis redescends lentement.",
    safetyNotes: "Utilise des charges légères ; évite de te balancer.",
  },
  cable_lateral_raise: {
    name: "Élévation latérale à la poulie",
    instructions: "De profil par rapport à une poulie basse, monte la poignée sur le côté jusqu'à la hauteur de l'épaule, puis redescends lentement.",
    safetyNotes: "Garde un mouvement fluide et contrôlé.",
  },
  face_pull: {
    name: "Face pull",
    instructions: "Avec une corde à hauteur du visage, tire vers le visage en écartant la corde et en tournant les mains vers l'arrière.",
    safetyNotes: "Utilise des charges modérées et garde les épaules basses.",
  },
  rear_delt_fly: {
    name: "Pec deck inversé",
    instructions: "Face au support, ramène les poignées vers l'arrière en un large arc, coudes en premier, puis reviens lentement.",
    safetyNotes: "Garde la poitrine contre le support.",
  },
  // ---------- Biceps ----------
  barbell_curl: {
    name: "Curl à la barre",
    instructions: "Coudes le long du corps, monte la barre vers les épaules, puis redescends complètement.",
    safetyNotes: "Évite de balancer le buste pour soulever la charge.",
  },
  db_curl: {
    name: "Curl aux haltères",
    instructions: "Monte les haltères en tournant les paumes vers le haut, puis redescends avec contrôle jusqu'à l'extension complète.",
    safetyNotes: "Garde les coudes près du corps.",
  },
  hammer_curl: {
    name: "Curl marteau",
    instructions: "Paumes face à face, monte les haltères puis redescends lentement.",
    safetyNotes: "Évite de te balancer.",
  },
  cable_curl: {
    name: "Curl à la poulie",
    instructions: "Face à une poulie basse, monte la barre ou la poignée, puis redescends lentement.",
    safetyNotes: "Garde les coudes immobiles.",
  },
  // ---------- Triceps ----------
  triceps_pushdown: {
    name: "Extension triceps à la poulie haute",
    instructions: "Coudes le long du corps, pousse la barre ou la corde vers le bas jusqu'à ce que les bras soient tendus, puis remonte lentement.",
    safetyNotes: "Garde les coudes fixes ; ne te penche pas au-dessus de la charge.",
  },
  overhead_triceps_ext: {
    name: "Extension triceps au-dessus de la tête à la poulie",
    instructions: "Dos à la poulie, tends les bras au-dessus de la tête depuis une position coudes fléchis, puis reviens lentement.",
    safetyNotes: "Place un pied devant l'autre pour l'équilibre.",
  },
  skull_crusher: {
    name: "Barre au front (barre EZ)",
    instructions: "Allongé sur un banc, descends la barre vers le front ou derrière la tête en pliant les coudes, puis tends les bras.",
    safetyNotes: "Utilise des charges modérées et contrôle la descente.",
  },
  close_grip_bench: {
    name: "Développé couché prise serrée",
    instructions: "Développé couché avec les mains à environ la largeur des épaules, coudes plus près du corps.",
    safetyNotes: "Utilise un pareur ou des barres de sécurité près de l'échec.",
  },
  // ---------- Quadriceps ----------
  back_squat: {
    name: "Squat barre sur le dos",
    instructions: "Barre sur le haut du dos, pieds à peu près à largeur d'épaules. Gaine-toi, descends entre les hanches jusqu'à une profondeur confortable, puis remonte.",
    safetyNotes: "Squatte dans une cage avec les barres de sécurité réglées juste sous ta position basse.",
  },
  front_squat: {
    name: "Front squat",
    instructions: "Barre posée sur l'avant des épaules, coudes hauts. Descends en gardant le buste droit, puis remonte.",
    safetyNotes: "Utilise les barres de sécurité. Lâche la barre vers l'avant si tu perds la position.",
  },
  goblet_squat: {
    name: "Goblet squat",
    instructions: "Tiens un haltère contre la poitrine. Descends entre les genoux, buste droit, puis remonte.",
    safetyNotes: "Garde les talons au sol.",
  },
  leg_press: {
    name: "Presse à cuisses",
    instructions: "Pieds à largeur d'épaules sur la plateforme. Descends jusqu'à bien plier les genoux sans que le bas du dos se décolle, puis pousse.",
    safetyNotes: "Ne verrouille pas brutalement les genoux en haut ; garde le bas du dos contre le dossier.",
  },
  hack_squat: {
    name: "Hack squat (machine)",
    instructions: "Dos contre le dossier, descends jusqu'à une profondeur confortable, puis remonte en poussant.",
    safetyNotes: "Enclenche les sécurités avant de sortir de la machine.",
  },
  leg_extension: {
    name: "Leg extension",
    instructions: "Tends les genoux jusqu'à ce que les jambes soient droites, marque une courte pause, puis redescends lentement.",
    safetyNotes: "Aligne le genou avec l'axe de rotation de la machine.",
  },
  bulgarian_split_squat: {
    name: "Squat bulgare",
    instructions: "Pied arrière sur un banc, descends le genou arrière vers le sol, puis remonte en poussant sur le pied avant.",
    safetyNotes: "Commence au poids du corps pour trouver ton équilibre.",
  },
  walking_lunge: {
    name: "Fentes marchées",
    instructions: "Fais un pas en avant et descends le genou arrière vers le sol, puis enchaîne avec la répétition suivante.",
    safetyNotes: "Assure-toi d'avoir un passage dégagé.",
  },
  bodyweight_squat: {
    name: "Squat au poids du corps",
    instructions: "Pieds à largeur d'épaules, descends entre les hanches puis remonte.",
    safetyNotes: "Tiens-toi à un appui si l'équilibre pose problème.",
  },
  // ---------- Ischio-jambiers ----------
  romanian_deadlift: {
    name: "Soulevé de terre roumain",
    instructions: "Genoux légèrement fléchis, recule les hanches et descends la barre le long des jambes jusqu'à sentir un étirement des ischios, puis redresse-toi.",
    safetyNotes: "Garde le dos neutre ; ne descends que tant que tu peux le faire sans arrondir le dos.",
  },
  db_romanian_deadlift: {
    name: "Soulevé de terre roumain aux haltères",
    instructions: "Plie les hanches, haltères près des jambes, jusqu'à sentir un étirement, puis reviens debout.",
    safetyNotes: "Garde le dos neutre.",
  },
  lying_leg_curl: {
    name: "Leg curl allongé",
    instructions: "Ramène le boudin vers les fessiers, puis redescends lentement jusqu'à l'extension complète.",
    safetyNotes: "Garde les hanches plaquées sur le support.",
  },
  seated_leg_curl: {
    name: "Leg curl assis",
    instructions: "Ramène le boudin vers le bas et l'arrière, puis reviens lentement.",
    safetyNotes: "Règle le boudin des cuisses pour rester bien assis.",
  },
  // ---------- Fessiers ----------
  hip_thrust: {
    name: "Hip thrust à la barre",
    instructions: "Haut du dos sur un banc, barre sur les hanches. Monte les hanches jusqu'à ce que le corps soit aligné des épaules aux genoux, puis redescends.",
    safetyNotes: "Mets une protection sur la barre. Évite de trop cambrer en haut.",
  },
  glute_bridge: {
    name: "Pont fessier",
    instructions: "Allongé sur le dos, genoux pliés, monte les hanches en serrant les fessiers, puis redescends.",
    safetyNotes: "Le mouvement vient des hanches, pas du bas du dos.",
  },
  cable_kickback: {
    name: "Kickback fessier à la poulie",
    instructions: "Avec une sangle à la cheville, envoie la jambe vers l'arrière et légèrement vers le haut en gardant le buste immobile.",
    safetyNotes: "Tiens-toi à la machine pour l'équilibre.",
  },
  hip_abduction: {
    name: "Abduction de hanche (machine)",
    instructions: "Pousse les supports vers l'extérieur avec les genoux, marque une pause, puis reviens lentement.",
    safetyNotes: "Garde un tempo contrôlé.",
  },
  // ---------- Mollets ----------
  standing_calf_raise: {
    name: "Mollets debout",
    instructions: "Avant des pieds sur la marche, descends les talons pour étirer, puis monte le plus haut possible.",
    safetyNotes: "Marque une pause en bas au lieu de rebondir.",
  },
  seated_calf_raise: {
    name: "Mollets assis",
    instructions: "Genoux sous le support, descends les talons puis monte-les le plus haut possible.",
    safetyNotes: "Contrôle l'étirement en bas.",
  },
  // ---------- Abdos ----------
  plank: {
    name: "Gainage (planche)",
    instructions: "Avant-bras au sol, corps droit de la tête aux talons. Tiens la position en respirant calmement. Note les secondes comme répétitions.",
    safetyNotes: "Arrête quand tu n'arrives plus à garder les hanches alignées.",
  },
  hanging_knee_raise: {
    name: "Relevé de genoux suspendu",
    instructions: "Suspendu à une barre, monte les genoux vers la poitrine en enroulant le bassin, puis redescends lentement.",
    safetyNotes: "Évite de te balancer.",
  },
  cable_crunch: {
    name: "Crunch à la poulie",
    instructions: "À genoux, tiens la corde près de la tête et enroule les côtes vers les hanches, puis reviens.",
    safetyNotes: "Le mouvement vient de la colonne, pas des hanches.",
  },
  ab_wheel: {
    name: "Roue abdominale",
    instructions: "À genoux, roule vers l'avant en gardant les abdos gainés, puis reviens.",
    safetyNotes: "Ne va pas plus loin que ce que tu peux faire sans que le bas du dos s'affaisse.",
  },
  kb_swing: {
    name: "Kettlebell swing",
    instructions: "Plie les hanches et envoie la kettlebell entre les jambes, puis projette les hanches vers l'avant pour la balancer jusqu'à hauteur de poitrine.",
    safetyNotes: "C'est une flexion de hanches, pas un squat ni une élévation des bras.",
  },

  // ---------- Cardio ----------
  running: {
    name: "Course à pied",
    instructions: "En extérieur ou sur tapis de course. Cours bien droit, épaules relâchées, pose le pied en douceur sous les hanches et garde une allure que tu peux tenir. Note les minutes et, si tu la connais, la distance.",
    safetyNotes: "Augmente le temps et la distance progressivement. Échauffe-toi avec quelques minutes de footing léger ou de marche.",
  },
  incline_walk: {
    name: "Marche inclinée sur tapis",
    instructions: "Règle une inclinaison et une vitesse de marche soutenue. Reste droit et balance les bras naturellement, sans tenir les barres.",
    safetyNotes: "Baisse l'inclinaison ou la vitesse si tu as besoin de te tenir. Accroche la clé de sécurité à tes vêtements.",
  },
  cycling: {
    name: "Vélo d'appartement",
    instructions: "Règle la selle pour que le genou reste légèrement fléchi en bas du coup de pédale. Pédale de façon fluide à une cadence régulière et ajuste la résistance à ton effort.",
    safetyNotes: "Une selle trop basse sollicite trop les genoux. Garde le haut du corps détendu.",
  },
  rowing_machine: {
    name: "Rameur",
    instructions: "Pousse d'abord avec les jambes, puis incline-toi légèrement en arrière et tire la poignée vers le bas des côtes. Reviens dans l'ordre inverse : bras, buste, puis jambes.",
    safetyNotes: "Garde le dos droit et ne l'arrondis pas en début de tirage. L'essentiel de la puissance vient des jambes.",
  },
  elliptical: {
    name: "Vélo elliptique",
    instructions: "Tiens-toi droit, pousse et tire les poignées en faisant avancer les pédales d'une foulée fluide. Augmente la résistance ou l'inclinaison pour travailler plus dur.",
    safetyNotes: "Garde le pied entier sur les pédales et les genoux souples.",
  },
  stair_climber: {
    name: "Simulateur d'escalier",
    instructions: "Monte à un rythme régulier avec le pied entier sur chaque marche. Reste droit et n'utilise les barres que pour l'équilibre.",
    safetyNotes: "Commence doucement ; t'appuyer sur les barres retire le travail des jambes.",
  },
  jump_rope: {
    name: "Corde à sauter",
    instructions: "Fais tourner la corde avec les poignets, coudes près du corps. Fais de petits sauts rapides sur l'avant des pieds.",
    safetyNotes: "Saute sur une surface qui amortit et augmente la durée progressivement pour ménager mollets et tibias.",
  },
  swimming: {
    name: "Natation",
    instructions: "N'importe quelle nage à un rythme régulier. Respire en rythme et garde le corps allongé, près de la surface.",
    safetyNotes: "Nage dans un endroit sûr et surveillé, et repose-toi au bord dès que tu en as besoin.",
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesFr: ExerciseTextMap = { ...core, ...exercisesMoreA_fr, ...exercisesMoreB_fr };
