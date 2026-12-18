import type { ExerciseTextMap } from './types';
import { exercisesMoreA_de } from './more/de-a';
import { exercisesMoreB_de } from './more/de-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Brust ----------
  bench_press: {
    name: 'Bankdrücken (Langhantel)',
    instructions: 'Leg dich so auf die Bank, dass die Augen unter der Stange sind. Greif etwas breiter als schulterbreit, Schulterblätter zurückgezogen. Senke die Stange kontrolliert zur Brustmitte, dann drück sie nach oben und leicht nach hinten.',
    safetyNotes: 'Nutze einen Spotter oder Sicherheitsablagen, wenn du nah ans Muskelversagen gehst. Füße fest am Boden und die Stange nicht von der Brust abfedern lassen.',
  },
  incline_db_press: {
    name: 'Schrägbankdrücken (Kurzhantel)',
    instructions: 'Stell die Bank auf etwa 30° ein. Drück die Kurzhanteln über die obere Brust, dann senke sie mit leicht angelegten Ellbogen seitlich neben die Brust.',
    safetyNotes: 'Bring die Kurzhanteln an die Brust, bevor du dich zurücklegst und bevor du dich aufsetzt.',
  },
  db_bench_press: {
    name: 'Bankdrücken (Kurzhantel)',
    instructions: 'Leg dich flach hin, Kurzhanteln über der Brust. Senke sie kontrolliert, bis du eine Dehnung in der Brust spürst, dann drück sie wieder hoch.',
    safetyNotes: 'Kontrolliere den tiefsten Punkt; lass die Ellbogen nicht weit unter die Bank sinken.',
  },
  incline_bench_press: {
    name: 'Schrägbankdrücken (Langhantel)',
    instructions: 'Senke die Stange auf der Schrägbank zur oberen Brust und drück sie wieder über die Schultern.',
    safetyNotes: 'Nutze Sicherheitsablagen oder einen Spotter, wenn du nah am Muskelversagen bist.',
  },
  machine_chest_press: {
    name: 'Brustpresse (Maschine)',
    instructions: 'Stell den Sitz so ein, dass die Griffe auf Höhe der Brustmitte sind. Drück nach vorn, bis die Arme fast gestreckt sind, dann langsam zurück.',
    safetyNotes: 'Halte den Rücken die ganze Zeit am Polster.',
  },
  cable_fly: {
    name: 'Cable Flys',
    instructions: 'Mit leicht gebeugten Ellbogen die Griffe in einem weiten Bogen vor der Brust zusammenführen, dann kontrolliert wieder öffnen.',
    safetyNotes: 'Halte den Ellbogenwinkel fest; mach keine Druckbewegung daraus.',
  },
  push_up: {
    name: 'Liegestütz',
    instructions: 'Hände etwas breiter als schulterbreit, Körper in einer Linie. Senke die Brust Richtung Boden und drück dich wieder hoch.',
    safetyNotes: 'Hände erhöht abstützen macht es leichter. Lass die Hüfte nicht durchhängen.',
  },
  dip: {
    name: 'Dips',
    instructions: 'Stütz dich auf Barren, lehn dich leicht nach vorn und senke dich ab, bis die Schultern knapp unter den Ellbogen sind, dann drück dich hoch.',
    safetyNotes: 'Geh nur so tief, wie es für deine Schultern angenehm ist.',
  },
  assisted_dip: {
    name: 'Unterstützte Dips (Maschine)',
    instructions: 'Knie dich auf das Unterstützungspolster und mach einen Dip. Mehr Unterstützung macht es leichter.',
    safetyNotes: 'Steig vorsichtig auf das Polster und wieder herunter.',
  },
  // ---------- Rücken ----------
  deadlift: {
    name: 'Kreuzheben',
    instructions: 'Stange über dem Mittelfuß. Beuge dich in der Hüfte, um sie zu greifen, spann an und drück den Boden weg, die Stange bleibt nah am Körper. Richte dich ganz auf und senke dann kontrolliert ab.',
    safetyNotes: 'Halte die Wirbelsäule neutral und die Stange nah am Körper. Lerne die Bewegung zuerst mit leichtem Gewicht.',
  },
  barbell_row: {
    name: 'Langhantelrudern',
    instructions: 'Beug dich mit geradem Rücken nach vorn. Zieh die Stange Richtung untere Rippen, Schulterblätter zusammen, dann kontrolliert absenken.',
    safetyNotes: 'Halte den Oberkörperwinkel stabil; reiß das Gewicht nicht hoch.',
  },
  db_row: {
    name: 'Einarmiges Kurzhantelrudern',
    instructions: 'Stütz dich auf einer Bank ab. Zieh die Kurzhantel Richtung Hüfte, dann senke sie, bis der Arm gestreckt ist.',
    safetyNotes: 'Halte den Rücken gerade und verdreh den Oberkörper nicht.',
  },
  lat_pulldown: {
    name: 'Latzug',
    instructions: 'Greif die Stange etwas breiter als schulterbreit. Zieh sie zur oberen Brust, indem du die Ellbogen nach unten führst, dann langsam zurück.',
    safetyNotes: 'Lehn dich nicht weit zurück und zieh nicht hinter den Nacken.',
  },
  pull_up: {
    name: 'Klimmzug',
    instructions: 'Häng dich im Obergriff an die Stange. Zieh dich hoch, bis das Kinn über der Stange ist, dann kontrolliert in den vollen Hang absenken.',
    safetyNotes: 'Nutze die unterstützte Variante oder Bänder, wenn du noch keine vollen Wiederholungen schaffst.',
  },
  assisted_pull_up: {
    name: 'Unterstützter Klimmzug (Maschine)',
    instructions: 'Knie oder stell dich auf die Unterstützungsplattform und mach einen Klimmzug. Mehr Unterstützung macht es leichter.',
    safetyNotes: 'Steig vorsichtig auf die Plattform und wieder herunter.',
  },
  seated_cable_row: {
    name: 'Rudern am Kabelzug (sitzend)',
    instructions: 'Setz dich aufrecht hin, zieh den Griff zum Bauch und drück die Schulterblätter zusammen, dann lass die Arme ganz strecken.',
    safetyNotes: 'Halte den Oberkörper weitgehend ruhig; nicht schaukeln.',
  },
  chest_supported_row: {
    name: 'Rudern mit Brustauflage',
    instructions: 'Brust am Polster, zieh die Griffe zurück, bis die Ellbogen am Oberkörper vorbei sind, dann langsam zurück.',
    safetyNotes: 'Halte die Brust in Kontakt mit dem Polster.',
  },
  inverted_row: {
    name: 'Umgekehrtes Rudern',
    instructions: 'Häng dich mit gestrecktem Körper unter eine Stange oder Ringe. Zieh die Brust zur Stange, dann kontrolliert absenken.',
    safetyNotes: 'Beug die Knie, um es leichter zu machen.',
  },
  // ---------- Schultern ----------
  overhead_press: {
    name: 'Schulterdrücken (Langhantel)',
    instructions: 'Im Stand, Stange vorn auf den Schultern. Spann an und drück sie über den Kopf, Kopf dabei leicht zurücknehmen, dann absenken.',
    safetyNotes: 'Vermeide ein starkes Hohlkreuz; spann das Gesäß an.',
  },
  db_shoulder_press: {
    name: 'Schulterdrücken (Kurzhantel)',
    instructions: 'Sitzend oder stehend die Kurzhanteln von Schulterhöhe über den Kopf drücken, dann kontrolliert absenken.',
    safetyNotes: 'Nutze eine Bank mit Rückenlehne, wenn du zum Hohlkreuz neigst.',
  },
  lateral_raise: {
    name: 'Seitheben (Kurzhantel)',
    instructions: 'Mit leicht gebeugten Ellbogen die Kurzhanteln seitlich bis etwa Schulterhöhe heben, dann langsam absenken.',
    safetyNotes: 'Nimm leichte Gewichte; nicht schwingen.',
  },
  cable_lateral_raise: {
    name: 'Seitheben am Kabelzug',
    instructions: 'Stell dich seitlich zu einem unteren Kabelzug, heb den Griff seitlich bis Schulterhöhe, dann langsam absenken.',
    safetyNotes: 'Halte die Bewegung gleichmäßig und kontrolliert.',
  },
  face_pull: {
    name: 'Face Pulls',
    instructions: 'Mit einem Seil auf Gesichtshöhe zum Gesicht ziehen, dabei das Seil auseinanderziehen und die Hände nach hinten drehen.',
    safetyNotes: 'Nimm moderate Gewichte und halte die Schultern unten.',
  },
  rear_delt_fly: {
    name: 'Reverse Butterfly',
    instructions: 'Mit dem Gesicht zum Polster die Griffe in einem weiten Bogen nach hinten führen, Ellbogen voran, dann langsam zurück.',
    safetyNotes: 'Halte die Brust am Polster.',
  },
  // ---------- Arme ----------
  barbell_curl: {
    name: 'Langhantel-Curls',
    instructions: 'Ellbogen seitlich am Körper, die Stange Richtung Schultern curlen, dann ganz absenken.',
    safetyNotes: 'Schwing nicht mit dem Oberkörper, um das Gewicht zu heben.',
  },
  db_curl: {
    name: 'Kurzhantel-Curls',
    instructions: 'Curle die Kurzhanteln und dreh dabei die Handflächen nach oben, dann kontrolliert bis zur vollen Streckung absenken.',
    safetyNotes: 'Halte die Ellbogen nah am Körper.',
  },
  hammer_curl: {
    name: 'Hammer-Curls',
    instructions: 'Handflächen zueinander, die Kurzhanteln hochcurlen und langsam absenken.',
    safetyNotes: 'Nicht schwingen.',
  },
  cable_curl: {
    name: 'Curls am Kabelzug',
    instructions: 'Mit dem Gesicht zu einem unteren Kabelzug die Stange oder den Griff hochcurlen, dann langsam absenken.',
    safetyNotes: 'Halte die Ellbogen ruhig.',
  },
  triceps_pushdown: {
    name: 'Trizepsdrücken am Kabelzug',
    instructions: 'Ellbogen seitlich am Körper, Stange oder Seil nach unten drücken, bis die Arme gestreckt sind, dann langsam zurück.',
    safetyNotes: 'Ellbogen fixiert halten; lehn dich nicht über das Gewicht.',
  },
  overhead_triceps_ext: {
    name: 'Trizepsstrecken über Kopf (Kabelzug)',
    instructions: 'Mit dem Rücken zum Kabelzug die Arme aus gebeugter Ellbogenposition über dem Kopf strecken, dann langsam zurück.',
    safetyNotes: 'Nutze einen Ausfallschritt für mehr Gleichgewicht.',
  },
  skull_crusher: {
    name: 'French Press (SZ-Stange)',
    instructions: 'Auf einer Bank liegend die Stange durch Beugen der Ellbogen zur Stirn oder hinter den Kopf senken, dann strecken.',
    safetyNotes: 'Nimm moderate Gewichte und kontrolliere das Absenken.',
  },
  close_grip_bench: {
    name: 'Enges Bankdrücken',
    instructions: 'Bankdrücken mit etwa schulterbreitem Griff, Ellbogen näher am Körper.',
    safetyNotes: 'Nutze einen Spotter oder Sicherheitsablagen nahe am Muskelversagen.',
  },
  // ---------- Beine ----------
  back_squat: {
    name: 'Kniebeuge (Langhantel)',
    instructions: 'Stange auf dem oberen Rücken, Füße etwa schulterbreit. Spann an, setz dich zwischen die Hüften bis zu einer angenehmen Tiefe, dann steh auf.',
    safetyNotes: 'Beuge im Rack mit Sicherheitsablagen knapp unter deiner tiefsten Position.',
  },
  front_squat: {
    name: 'Frontkniebeuge',
    instructions: 'Stange vorn auf den Schultern, Ellbogen hoch. Geh mit aufrechtem Oberkörper in die Hocke, dann steh auf.',
    safetyNotes: 'Nutze Sicherheitsablagen. Lass die Stange nach vorn fallen, wenn du die Position verlierst.',
  },
  goblet_squat: {
    name: 'Goblet Squat',
    instructions: 'Halte eine Kurzhantel vor der Brust. Geh mit aufrechtem Oberkörper zwischen die Knie in die Hocke, dann steh auf.',
    safetyNotes: 'Lass die Fersen am Boden.',
  },
  leg_press: {
    name: 'Beinpresse',
    instructions: 'Füße schulterbreit auf der Plattform. Senke ab, bis die Knie deutlich gebeugt sind, ohne dass der untere Rücken abhebt, dann drücken.',
    safetyNotes: 'Knie oben nicht hart durchstrecken; unteren Rücken am Polster lassen.',
  },
  hack_squat: {
    name: 'Hackenschmidt-Kniebeuge (Maschine)',
    instructions: 'Rücken am Polster, bis zu einer angenehmen Tiefe in die Hocke gehen, dann wieder hochdrücken.',
    safetyNotes: 'Leg die Sicherheitsgriffe um, bevor du aussteigst.',
  },
  leg_extension: {
    name: 'Beinstrecker',
    instructions: 'Streck die Knie, bis die Beine gerade sind, kurz halten, dann langsam absenken.',
    safetyNotes: 'Richte das Knie am Drehpunkt der Maschine aus.',
  },
  bulgarian_split_squat: {
    name: 'Bulgarische Kniebeuge',
    instructions: 'Hinteren Fuß auf eine Bank, hinteres Knie Richtung Boden senken, dann über den vorderen Fuß hochdrücken.',
    safetyNotes: 'Starte mit Eigengewicht, um dein Gleichgewicht zu finden.',
  },
  walking_lunge: {
    name: 'Gehende Ausfallschritte',
    instructions: 'Mach einen Schritt nach vorn und senke das hintere Knie Richtung Boden, dann geh direkt in die nächste Wiederholung.',
    safetyNotes: 'Achte auf einen freien Weg.',
  },
  bodyweight_squat: {
    name: 'Kniebeuge ohne Gewicht',
    instructions: 'Füße schulterbreit, zwischen die Hüften setzen und wieder aufstehen.',
    safetyNotes: 'Halt dich fest, wenn das Gleichgewicht ein Problem ist.',
  },
  romanian_deadlift: {
    name: 'Rumänisches Kreuzheben',
    instructions: 'Knie leicht gebeugt, Hüfte nach hinten schieben und die Stange an den Beinen entlang senken, bis du eine Dehnung im Beinbeuger spürst, dann aufrichten.',
    safetyNotes: 'Wirbelsäule neutral halten; geh nur so tief, wie du ohne Rundrücken kommst.',
  },
  db_romanian_deadlift: {
    name: 'Rumänisches Kreuzheben (Kurzhantel)',
    instructions: 'Mit Kurzhanteln nah an den Beinen in der Hüfte beugen, bis du eine Dehnung spürst, dann zurück in den Stand.',
    safetyNotes: 'Halte den Rücken neutral.',
  },
  lying_leg_curl: {
    name: 'Beinbeuger liegend',
    instructions: 'Curle das Polster Richtung Gesäß, dann langsam bis zur vollen Streckung absenken.',
    safetyNotes: 'Halte die Hüfte am Polster.',
  },
  seated_leg_curl: {
    name: 'Beinbeuger sitzend',
    instructions: 'Curle das Polster nach unten und hinten, dann langsam zurück.',
    safetyNotes: 'Stell das Oberschenkelpolster so ein, dass du fest sitzt.',
  },
  hip_thrust: {
    name: 'Hip Thrust (Langhantel)',
    instructions: 'Oberer Rücken auf einer Bank, Stange über der Hüfte. Drück die Hüfte hoch, bis der Körper von Schultern bis Knien gerade ist, dann absenken.',
    safetyNotes: 'Nutze ein Polster auf der Stange. Oben kein Hohlkreuz machen.',
  },
  glute_bridge: {
    name: 'Glute Bridge',
    instructions: 'In Rückenlage, Knie gebeugt, die Hüfte hochdrücken und das Gesäß anspannen, dann absenken.',
    safetyNotes: 'Die Bewegung kommt aus der Hüfte, nicht aus dem unteren Rücken.',
  },
  cable_kickback: {
    name: 'Glute Kickback am Kabelzug',
    instructions: 'Mit Fußschlaufe das Bein nach hinten und leicht nach oben strecken, Oberkörper bleibt ruhig.',
    safetyNotes: 'Halt dich zur Balance an der Maschine fest.',
  },
  hip_abduction: {
    name: 'Abduktoren (Maschine)',
    instructions: 'Drück die Polster mit den Knien nach außen, kurz halten, dann langsam zurück.',
    safetyNotes: 'Arbeite mit kontrolliertem Tempo.',
  },
  standing_calf_raise: {
    name: 'Wadenheben stehend',
    instructions: 'Fußballen auf der Stufe, Fersen zur Dehnung senken, dann so hoch wie möglich drücken.',
    safetyNotes: 'Unten kurz halten statt zu federn.',
  },
  seated_calf_raise: {
    name: 'Wadenheben sitzend',
    instructions: 'Knie unter dem Polster, Fersen senken und dann so hoch wie möglich heben.',
    safetyNotes: 'Kontrolliere die Dehnung unten.',
  },
  // ---------- Rumpf ----------
  plank: {
    name: 'Unterarmstütz (Plank)',
    instructions: 'Unterarme am Boden, Körper gerade von Kopf bis Ferse. Halten und dabei ruhig atmen. Trag Sekunden als Wiederholungen ein.',
    safetyNotes: 'Hör auf, wenn du die Hüfte nicht mehr gerade halten kannst.',
  },
  hanging_knee_raise: {
    name: 'Knieheben im Hang',
    instructions: 'Häng dich an eine Stange und zieh die Knie Richtung Brust, Becken dabei einrollen, dann langsam absenken.',
    safetyNotes: 'Nicht schwingen.',
  },
  cable_crunch: {
    name: 'Kabel-Crunch',
    instructions: 'Kniend das Seil am Kopf halten und die Rippen Richtung Hüfte einrollen, dann zurück.',
    safetyNotes: 'Beweg dich über die Wirbelsäule, nicht über die Hüfte.',
  },
  ab_wheel: {
    name: 'Ab Wheel Rollout',
    instructions: 'Aus dem Kniestand nach vorn rollen, Rumpf angespannt, dann zurückziehen.',
    safetyNotes: 'Roll nur so weit, wie du ohne durchhängenden unteren Rücken kommst.',
  },
  kb_swing: {
    name: 'Kettlebell Swing',
    instructions: 'In der Hüfte beugen und die Kugel nach hinten schwingen, dann die Hüfte explosiv nach vorn bringen und sie auf Brusthöhe schwingen.',
    safetyNotes: 'Es ist eine Hüftbewegung, keine Kniebeuge und kein Armheben.',
  },

  // ---------- Cardio ----------
  running: {
    name: 'Laufen',
    instructions: 'Draußen oder auf dem Laufband. Lauf aufrecht mit lockeren Schultern, setz den Fuß weich unter der Hüfte auf und halte ein Tempo, das du durchhalten kannst. Trag die Minuten und, wenn du sie kennst, die Distanz ein.',
    safetyNotes: 'Steigere Zeit und Distanz schrittweise. Wärm dich mit ein paar Minuten lockerem Joggen oder Gehen auf.',
  },
  incline_walk: {
    name: 'Gehen auf dem Laufband mit Steigung',
    instructions: 'Stell eine Steigung und ein zügiges Gehtempo ein. Bleib aufrecht und schwing die Arme natürlich mit, ohne dich an den Griffen festzuhalten.',
    safetyNotes: 'Verringere Steigung oder Tempo, wenn du dich festhalten musst. Befestige den Sicherheitsclip an deiner Kleidung.',
  },
  cycling: {
    name: 'Radfahren (Ergometer)',
    instructions: 'Stell den Sattel so ein, dass das Knie am tiefsten Punkt der Pedalbewegung leicht gebeugt ist. Tritt gleichmäßig mit konstanter Trittfrequenz und pass den Widerstand an deine Anstrengung an.',
    safetyNotes: 'Ein zu niedriger Sattel belastet die Knie. Halte den Oberkörper locker.',
  },
  rowing_machine: {
    name: 'Rudergerät',
    instructions: 'Drück dich zuerst mit den Beinen ab, lehn dich dann leicht zurück und zieh den Griff zu den unteren Rippen. Zurück in umgekehrter Reihenfolge: Arme, Oberkörper, dann Beine.',
    safetyNotes: 'Halte den Rücken gerade und mach am Anfang des Zugs keinen Rundrücken. Die meiste Kraft kommt aus den Beinen.',
  },
  elliptical: {
    name: 'Crosstrainer',
    instructions: 'Steh aufrecht, drück und zieh die Griffe, während du die Pedale in einer flüssigen Schrittbewegung bewegst. Erhöhe Widerstand oder Steigung, um härter zu arbeiten.',
    safetyNotes: 'Lass den ganzen Fuß auf den Pedalen und die Knie leicht gebeugt.',
  },
  stair_climber: {
    name: 'Treppensteiger',
    instructions: 'Steig in gleichmäßigem Tempo mit dem ganzen Fuß auf jede Stufe. Bleib aufrecht und nutze die Griffe nur fürs Gleichgewicht.',
    safetyNotes: 'Fang langsam an; wenn du dich auf die Griffe stützt, nimmst du den Beinen die Arbeit ab.',
  },
  jump_rope: {
    name: 'Seilspringen',
    instructions: 'Dreh das Seil aus den Handgelenken, Ellbogen nah am Körper. Mach kleine, schnelle Sprünge auf den Fußballen.',
    safetyNotes: 'Spring auf einem nachgiebigen Untergrund und steigere die Zeit langsam, um Waden und Schienbeine zu schonen.',
  },
  swimming: {
    name: 'Schwimmen',
    instructions: 'Jeder Schwimmstil in gleichmäßigem Tempo. Atme rhythmisch und halte den Körper lang und nah an der Wasseroberfläche.',
    safetyNotes: 'Schwimm nur, wo es sicher ist und Aufsicht gibt, und ruh dich am Beckenrand aus, wann immer du es brauchst.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesDe: ExerciseTextMap = { ...core, ...exercisesMoreA_de, ...exercisesMoreB_de };
