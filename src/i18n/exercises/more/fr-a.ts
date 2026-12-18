import type { ExerciseTextMap } from '../types';

/** Textes français de la bibliothèque étendue, partie A (voir src/data/exercisesMore.ts). */
export const exercisesMoreA_fr: ExerciseTextMap = {
  // ---------- Pectoraux ----------
  decline_bench_press: {
    name: 'Développé décliné à la barre',
    instructions: 'Allonge-toi sur un banc décliné, jambes bien calées. Descends la barre vers le bas de la poitrine avec contrôle, puis repousse-la au-dessus de la poitrine.',
    safetyNotes: 'Utilise un pareur ou des barres de sécurité. Relève-toi lentement après la série pour éviter les vertiges.',
  },
  decline_db_press: {
    name: 'Développé décliné aux haltères',
    instructions: 'Allonge-toi sur un banc décliné, jambes calées, un haltère dans chaque main. Descends les charges sur les côtés du bas de la poitrine, puis pousse-les vers le haut.',
    safetyNotes: 'Ramène les haltères contre ta poitrine avant de te relever. Garde les poignets droits.',
  },
  db_fly: {
    name: 'Écarté couché aux haltères',
    instructions: 'Allonge-toi sur un banc plat, haltères au-dessus de la poitrine, coudes légèrement fléchis. Ouvre largement les bras jusqu’à sentir un étirement des pectoraux, puis ramène-les ensemble.',
    safetyNotes: 'Utilise des charges légères et ne descends pas les bras sous le niveau du banc. Garde les coudes légèrement fléchis.',
  },
  incline_db_fly: {
    name: 'Écarté incliné aux haltères',
    instructions: 'Allonge-toi sur un banc légèrement incliné, haltères au-dessus de la poitrine. Coudes légèrement fléchis, ouvre les bras en un large arc, puis ramène-les en contractant les pectoraux.',
    safetyNotes: 'Arrête-toi à un étirement confortable. Descendre trop bas peut solliciter l’avant de l’épaule.',
  },
  high_low_cable_fly: {
    name: 'Écarté poulie haute vers le bas',
    instructions: 'Règle les deux poulies en haut et place-toi au milieu, un pied en avant. Coudes souples, tire les poignées vers le bas et rapproche-les devant les hanches, puis reviens lentement.',
    safetyNotes: 'Garde la poitrine sortie et ne laisse pas les câbles tirer tes bras trop loin en arrière.',
  },
  low_high_cable_fly: {
    name: 'Écarté poulie basse vers le haut',
    instructions: 'Règle les deux poulies en bas et place-toi au milieu. Coudes souples, monte les poignées en les rapprochant jusqu’à hauteur de poitrine ou de menton, puis redescends lentement.',
    safetyNotes: 'Utilise une charge légère et ne cambre pas le bas du dos en montant.',
  },
  pec_deck: {
    name: 'Butterfly (pec deck)',
    instructions: 'Assieds-toi, dos bien plaqué contre le dossier, poignées à hauteur de poitrine. Rapproche les poignées devant toi, contracte les pectoraux, puis rouvre lentement.',
    safetyNotes: 'Règle le siège pour que les poignées partent au niveau de la poitrine. Ne laisse pas la charge tirer tes bras trop loin en arrière.',
  },
  incline_machine_press: {
    name: 'Développé incliné (machine)',
    instructions: 'Assieds-toi dos contre le dossier, poignées à hauteur du haut de la poitrine. Pousse les poignées vers l’avant et vers le haut jusqu’à ce que les bras soient presque tendus, puis reviens lentement.',
    safetyNotes: 'Garde les omoplates serrées et le dos contre le dossier. Ne verrouille pas brutalement les coudes.',
  },
  smith_bench_press: {
    name: 'Développé couché (Smith machine)',
    instructions: 'Place le banc pour que la barre soit alignée avec le milieu de ta poitrine. Décroche la barre, descends-la vers la poitrine avec contrôle, puis repousse-la vers le haut.',
    safetyNotes: 'Règle les butées de sécurité avant de commencer. Tourne toujours la barre pour la verrouiller sur les crochets.',
  },
  wide_push_up: {
    name: 'Pompes mains larges',
    instructions: 'Mets-toi en position de pompe, mains plus écartées que les épaules. Garde le corps bien aligné, descends la poitrine vers le sol, puis repousse.',
    safetyNotes: 'Ne laisse pas les hanches s’affaisser. N’écarte pas les mains au point d’avoir mal aux épaules.',
  },
  incline_push_up: {
    name: 'Pompes inclinées',
    instructions: 'Pose les mains sur un banc, une box ou une table et recule les pieds. Garde le corps droit, descends la poitrine vers le bord, puis repousse.',
    safetyNotes: 'Vérifie que le support est stable et ne glisse pas. Garde la sangle abdominale gainée.',
  },
  decline_push_up: {
    name: 'Pompes déclinées',
    instructions: 'Pose les pieds sur un banc ou une box et les mains au sol sous les épaules. Garde le corps droit, descends la poitrine vers le sol, puis repousse.',
    safetyNotes: 'Ne laisse pas le bas du dos s’affaisser. Commence avec une box basse si c’est nouveau pour toi.',
  },
  knee_push_up: {
    name: 'Pompes sur les genoux',
    instructions: 'Mets-toi à quatre pattes, mains un peu plus écartées que les épaules. Garde une ligne droite de la tête aux genoux, descends la poitrine, puis repousse.',
    safetyNotes: 'Place un tapis ou une serviette sous les genoux. Ne plie pas les hanches.',
  },
  wall_push_up: {
    name: 'Pompes contre le mur',
    instructions: 'Tiens-toi à une longueur de bras d’un mur, mains posées dessus à hauteur des épaules. Plie les coudes pour rapprocher la poitrine du mur, puis repousse.',
    safetyNotes: 'Porte des chaussures qui ne glissent pas. Rapproche-toi du mur pour faciliter l’exercice.',
  },
  archer_push_up: {
    name: 'Pompes archer',
    instructions: 'Place les mains très écartées. Descends le corps vers une main pendant que l’autre bras reste presque tendu, puis repousse. Change de côté à chaque répétition ou à chaque série.',
    safetyNotes: 'Maîtrise d’abord les pompes classiques. Ne laisse pas les hanches tourner ou s’affaisser.',
  },
  diamond_push_up: {
    name: 'Pompes diamant',
    instructions: 'Place les mains rapprochées sous la poitrine, pouces et index formant un diamant. Garde les coudes près du corps en descendant et en remontant.',
    safetyNotes: 'Écarte un peu les mains si tes poignets ou tes coudes te font mal.',
  },

  // ---------- Dos : grands dorsaux ----------
  chin_up: {
    name: 'Tractions supination',
    instructions: 'Suspends-toi à la barre, paumes vers toi, mains à largeur d’épaules. Tire jusqu’à ce que le menton dépasse la barre, puis redescends complètement avec contrôle.',
    safetyNotes: 'Ne te balance pas et ne donne pas de coups de jambes. Redescends lentement pour protéger les coudes.',
  },
  wide_pull_up: {
    name: 'Tractions prise large',
    instructions: 'Suspends-toi à la barre, paumes vers l’avant, mains plus écartées que les épaules. Tire la poitrine vers la barre, puis redescends lentement en suspension complète.',
    safetyNotes: 'Choisis une largeur de prise confortable pour tes épaules. Évite de te balancer.',
  },
  close_grip_pulldown: {
    name: 'Tirage vertical prise serrée',
    instructions: 'Assieds-toi au poste de tirage, cuisses sous les boudins, prise serrée sur la barre ou la poignée en V. Tire-la vers le haut de la poitrine, puis laisse-la remonter lentement.',
    safetyNotes: 'Penche-toi seulement un peu en arrière. N’utilise pas ton poids de corps pour arracher la barre.',
  },
  neutral_grip_pulldown: {
    name: 'Tirage vertical prise neutre',
    instructions: 'Assieds-toi au poste de tirage et tiens une poignée paumes face à face. Abaisse les coudes pour tirer la poignée vers le haut de la poitrine, puis reviens lentement.',
    safetyNotes: 'Garde la poitrine sortie et les épaules basses. Contrôle la charge à la remontée.',
  },
  single_arm_pulldown: {
    name: 'Tirage vertical à un bras',
    instructions: 'Tiens une poignée simple à la poulie haute. Abaisse le coude le long du flanc jusqu’à ce que la main soit près de l’épaule, puis laisse le bras remonter lentement. Fais les deux côtés.',
    safetyNotes: 'Ne tourne pas le buste pour déplacer la charge. Utilise un poids que tu contrôles.',
  },
  straight_arm_pulldown: {
    name: 'Pull-over à la poulie bras tendus',
    instructions: 'Face à la poulie haute, tiens une barre ou une corde bras tendus. Penche-toi légèrement en avant et tire la poignée jusqu’aux cuisses, puis laisse-la remonter lentement.',
    safetyNotes: 'Garde une légère flexion des coudes. Ne t’arrondis pas le dos.',
  },
  db_pullover: {
    name: 'Pull-over aux haltères',
    instructions: 'Allonge-toi en travers ou dans la longueur d’un banc et tiens un haltère à deux mains au-dessus de la poitrine. Descends-le en arc derrière la tête, puis ramène-le au-dessus de la poitrine.',
    safetyNotes: 'Utilise une charge légère et arrête-toi à un étirement confortable. Tiens l’haltère fermement.',
  },
  machine_pullover: {
    name: 'Pull-over (machine)',
    instructions: 'Assieds-toi dans la machine et règle le siège pour aligner tes épaules avec l’axe de rotation. Pousse la barre vers le bas en arc jusqu’au ventre, puis reviens lentement.',
    safetyNotes: 'Commence avec une charge légère. Arrête si tu ressens une douleur en haut du mouvement.',
  },

  // ---------- Dos : rowing ----------
  pendlay_row: {
    name: 'Rowing Pendlay',
    instructions: 'Penche-toi, dos plat et presque parallèle au sol. Tire la barre du sol jusqu’au bas de la poitrine, puis repose-la au sol à chaque répétition.',
    safetyNotes: 'Garde le dos plat. Ne redresse pas le buste pour déplacer la charge.',
  },
  t_bar_row: {
    name: 'Rowing T-bar',
    instructions: 'Place-toi au-dessus de la barre et tiens la poignée, hanches fléchies et dos plat. Tire la charge vers la poitrine, serre le dos, puis redescends lentement.',
    safetyNotes: 'Garde le dos plat et les genoux légèrement fléchis. Ne tire pas la charge par à-coups.',
  },
  machine_row: {
    name: 'Rowing (machine)',
    instructions: 'Assieds-toi, poitrine contre le support, et tiens les poignées. Tire les poignées vers l’arrière en serrant les omoplates, puis reviens lentement.',
    safetyNotes: 'Garde la poitrine contre le support. Ne te penche pas en arrière pour déplacer la charge.',
  },
  meadows_row: {
    name: 'Rowing Meadows',
    instructions: 'Place-toi de profil par rapport à une barre landmine et tiens son extrémité d’une main. Prends appui sur ton genou et tire la barre vers ta hanche, puis redescends. Fais les deux côtés.',
    safetyNotes: 'Garde le dos plat. Utilise des sangles si ta prise lâche avant ton dos.',
  },
  trx_row: {
    name: 'Rowing TRX (sangles de suspension)',
    instructions: 'Tiens les poignées et penche-toi en arrière, bras tendus et corps droit. Tire la poitrine vers tes mains, puis redescends lentement. Avance les pieds pour rendre l’exercice plus difficile.',
    safetyNotes: 'Vérifie le point d’ancrage avant de commencer. Ne laisse pas les hanches tomber.',
  },
  band_row: {
    name: 'Rowing à l’élastique',
    instructions: 'Fixe l’élastique à hauteur de poitrine ou passe-le autour de tes pieds en position assise. Tire les extrémités vers ton ventre, serre les omoplates, puis reviens lentement.',
    safetyNotes: 'Vérifie que l’élastique n’a pas de fissures et que l’ancrage est solide.',
  },

  // ---------- Dos : trapèzes et haut du dos ----------
  db_shrug: {
    name: 'Shrug (haltères)',
    instructions: 'Tiens-toi droit, un haltère dans chaque main le long du corps. Monte les épaules droit vers les oreilles, marque une courte pause, puis redescends lentement.',
    safetyNotes: 'Ne fais pas rouler les épaules. Garde la nuque détendue et la tête immobile.',
  },
  barbell_shrug: {
    name: 'Shrug (barre)',
    instructions: 'Tiens-toi droit, barre devant les cuisses, prise à largeur d’épaules. Monte les épaules droit vers le haut, marque une pause, puis redescends lentement.',
    safetyNotes: 'Garde les bras tendus et la nuque détendue. Ne donne pas d’à-coups.',
  },
  cable_shrug: {
    name: 'Shrug (poulie)',
    instructions: 'Face à une poulie basse, tiens une barre ou deux poignées. Monte les épaules droit vers les oreilles, marque une pause, puis redescends lentement.',
    safetyNotes: 'Reste près de la pile de poids et garde le dos droit.',
  },
  prone_y_raise: {
    name: 'Élévation en Y allongé',
    instructions: 'Allonge-toi sur le ventre au sol ou sur un banc incliné. Pouces vers le haut, lève les bras vers l’avant en formant un Y, marque une pause, puis redescends lentement.',
    safetyNotes: 'Travaille sans charge ou avec une charge très légère. Ne monte que jusqu’où c’est confortable.',
  },
  prone_t_raise: {
    name: 'Élévation en T allongé',
    instructions: 'Allonge-toi sur le ventre au sol ou sur un banc incliné. Lève les bras sur les côtés en formant un T, serre les omoplates, puis redescends lentement.',
    safetyNotes: 'Garde la nuque neutre et le regard vers le bas. Utilise une charge très légère ou aucune.',
  },
  prone_w_raise: {
    name: 'Élévation en W allongé',
    instructions: 'Allonge-toi sur le ventre, coudes fléchis et près du corps pour former un W. Décolle les bras du sol, serre les omoplates, puis redescends lentement.',
    safetyNotes: 'Bouge lentement et ne hausse pas les épaules. Garde le front près du sol.',
  },
  reverse_snow_angel: {
    name: 'Ange des neiges inversé',
    instructions: 'Allonge-toi sur le ventre, bras le long du corps, juste au-dessus du sol. Balaye les bras en un large arc jusqu’au-dessus de la tête, puis ramène-les vers les hanches.',
    safetyNotes: 'Garde les bras bas et le mouvement lent. Arrête si tu ressens un pincement aux épaules.',
  },
  farmers_carry: {
    name: 'Marche du fermier',
    instructions: 'Prends un haltère lourd dans chaque main et tiens-toi droit. Marche à petits pas réguliers, épaules en arrière et abdos gainés. Note les secondes de portage.',
    safetyNotes: 'Soulève et repose les charges avec le dos plat. Dégage le passage avant de commencer.',
  },

  // ---------- Dos : bas du dos ----------
  rack_pull: {
    name: 'Rack pull',
    instructions: 'Pose la barre sur les sécurités du rack ou sur des blocs, à peu près à hauteur des genoux. Saisis-la, gaine-toi et redresse-toi en poussant les hanches vers l’avant, puis repose-la sur les sécurités.',
    safetyNotes: 'Garde le dos plat pendant tout le mouvement. Ne te penche pas en arrière en haut.',
  },
  back_extension: {
    name: 'Extension lombaire (hyperextension)',
    instructions: 'Règle le support juste sous tes hanches et cale tes pieds. Descends le buste en fléchissant les hanches, puis remonte jusqu’à ce que le corps soit aligné.',
    safetyNotes: 'Ne remonte pas avec élan et ne dépasse pas l’alignement. Tiens un disque pour ajouter de la charge.',
  },
  good_morning: {
    name: 'Good morning',
    instructions: 'Place la barre sur le haut du dos comme pour un squat. Genoux souples et dos plat, recule les hanches et descends la poitrine, puis redresse-toi.',
    safetyNotes: 'Commence très léger. Arrête la flexion avant que ton dos ne s’arrondisse.',
  },
  superman: {
    name: 'Superman',
    instructions: 'Allonge-toi sur le ventre, bras tendus devant toi. Décolle légèrement les bras, la poitrine et les jambes du sol, marque une pause, puis redescends lentement.',
    safetyNotes: 'Ne monte que de quelques centimètres et garde la nuque allongée. Ne force pas la cambrure.',
  },
  reverse_hyper: {
    name: 'Hyperextension inversée',
    instructions: 'Allonge-toi sur le ventre sur le banc reverse hyper, hanches au bord, et tiens les poignées. Monte les jambes derrière toi jusqu’à hauteur des hanches, puis redescends avec contrôle.',
    safetyNotes: 'Ne balance pas la charge. Commence léger et contrôle la descente.',
  },

  // ---------- Épaules ----------
  arnold_press: {
    name: 'Développé Arnold',
    instructions: 'Assieds-toi, haltères devant les épaules, paumes vers toi. Pousse vers le haut en tournant les paumes vers l’avant, puis inverse la rotation en redescendant.',
    safetyNotes: 'Garde le dos contre le dossier et ne verrouille pas brutalement les coudes.',
  },
  front_raise: {
    name: 'Élévations frontales aux haltères',
    instructions: 'Debout, un haltère dans chaque main devant les cuisses. Lève les bras vers l’avant jusqu’à hauteur d’épaules, coudes légèrement fléchis, puis redescends lentement.',
    safetyNotes: 'Ne balance pas le corps pour soulever la charge. Arrête-toi à hauteur d’épaules.',
  },
  cable_front_raise: {
    name: 'Élévation frontale à la poulie',
    instructions: 'Dos à une poulie basse, poignée entre les jambes, ou tiens une barre. Lève le bras vers l’avant jusqu’à hauteur d’épaule, puis redescends lentement.',
    safetyNotes: 'Garde les abdos gainés et évite de te pencher en arrière quand le bras monte.',
  },
  machine_shoulder_press: {
    name: 'Développé épaules (machine)',
    instructions: 'Assieds-toi dos contre le dossier, poignées à hauteur d’épaules. Pousse les poignées vers le haut jusqu’à ce que les bras soient presque tendus, puis redescends lentement.',
    safetyNotes: 'Règle le siège pour que les poignées partent au niveau des épaules. Ne cambre pas le dos.',
  },
  landmine_press: {
    name: 'Développé landmine',
    instructions: 'Tiens l’extrémité d’une barre landmine au niveau de l’épaule, debout ou à genoux. Pousse-la vers le haut et l’avant jusqu’à tendre le bras, puis redescends avec contrôle. Fais les deux côtés.',
    safetyNotes: 'Gaine les abdos et ne te penche pas en arrière. Vérifie que l’extrémité de la barre est bien fixée.',
  },
  leaning_cable_lateral: {
    name: 'Élévation latérale penchée à la poulie',
    instructions: 'Tiens un montant fixe d’une main et penche-toi à l’opposé. De l’autre main, lève la poignée de la poulie basse sur le côté jusqu’à hauteur d’épaule, puis redescends lentement.',
    safetyNotes: 'Tiens fermement le montant. Utilise une charge légère et évite de hausser les épaules.',
  },
  machine_lateral_raise: {
    name: 'Élévations latérales (machine)',
    instructions: 'Assieds-toi dans la machine, bras contre les coussinets. Lève les bras sur les côtés jusqu’à hauteur d’épaules, marque une courte pause, puis redescends lentement.',
    safetyNotes: 'Aligne tes épaules avec l’axe de la machine. Ne hausse pas les épaules.',
  },
  upright_row: {
    name: 'Rowing menton',
    instructions: 'Tiens une barre devant les cuisses, prise à peu près à largeur d’épaules. Monte-la le long du corps en menant avec les coudes jusqu’au bas de la poitrine, puis redescends lentement.',
    safetyNotes: 'Ne tire pas plus haut que le bas de la poitrine. Élargis la prise si tes épaules pincent.',
  },
  lu_raise: {
    name: 'Lu raise',
    instructions: 'Tiens des haltères légers ou des disques, pouces vers le haut et bras tendus. Lève les bras vers l’avant et vers le haut, en léger V, jusqu’au-dessus de la tête, puis redescends lentement.',
    safetyNotes: 'Utilise une charge très légère. Ne cambre pas le dos pour monter les bras.',
  },
  bent_over_reverse_fly: {
    name: 'Oiseau buste penché',
    instructions: 'Penche-toi en avant, dos plat, haltères sous la poitrine. Écarte les bras sur les côtés, coudes légèrement fléchis, puis redescends lentement.',
    safetyNotes: 'Garde le dos plat et la nuque neutre. Utilise des charges légères.',
  },
  cable_rear_delt_fly: {
    name: 'Oiseau à la poulie',
    instructions: 'Règle deux poulies à hauteur d’épaules et croise les câbles : câble gauche dans la main droite, câble droit dans la main gauche. Tire les bras vers l’extérieur et l’arrière, puis reviens lentement.',
    safetyNotes: 'Garde une légère flexion des coudes. Ne hausse pas les épaules et ne te penche pas en arrière.',
  },
  rear_delt_row: {
    name: 'Rowing deltoïdes postérieurs',
    instructions: 'Allonge-toi sur le ventre sur un banc incliné, un haltère dans chaque main. Tire les charges vers le haut, coudes écartés à hauteur d’épaules, puis redescends lentement.',
    safetyNotes: 'Utilise une charge légère et garde la poitrine sur le banc.',
  },
  pike_push_up: {
    name: 'Pompes piquées (pike push-up)',
    instructions: 'Mets-toi en position de pompe, puis avance les pieds et monte les hanches bien haut. Plie les coudes pour descendre la tête vers le sol, puis repousse.',
    safetyNotes: 'Descends lentement et ne tombe pas sur la tête. Travaille sur une surface souple.',
  },

  // ---------- Épaules : coiffe des rotateurs ----------
  external_rotation: {
    name: 'Rotation externe à l’élastique',
    instructions: 'Fixe l’élastique à hauteur de coude et place-toi de profil. Garde le coude contre le flanc, fléchi à 90 degrés, et tourne l’avant-bras vers l’extérieur, puis reviens lentement. Fais les deux côtés.',
    safetyNotes: 'Utilise un élastique léger. Garde le coude collé au flanc.',
  },
  internal_rotation: {
    name: 'Rotation interne à l’élastique',
    instructions: 'Fixe l’élastique à hauteur de coude et place-toi de profil. Garde le coude contre le flanc, fléchi à 90 degrés, et tourne l’avant-bras vers ton ventre, puis reviens lentement.',
    safetyNotes: 'Utilise un élastique léger et bouge lentement. Ne laisse pas le coude s’éloigner du corps.',
  },
  cable_external_rotation: {
    name: 'Rotation externe à la poulie',
    instructions: 'Règle une poulie à hauteur de coude et place-toi de profil. Garde le coude contre le flanc, fléchi à 90 degrés, et tourne l’avant-bras vers l’extérieur, puis reviens lentement. Fais les deux côtés.',
    safetyNotes: 'Utilise la charge la plus légère. Une serviette roulée sous le coude aide à le garder en place.',
  },
  side_lying_external_rotation: {
    name: 'Rotation externe allongé sur le côté',
    instructions: 'Allonge-toi sur le côté, un haltère léger dans la main du dessus, coude contre le flanc et fléchi à 90 degrés. Fais pivoter l’avant-bras vers le haut, puis redescends lentement.',
    safetyNotes: 'Utilise une charge très légère. Garde le coude contre le flanc.',
  },
  band_pull_apart: {
    name: 'Écartement d’élastique (pull-apart)',
    instructions: 'Tiens un élastique devant toi à hauteur d’épaules, bras tendus. Écarte les mains jusqu’à ce que l’élastique touche ta poitrine, puis reviens lentement.',
    safetyNotes: 'Garde les épaules basses et ne cambre pas le dos. Vérifie que l’élastique n’est pas abîmé.',
  },
  cuban_rotation: {
    name: 'Rotation cubaine',
    instructions: 'Tiens des haltères légers, bras écartés sur les côtés et coudes fléchis à 90 degrés, mains vers le bas. Fais pivoter les avant-bras jusqu’à ce que les mains pointent vers le haut, puis redescends lentement.',
    safetyNotes: 'Utilise des charges très légères. Bouge lentement et arrête en cas de douleur.',
  },

  // ---------- Biceps ----------
  ez_bar_curl: {
    name: 'Curl à la barre EZ',
    instructions: 'Tiens-toi droit et prends une barre EZ sur les prises inclinées. Garde les coudes le long du corps et monte la barre vers la poitrine, puis redescends lentement.',
    safetyNotes: 'Ne balance pas le corps. Garde les coudes immobiles le long du corps.',
  },
  alternating_db_curl: {
    name: 'Curl alterné aux haltères',
    instructions: 'Debout, un haltère dans chaque main, paumes vers l’avant. Monte un haltère pendant que l’autre reste en bas, redescends lentement, puis change de bras.',
    safetyNotes: 'Garde les bras immobiles. Ne te penche pas en arrière pour soulever la charge.',
  },
  cross_body_hammer_curl: {
    name: 'Curl marteau croisé',
    instructions: 'Debout, haltères le long du corps, paumes vers l’intérieur. Monte un haltère en diagonale devant le corps vers l’épaule opposée, puis redescends lentement. Change de bras.',
    safetyNotes: 'Évite de balancer la charge. Garde le poignet droit et le bras immobile.',
  },
  incline_db_curl: {
    name: 'Curl incliné aux haltères',
    instructions: 'Assieds-toi sur un banc incliné, bras pendants. Monte les haltères sans bouger le haut des bras, puis redescends-les complètement et lentement.',
    safetyNotes: 'Prends des charges plus légères que d’habitude. L’étirement en bas est intense.',
  },
  preacher_curl: {
    name: 'Curl au pupitre',
    instructions: 'Assieds-toi au pupitre, l’arrière des bras sur le coussin. Monte la barre, puis redescends lentement jusqu’à ce que les bras soient presque tendus.',
    safetyNotes: 'Ne laisse pas tomber la charge en bas. Garde une légère flexion des coudes.',
  },
  concentration_curl: {
    name: 'Curl concentré',
    instructions: 'Assieds-toi sur un banc et appuie l’arrière du bras contre l’intérieur de la cuisse. Monte l’haltère vers l’épaule, puis redescends lentement. Fais les deux bras.',
    safetyNotes: 'Garde le bras immobile et ne balance pas le corps.',
  },
  bayesian_curl: {
    name: 'Curl bayésien à la poulie',
    instructions: 'Dos à une poulie basse, poignée dans une main, bras légèrement derrière le corps. Monte la poignée, puis redescends lentement. Fais les deux bras.',
    safetyNotes: 'Garde le coude immobile. Utilise une charge que tu contrôles en position étirée.',
  },
  spider_curl: {
    name: 'Spider curl',
    instructions: 'Allonge-toi sur le ventre sur un banc incliné, bras pendants. Monte les haltères, contracte en haut, puis redescends lentement.',
    safetyNotes: 'Garde la poitrine sur le banc et le haut des bras immobile.',
  },
  machine_curl: {
    name: 'Curl biceps (machine)',
    instructions: 'Assieds-toi à la machine, bras sur le coussin et coudes alignés avec l’axe. Monte les poignées, puis redescends lentement.',
    safetyNotes: 'Règle le siège pour aligner les coudes avec l’axe. Ne laisse pas la charge retomber.',
  },
  zottman_curl: {
    name: 'Curl Zottman',
    instructions: 'Monte les haltères paumes vers le haut. En haut, tourne les paumes vers le bas, puis redescends lentement les charges paumes vers le bas.',
    safetyNotes: 'Prends une charge plus légère car la descente est plus difficile. Garde les coudes immobiles.',
  },
  band_curl: {
    name: 'Curl à l’élastique',
    instructions: 'Place-toi au milieu de l’élastique et tiens les extrémités, paumes vers l’avant. Garde les coudes le long du corps et monte les mains, puis redescends lentement.',
    safetyNotes: 'Garde l’élastique bien calé sous tes pieds. Vérifie qu’il n’a pas de fissures.',
  },

  // ---------- Triceps ----------
  rope_pushdown: {
    name: 'Extension triceps à la corde',
    instructions: 'Tiens une corde à la poulie haute, coudes le long du corps. Pousse la corde vers le bas et écarte les extrémités en bas, puis laisse-la remonter lentement.',
    safetyNotes: 'Garde les coudes immobiles et ne te penche pas au-dessus de la corde.',
  },
  straight_bar_pushdown: {
    name: 'Extension triceps à la barre droite',
    instructions: 'Tiens une barre droite à la poulie haute, paumes vers le bas et coudes le long du corps. Pousse la barre vers le bas jusqu’à tendre les bras, puis laisse-la remonter lentement.',
    safetyNotes: 'N’utilise pas ton poids de corps pour pousser. Garde les poignets droits.',
  },
  reverse_grip_pushdown: {
    name: 'Extension triceps prise inversée',
    instructions: 'Tiens une barre à la poulie haute, paumes vers le haut et coudes le long du corps. Pousse la barre vers le bas jusqu’à tendre les bras, puis laisse-la remonter lentement.',
    safetyNotes: 'Prends une charge plus légère que pour une extension classique. Garde les poignets fermes.',
  },
  single_arm_cable_ext: {
    name: 'Extension triceps à un bras à la poulie',
    instructions: 'Tiens une poignée simple à la poulie haute d’une main, coude le long du corps. Tends le bras vers le bas, puis laisse-le se replier lentement. Fais les deux bras.',
    safetyNotes: 'Garde le coude immobile. Ne tourne pas le buste pour déplacer la charge.',
  },
  lying_triceps_ext: {
    name: 'Extension triceps allongé aux haltères',
    instructions: 'Allonge-toi sur un banc, haltères au-dessus de la poitrine, paumes face à face. Plie les coudes pour descendre les charges à côté de la tête, puis tends les bras.',
    safetyNotes: 'Garde les coudes pointés vers le haut. Descends lentement pour éloigner les charges de ton visage.',
  },
  db_overhead_ext: {
    name: 'Extension triceps au-dessus de la tête à l’haltère',
    instructions: 'Assis ou debout, tiens un haltère à deux mains au-dessus de la tête. Plie les coudes pour le descendre derrière la tête, puis tends les bras.',
    safetyNotes: 'Garde les coudes près de la tête et ne cambre pas le dos.',
  },
  triceps_kickback: {
    name: 'Kickback triceps',
    instructions: 'Penche-toi en avant, dos plat, le haut du bras collé au corps. Tends le coude pour pousser l’haltère vers l’arrière, puis replie lentement.',
    safetyNotes: 'Utilise une charge légère. Ne balance pas le bras pour déplacer l’haltère.',
  },
  bench_dip: {
    name: 'Dips sur banc',
    instructions: 'Assieds-toi au bord d’un banc, mains à côté des hanches, et avance-toi pour quitter le banc. Plie les coudes pour descendre les hanches, puis repousse.',
    safetyNotes: 'Descends seulement jusqu’à ce que le haut des bras soit parallèle au sol. Garde le dos près du banc.',
  },
  band_triceps_ext: {
    name: 'Extension triceps à l’élastique',
    instructions: 'Fixe l’élastique en hauteur ou tiens-le au-dessus de la tête avec une main derrière le dos. Garde les coudes immobiles et tends les bras contre l’élastique, puis reviens lentement.',
    safetyNotes: 'Vérifie que l’ancrage est solide. Contrôle que l’élastique n’a pas de fissures.',
  },

  // ---------- Avant-bras ----------
  wrist_curl: {
    name: 'Flexion des poignets',
    instructions: 'Assis, pose les avant-bras sur les cuisses ou un banc, paumes vers le haut, poignets dans le vide. Monte les haltères avec les poignets, puis redescends lentement.',
    safetyNotes: 'Utilise des charges légères et une amplitude complète et lente.',
  },
  reverse_wrist_curl: {
    name: 'Extension des poignets',
    instructions: 'Assis, pose les avant-bras sur les cuisses ou un banc, paumes vers le bas, poignets dans le vide. Monte le dos des mains, puis redescends lentement.',
    safetyNotes: 'Utilise des charges très légères et bouge lentement. Arrête si tes poignets font mal.',
  },
  reverse_curl: {
    name: 'Curl prise inversée',
    instructions: 'Tiens une barre paumes vers le bas, prise à peu près à largeur d’épaules. Garde les coudes le long du corps et monte la barre, puis redescends lentement.',
    safetyNotes: 'Prends une charge plus légère que pour un curl classique. Garde les poignets droits.',
  },
  plate_pinch: {
    name: 'Pince de disques',
    instructions: 'Pince deux disques l’un contre l’autre, faces lisses vers l’extérieur, entre les doigts et le pouce. Tiens-toi droit et garde-les le long du corps. Note les secondes de maintien.',
    safetyNotes: 'Tiens les disques bas et éloigne tes pieds au cas où ils glisseraient.',
  },
  dead_hang: {
    name: 'Suspension passive',
    instructions: 'Saisis une barre de traction à largeur d’épaules et suspends-toi bras tendus, pieds décollés du sol. Garde le corps immobile et respire calmement. Note les secondes de maintien.',
    safetyNotes: 'Descends avec contrôle, ne te laisse pas tomber. Arrête si tes épaules font mal.',
  },
  wrist_roller: {
    name: 'Rouleau à poignets',
    instructions: 'Tiens le rouleau devant toi, bras tendus. Tourne la poignée avec les poignets pour enrouler la charge vers le haut, puis déroule lentement pour la redescendre.',
    safetyNotes: 'Commence avec une charge légère. Garde la charge loin de tes pieds.',
  },
  finger_curl: {
    name: 'Flexion des doigts à la barre',
    instructions: 'Tiens une barre paumes vers le haut, assis ou debout. Laisse la barre rouler jusqu’au bout des doigts, puis referme les doigts pour la ramener dans les paumes.',
    safetyNotes: 'Utilise une charge légère et garde une prise ferme pour que la barre ne glisse pas.',
  },
  grip_squeeze: {
    name: 'Serrage de poignée (hand gripper)',
    instructions: 'Tiens un hand gripper ou une balle anti-stress dans une main. Serre aussi fort que possible, maintiens un instant, puis ouvre lentement la main. Fais les deux mains.',
    safetyNotes: 'Choisis un gripper que tu peux fermer complètement. Arrête si tes doigts ou ton poignet font mal.',
  },
};
