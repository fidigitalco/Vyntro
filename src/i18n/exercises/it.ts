import type { ExerciseTextMap } from './types';
import { exercisesMoreA_it } from './more/it-a';
import { exercisesMoreB_it } from './more/it-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Petto ----------
  bench_press: {
    name: "Panca piana con bilanciere",
    instructions: "Sdraiati sulla panca con gli occhi sotto il bilanciere. Impugna poco più larga delle spalle, scapole addotte. Abbassa il bilanciere a metà petto con controllo, poi spingi in alto e leggermente indietro.",
    safetyNotes: "Usa un assistente o i fermi di sicurezza quando ti alleni vicino al cedimento. Tieni i piedi ben piantati ed evita di far rimbalzare il bilanciere sul petto.",
  },
  incline_db_press: {
    name: "Panca inclinata con manubri",
    instructions: "Imposta la panca a circa 30°. Spingi i manubri sopra la parte alta del petto, poi abbassali ai lati del petto con i gomiti leggermente chiusi.",
    safetyNotes: "Porta i manubri al petto prima di sdraiarti e prima di rialzarti.",
  },
  db_bench_press: {
    name: "Panca piana con manubri",
    instructions: "Sdraiati sulla panca piana, manubri sopra il petto. Scendi con controllo finché senti allungare il petto, poi spingi di nuovo in alto.",
    safetyNotes: "Controlla la posizione bassa; non lasciare scendere i gomiti molto sotto il livello della panca.",
  },
  incline_bench_press: {
    name: "Panca inclinata con bilanciere",
    instructions: "Su una panca inclinata, abbassa il bilanciere alla parte alta del petto e spingilo di nuovo sopra le spalle.",
    safetyNotes: "Usa i fermi di sicurezza o un assistente vicino al cedimento.",
  },
  machine_chest_press: {
    name: "Chest press (macchina)",
    instructions: "Regola il sedile in modo che le maniglie siano a metà petto. Spingi in avanti finché le braccia sono quasi tese, poi torna lentamente.",
    safetyNotes: "Tieni la schiena appoggiata allo schienale per tutto il movimento.",
  },
  cable_fly: {
    name: "Croci ai cavi",
    instructions: "Con i gomiti leggermente piegati, avvicina le maniglie davanti al petto con un ampio arco, poi riapri con controllo.",
    safetyNotes: "Mantieni fisso l'angolo dei gomiti; non trasformarlo in una spinta.",
  },
  push_up: {
    name: "Piegamenti sulle braccia",
    instructions: "Mani poco più larghe delle spalle, corpo in linea retta. Abbassa il petto verso il pavimento e spingi di nuovo su.",
    safetyNotes: "Rialza le mani per renderlo più facile. Non lasciare cedere i fianchi.",
  },
  dip: {
    name: "Dip alle parallele",
    instructions: "Sostieniti sulle parallele, inclinati leggermente in avanti e scendi finché le spalle sono appena sotto i gomiti, poi spingi su.",
    safetyNotes: "Scendi solo fin dove è comodo per le spalle.",
  },
  assisted_dip: {
    name: "Dip assistiti (macchina)",
    instructions: "Inginocchiati sul supporto di assistenza ed esegui un dip. Più assistenza lo rende più facile.",
    safetyNotes: "Sali e scendi dal supporto con attenzione.",
  },
  // ---------- Schiena ----------
  deadlift: {
    name: "Stacco da terra",
    instructions: "Bilanciere sopra il centro del piede. Piegati sulle anche per afferrarlo, contrai il core e spingi il pavimento tenendo il bilanciere vicino. Raddrizzati completamente, poi scendi con controllo.",
    safetyNotes: "Mantieni la schiena neutra e il bilanciere vicino al corpo. Impara il movimento prima con carichi leggeri.",
  },
  barbell_row: {
    name: "Rematore con bilanciere",
    instructions: "Piegati in avanti con la schiena piatta. Tira il bilanciere verso le costole basse stringendo le scapole, poi abbassalo con controllo.",
    safetyNotes: "Mantieni stabile l'inclinazione del busto; evita di strappare il peso.",
  },
  db_row: {
    name: "Rematore con manubrio a un braccio",
    instructions: "Appoggiati a una panca. Tira il manubrio verso l'anca, poi abbassalo finché il braccio è teso.",
    safetyNotes: "Tieni la schiena piatta ed evita di ruotare il busto.",
  },
  lat_pulldown: {
    name: "Lat machine",
    instructions: "Impugna la barra poco più larga delle spalle. Tirala verso la parte alta del petto portando giù i gomiti, poi torna lentamente.",
    safetyNotes: "Evita di inclinarti troppo indietro o di tirare dietro la nuca.",
  },
  pull_up: {
    name: "Trazioni alla sbarra",
    instructions: "Appenditi con presa prona. Tira finché il mento supera la sbarra, poi scendi con controllo fino a braccia tese.",
    safetyNotes: "Usa la variante assistita o gli elastici se non riesci ancora a fare ripetizioni complete.",
  },
  assisted_pull_up: {
    name: "Trazioni assistite (macchina)",
    instructions: "Inginocchiati o mettiti in piedi sulla pedana di assistenza ed esegui una trazione. Più assistenza la rende più facile.",
    safetyNotes: "Sali e scendi dalla pedana con attenzione.",
  },
  seated_cable_row: {
    name: "Pulley basso",
    instructions: "Siediti dritto, tira la maniglia verso l'addome stringendo le scapole, poi lascia distendere completamente le braccia.",
    safetyNotes: "Tieni il busto quasi fermo; evita di dondolare.",
  },
  chest_supported_row: {
    name: "Rematore con petto appoggiato",
    instructions: "Petto contro il supporto, tira indietro le maniglie finché i gomiti superano il busto, poi torna lentamente.",
    safetyNotes: "Tieni il petto a contatto con il supporto.",
  },
  inverted_row: {
    name: "Rematore inverso",
    instructions: "Appenditi sotto una sbarra o agli anelli con il corpo dritto. Tira il petto verso la sbarra, poi scendi con controllo.",
    safetyNotes: "Piega le ginocchia per renderlo più facile.",
  },
  // ---------- Spalle ----------
  overhead_press: {
    name: "Military press",
    instructions: "In piedi, bilanciere davanti alle spalle. Contrai il core e spingi sopra la testa, spostando leggermente indietro la testa per far passare il bilanciere, poi abbassa.",
    safetyNotes: "Evita di inarcare troppo la zona lombare; contrai i glutei.",
  },
  db_shoulder_press: {
    name: "Lento con manubri",
    instructions: "Seduto o in piedi, spingi i manubri dall'altezza delle spalle fin sopra la testa, poi abbassali con controllo.",
    safetyNotes: "Usa una panca con schienale se tendi a inarcarti.",
  },
  lateral_raise: {
    name: "Alzate laterali con manubri",
    instructions: "Con i gomiti leggermente piegati, solleva i manubri lateralmente fino a circa l'altezza delle spalle, poi abbassali lentamente.",
    safetyNotes: "Usa pesi leggeri; evita di slanciarti.",
  },
  cable_lateral_raise: {
    name: "Alzata laterale al cavo",
    instructions: "Di fianco a un cavo basso, solleva la maniglia lateralmente fino all'altezza della spalla, poi abbassala lentamente.",
    safetyNotes: "Mantieni il movimento fluido e controllato.",
  },
  face_pull: {
    name: "Face pull",
    instructions: "Con una corda all'altezza del viso, tira verso il viso allargando la corda e ruotando le mani indietro.",
    safetyNotes: "Usa carichi moderati e tieni le spalle basse.",
  },
  rear_delt_fly: {
    name: "Pectoral machine inversa",
    instructions: "Rivolto verso il supporto, porta indietro le maniglie con un ampio arco guidando con i gomiti, poi torna lentamente.",
    safetyNotes: "Tieni il petto sul supporto.",
  },
  // ---------- Bicipiti ----------
  barbell_curl: {
    name: "Curl con bilanciere",
    instructions: "Gomiti lungo i fianchi, porta il bilanciere verso le spalle, poi abbassalo completamente.",
    safetyNotes: "Evita di dondolare il busto per sollevare il peso.",
  },
  db_curl: {
    name: "Curl con manubri",
    instructions: "Fletti i manubri ruotando i palmi verso l'alto, poi abbassali con controllo fino all'estensione completa.",
    safetyNotes: "Tieni i gomiti vicino al corpo.",
  },
  hammer_curl: {
    name: "Curl a martello",
    instructions: "Con i palmi rivolti l'uno verso l'altro, solleva i manubri e abbassali lentamente.",
    safetyNotes: "Evita di dondolare.",
  },
  cable_curl: {
    name: "Curl al cavo",
    instructions: "Di fronte a un cavo basso, fletti la barra o la maniglia verso l'alto, poi abbassala lentamente.",
    safetyNotes: "Tieni i gomiti fermi.",
  },
  // ---------- Tricipiti ----------
  triceps_pushdown: {
    name: "Pushdown tricipiti al cavo",
    instructions: "Gomiti lungo i fianchi, spingi la barra o la corda verso il basso finché le braccia sono tese, poi torna lentamente.",
    safetyNotes: "Tieni i gomiti fermi; non sporgerti sopra il peso.",
  },
  overhead_triceps_ext: {
    name: "Estensioni tricipiti sopra la testa al cavo",
    instructions: "Dando le spalle al cavo, distendi le braccia sopra la testa partendo dai gomiti piegati, poi torna lentamente.",
    safetyNotes: "Usa una posizione con un piede avanti per l'equilibrio.",
  },
  skull_crusher: {
    name: "French press con bilanciere EZ",
    instructions: "Sdraiato su una panca, abbassa il bilanciere verso la fronte o dietro la testa piegando i gomiti, poi distendi.",
    safetyNotes: "Usa carichi moderati e controlla la discesa.",
  },
  close_grip_bench: {
    name: "Panca piana presa stretta",
    instructions: "Panca piana con le mani circa alla larghezza delle spalle, tenendo i gomiti più vicini al corpo.",
    safetyNotes: "Usa un assistente o i fermi di sicurezza vicino al cedimento.",
  },
  // ---------- Quadricipiti ----------
  back_squat: {
    name: "Squat con bilanciere",
    instructions: "Bilanciere sulla parte alta della schiena, piedi circa alla larghezza delle spalle. Contrai il core, scendi tra le anche fino a una profondità comoda, poi risali.",
    safetyNotes: "Esegui lo squat nel rack con i fermi di sicurezza appena sotto la tua posizione più bassa.",
  },
  front_squat: {
    name: "Front squat",
    instructions: "Bilanciere appoggiato sulla parte anteriore delle spalle, gomiti alti. Scendi mantenendo il busto eretto, poi risali.",
    safetyNotes: "Usa i fermi di sicurezza. Lascia cadere il bilanciere in avanti se perdi la posizione.",
  },
  goblet_squat: {
    name: "Goblet squat",
    instructions: "Tieni un manubrio al petto. Scendi tra le ginocchia con il busto eretto, poi risali.",
    safetyNotes: "Tieni i talloni a terra.",
  },
  leg_press: {
    name: "Leg press",
    instructions: "Piedi alla larghezza delle spalle sulla pedana. Scendi finché le ginocchia sono ben piegate senza che la zona lombare si sollevi, poi spingi.",
    safetyNotes: "Non bloccare bruscamente le ginocchia in alto; tieni la zona lombare sullo schienale.",
  },
  hack_squat: {
    name: "Hack squat (macchina)",
    instructions: "Schiena contro lo schienale, scendi fino a una profondità comoda, poi spingi per risalire.",
    safetyNotes: "Inserisci le leve di sicurezza prima di uscire dalla macchina.",
  },
  leg_extension: {
    name: "Leg extension",
    instructions: "Estendi le ginocchia finché le gambe sono dritte, fai una breve pausa, poi abbassa lentamente.",
    safetyNotes: "Allinea il ginocchio con il perno della macchina.",
  },
  bulgarian_split_squat: {
    name: "Squat bulgaro",
    instructions: "Piede posteriore su una panca, abbassa il ginocchio dietro verso il pavimento, poi risali spingendo con il piede davanti.",
    safetyNotes: "Inizia a corpo libero per trovare l'equilibrio.",
  },
  walking_lunge: {
    name: "Affondi in camminata",
    instructions: "Fai un passo avanti e abbassa il ginocchio dietro verso il pavimento, poi prosegui con la ripetizione successiva.",
    safetyNotes: "Assicurati di avere lo spazio libero davanti.",
  },
  bodyweight_squat: {
    name: "Squat a corpo libero",
    instructions: "Piedi alla larghezza delle spalle, scendi tra le anche e torna su.",
    safetyNotes: "Tieniti a un appoggio se hai problemi di equilibrio.",
  },
  // ---------- Femorali ----------
  romanian_deadlift: {
    name: "Stacco rumeno",
    instructions: "Ginocchia morbide, spingi le anche indietro e abbassa il bilanciere lungo le gambe finché senti allungare i femorali, poi risali.",
    safetyNotes: "Mantieni la schiena neutra; scendi solo finché riesci senza curvarla.",
  },
  db_romanian_deadlift: {
    name: "Stacco rumeno con manubri",
    instructions: "Piegati sulle anche con i manubri vicini alle gambe finché senti l'allungamento, poi torna in piedi.",
    safetyNotes: "Mantieni la schiena neutra.",
  },
  lying_leg_curl: {
    name: "Leg curl sdraiato",
    instructions: "Porta il rullo verso i glutei, poi abbassa lentamente fino all'estensione completa.",
    safetyNotes: "Tieni le anche appoggiate al supporto.",
  },
  seated_leg_curl: {
    name: "Leg curl seduto",
    instructions: "Porta il rullo in basso e indietro, poi torna lentamente.",
    safetyNotes: "Regola il fermo delle cosce per restare ben seduto.",
  },
  // ---------- Glutei ----------
  hip_thrust: {
    name: "Hip thrust con bilanciere",
    instructions: "Parte alta della schiena su una panca, bilanciere sulle anche. Spingi le anche in alto finché il corpo è dritto dalle spalle alle ginocchia, poi scendi.",
    safetyNotes: "Usa un cuscinetto sul bilanciere. Evita di inarcarti troppo in alto.",
  },
  glute_bridge: {
    name: "Ponte glutei",
    instructions: "Sdraiato sulla schiena, ginocchia piegate, spingi le anche in alto e contrai i glutei, poi scendi.",
    safetyNotes: "Il movimento parte dalle anche, non dalla zona lombare.",
  },
  cable_kickback: {
    name: "Slanci glutei al cavo",
    instructions: "Con una cavigliera, spingi la gamba indietro e leggermente in alto tenendo il busto fermo.",
    safetyNotes: "Tieniti alla macchina per l'equilibrio.",
  },
  hip_abduction: {
    name: "Abduzione anche (macchina)",
    instructions: "Spingi i cuscinetti verso l'esterno con le ginocchia, fai una pausa, poi torna lentamente.",
    safetyNotes: "Usa un ritmo controllato.",
  },
  // ---------- Polpacci ----------
  standing_calf_raise: {
    name: "Calf raise in piedi",
    instructions: "Avampiedi sul gradino, abbassa i talloni per allungare, poi sali il più in alto possibile.",
    safetyNotes: "Fai una pausa in basso invece di rimbalzare.",
  },
  seated_calf_raise: {
    name: "Calf raise da seduto",
    instructions: "Ginocchia sotto il cuscinetto, abbassa i talloni poi sollevali il più in alto possibile.",
    safetyNotes: "Controlla l'allungamento in basso.",
  },
  // ---------- Core ----------
  plank: {
    name: "Plank",
    instructions: "Avambracci a terra, corpo dritto dalla testa ai talloni. Mantieni respirando regolarmente. Registra i secondi come ripetizioni.",
    safetyNotes: "Fermati quando non riesci più a tenere le anche allineate.",
  },
  hanging_knee_raise: {
    name: "Sollevamento ginocchia alla sbarra",
    instructions: "Appeso a una sbarra, porta le ginocchia verso il petto arrotolando il bacino, poi abbassa lentamente.",
    safetyNotes: "Evita di dondolare.",
  },
  cable_crunch: {
    name: "Crunch al cavo",
    instructions: "In ginocchio, tieni la corda vicino alla testa e porta le costole verso le anche, poi torna su.",
    safetyNotes: "Muoviti con la colonna, non con le anche.",
  },
  ab_wheel: {
    name: "Ruota per addominali",
    instructions: "Dalle ginocchia, rotola in avanti mantenendo il core contratto, poi torna indietro.",
    safetyNotes: "Vai avanti solo finché la zona lombare non cede.",
  },
  kb_swing: {
    name: "Kettlebell swing",
    instructions: "Piegati sulle anche e porta il kettlebell indietro tra le gambe, poi spingi le anche in avanti con decisione per farlo oscillare fino all'altezza del petto.",
    safetyNotes: "È un movimento di cerniera dell'anca, non uno squat né un'alzata con le braccia.",
  },

  // ---------- Cardio ----------
  running: {
    name: "Corsa",
    instructions: "All'aperto o sul tapis roulant. Corri con il busto eretto e le spalle rilassate, appoggia il piede morbido sotto le anche e tieni un ritmo che riesci a mantenere. Registra i minuti e, se la conosci, la distanza.",
    safetyNotes: "Aumenta tempo e distanza gradualmente. Riscaldati con qualche minuto di corsa leggera o camminata.",
  },
  incline_walk: {
    name: "Camminata in pendenza sul tapis roulant",
    instructions: "Imposta una pendenza e una velocità di camminata sostenuta. Stai dritto e muovi le braccia in modo naturale, senza tenerti ai corrimano.",
    safetyNotes: "Riduci la pendenza o la velocità se hai bisogno di tenerti. Aggancia la chiave di sicurezza ai vestiti.",
  },
  cycling: {
    name: "Cyclette",
    instructions: "Regola la sella in modo che il ginocchio resti leggermente piegato nel punto più basso della pedalata. Pedala in modo fluido a cadenza costante e regola la resistenza in base allo sforzo.",
    safetyNotes: "Una sella troppo bassa sovraccarica le ginocchia. Tieni rilassata la parte superiore del corpo.",
  },
  rowing_machine: {
    name: "Vogatore",
    instructions: "Spingi prima con le gambe, poi inclinati leggermente indietro e tira la maniglia verso le costole basse. Torna in ordine inverso: braccia, busto, poi gambe.",
    safetyNotes: "Tieni la schiena dritta ed evita di incurvarla all'inizio della vogata. Gran parte della potenza viene dalle gambe.",
  },
  elliptical: {
    name: "Ellittica",
    instructions: "Stai dritto, spingi e tira le maniglie mentre muovi i pedali con una falcata fluida. Aumenta la resistenza o la pendenza per lavorare di più.",
    safetyNotes: "Tieni tutto il piede sui pedali e le ginocchia morbide.",
  },
  stair_climber: {
    name: "Simulatore di scale",
    instructions: "Sali a ritmo costante con tutto il piede su ogni gradino. Stai dritto e usa i corrimano solo per l'equilibrio.",
    safetyNotes: "Inizia piano; appoggiarti ai corrimano toglie lavoro alle gambe.",
  },
  jump_rope: {
    name: "Salto con la corda",
    instructions: "Fai girare la corda con i polsi, gomiti vicini al corpo. Fai salti piccoli e rapidi sugli avampiedi.",
    safetyNotes: "Salta su una superficie che ammortizza e aumenta il tempo gradualmente per risparmiare polpacci e tibie.",
  },
  swimming: {
    name: "Nuoto",
    instructions: "Qualsiasi stile a ritmo costante. Respira in modo ritmico e tieni il corpo allungato e vicino alla superficie.",
    safetyNotes: "Nuota in un luogo sicuro e sorvegliato, e riposati a bordo vasca quando ne hai bisogno.",
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesIt: ExerciseTextMap = { ...core, ...exercisesMoreA_it, ...exercisesMoreB_it };
