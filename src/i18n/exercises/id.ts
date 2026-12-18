import type { ExerciseTextMap } from './types';
import { exercisesMoreA_id } from './more/id-a';
import { exercisesMoreB_id } from './more/id-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Dada ----------
  bench_press: {
    name: 'Bench Press Barbel',
    instructions: 'Berbaring di bangku dengan mata tepat di bawah barbel. Genggam sedikit lebih lebar dari bahu, tarik tulang belikat ke belakang. Turunkan barbel ke tengah dada dengan terkontrol, lalu dorong ke atas dan sedikit ke belakang.',
    safetyNotes: 'Gunakan spotter atau pengaman rak saat berlatih mendekati batas. Tapakkan kaki dengan mantap dan jangan memantulkan barbel dari dada.',
  },
  incline_db_press: {
    name: 'Incline Press Dumbel',
    instructions: 'Atur bangku sekitar 30°. Dorong dumbel ke atas di atas dada bagian atas, lalu turunkan ke samping dada dengan siku sedikit merapat.',
    safetyNotes: 'Bawa dumbel ke dada sebelum berbaring dan sebelum duduk kembali.',
  },
  db_bench_press: {
    name: 'Bench Press Dumbel',
    instructions: 'Berbaring datar, dumbel di atas dada. Turunkan dengan terkontrol sampai dada terasa teregang, lalu dorong kembali ke atas.',
    safetyNotes: 'Kontrol posisi terbawah; jangan biarkan siku turun jauh di bawah bangku.',
  },
  incline_bench_press: {
    name: 'Incline Bench Press Barbel',
    instructions: 'Di bangku miring, turunkan barbel ke dada atas lalu dorong kembali ke atas bahu.',
    safetyNotes: 'Gunakan pengaman rak atau spotter saat mendekati batas.',
  },
  machine_chest_press: {
    name: 'Chest Press Mesin',
    instructions: 'Atur kursi agar pegangan setinggi tengah dada. Dorong ke depan sampai lengan hampir lurus, lalu kembali perlahan.',
    safetyNotes: 'Jaga punggung tetap menempel pada sandaran sepanjang gerakan.',
  },
  cable_fly: {
    name: 'Cable Fly',
    instructions: 'Dengan siku sedikit ditekuk, satukan pegangan dalam lengkungan lebar di depan dada, lalu buka kembali dengan terkontrol.',
    safetyNotes: 'Jaga sudut siku tetap; jangan berubah menjadi gerakan mendorong.',
  },
  push_up: {
    name: 'Push-Up',
    instructions: 'Tangan sedikit lebih lebar dari bahu, tubuh lurus. Turunkan dada ke arah lantai lalu dorong kembali ke atas.',
    safetyNotes: 'Tinggikan posisi tangan agar lebih mudah. Jangan biarkan pinggul turun.',
  },
  dip: {
    name: 'Dip',
    instructions: 'Topang tubuh di palang paralel, condong sedikit ke depan dan turun sampai bahu sedikit di bawah siku, lalu dorong ke atas.',
    safetyNotes: 'Turun hanya sedalam yang nyaman untuk bahu Anda.',
  },
  assisted_dip: {
    name: 'Dip Dibantu (Mesin)',
    instructions: 'Berlutut di bantalan bantuan dan lakukan dip. Semakin besar bantuan, semakin mudah.',
    safetyNotes: 'Naik dan turun dari bantalan dengan hati-hati.',
  },

  // ---------- Punggung ----------
  deadlift: {
    name: 'Deadlift',
    instructions: 'Barbel di atas tengah telapak kaki. Tekuk di pinggul untuk menggenggam, kencangkan perut, lalu dorong lantai menjauh sambil menjaga barbel dekat tubuh. Berdiri tegak, lalu turunkan dengan terkontrol.',
    safetyNotes: 'Jaga tulang belakang netral dan barbel dekat tubuh. Pelajari gerakannya dengan beban ringan dulu.',
  },
  barbell_row: {
    name: 'Barbell Row',
    instructions: 'Condongkan badan ke depan dengan punggung lurus. Tarik barbel ke arah rusuk bawah sambil merapatkan tulang belikat, lalu turunkan dengan terkontrol.',
    safetyNotes: 'Jaga sudut badan tetap stabil; jangan menyentak beban ke atas.',
  },
  db_row: {
    name: 'Row Dumbel Satu Tangan',
    instructions: 'Topang tubuh di bangku. Tarik dumbel ke arah pinggul, lalu turunkan sampai lengan lurus.',
    safetyNotes: 'Jaga punggung lurus dan jangan memutar badan.',
  },
  lat_pulldown: {
    name: 'Lat Pulldown',
    instructions: 'Genggam bar sedikit lebih lebar dari bahu. Tarik ke dada atas dengan mendorong siku ke bawah, lalu kembali perlahan.',
    safetyNotes: 'Jangan condong terlalu jauh ke belakang atau menarik ke belakang leher.',
  },
  pull_up: {
    name: 'Pull-Up',
    instructions: 'Bergantung dengan genggaman overhand. Tarik sampai dagu melewati bar, lalu turun ke posisi menggantung penuh dengan terkontrol.',
    safetyNotes: 'Gunakan variasi dibantu atau karet jika belum bisa repetisi penuh.',
  },
  assisted_pull_up: {
    name: 'Pull-Up Dibantu (Mesin)',
    instructions: 'Berlutut atau berdiri di platform bantuan dan lakukan pull-up. Semakin besar bantuan, semakin mudah.',
    safetyNotes: 'Naik dan turun dari platform dengan hati-hati.',
  },
  seated_cable_row: {
    name: 'Seated Cable Row',
    instructions: 'Duduk tegak, tarik pegangan ke perut sambil merapatkan tulang belikat, lalu luruskan lengan sepenuhnya.',
    safetyNotes: 'Jaga badan sebagian besar diam; jangan mengayun.',
  },
  chest_supported_row: {
    name: 'Row dengan Sandaran Dada',
    instructions: 'Dada menempel di bantalan, tarik pegangan ke belakang sampai siku melewati badan, lalu kembali perlahan.',
    safetyNotes: 'Jaga dada tetap menempel di bantalan.',
  },
  inverted_row: {
    name: 'Inverted Row',
    instructions: 'Bergantung di bawah bar atau ring dengan tubuh lurus. Tarik dada ke bar, lalu turunkan dengan terkontrol.',
    safetyNotes: 'Tekuk lutut agar lebih mudah.',
  },

  // ---------- Bahu ----------
  overhead_press: {
    name: 'Overhead Press',
    instructions: 'Berdiri, barbel di depan bahu. Kencangkan perut dan dorong ke atas kepala, gerakkan kepala sedikit ke belakang agar barbel lewat, lalu turunkan.',
    safetyNotes: 'Hindari punggung bawah melengkung berlebihan; kencangkan bokong.',
  },
  db_shoulder_press: {
    name: 'Shoulder Press Dumbel',
    instructions: 'Duduk atau berdiri, dorong dumbel dari setinggi bahu ke atas kepala, lalu turunkan dengan terkontrol.',
    safetyNotes: 'Gunakan bangku bersandaran jika punggung Anda cenderung melengkung.',
  },
  lateral_raise: {
    name: 'Lateral Raise Dumbel',
    instructions: 'Dengan siku sedikit ditekuk, angkat dumbel ke samping sampai sekitar setinggi bahu, lalu turunkan perlahan.',
    safetyNotes: 'Gunakan beban ringan; jangan mengayun.',
  },
  cable_lateral_raise: {
    name: 'Cable Lateral Raise',
    instructions: 'Berdiri menyamping dari katrol bawah, angkat pegangan ke samping sampai setinggi bahu, lalu turunkan perlahan.',
    safetyNotes: 'Jaga gerakan tetap halus dan terkontrol.',
  },
  face_pull: {
    name: 'Face Pull',
    instructions: 'Dengan tali setinggi wajah, tarik ke arah wajah sambil membuka tali dan memutar tangan ke belakang.',
    safetyNotes: 'Gunakan beban sedang dan jaga bahu tetap turun.',
  },
  rear_delt_fly: {
    name: 'Reverse Pec Deck',
    instructions: 'Menghadap bantalan, gerakkan pegangan ke belakang dalam lengkungan lebar dengan siku memimpin, lalu kembali perlahan.',
    safetyNotes: 'Jaga dada tetap di bantalan.',
  },

  // ---------- Lengan ----------
  barbell_curl: {
    name: 'Barbell Curl',
    instructions: 'Siku di samping badan, angkat barbel ke arah bahu, lalu turunkan sepenuhnya.',
    safetyNotes: 'Jangan mengayun badan untuk mengangkat beban.',
  },
  db_curl: {
    name: 'Dumbbell Curl',
    instructions: 'Angkat dumbel sambil memutar telapak tangan ke atas, lalu turunkan dengan terkontrol sampai lengan lurus.',
    safetyNotes: 'Jaga siku dekat dengan badan.',
  },
  hammer_curl: {
    name: 'Hammer Curl',
    instructions: 'Dengan telapak tangan saling berhadapan, angkat dumbel lalu turunkan perlahan.',
    safetyNotes: 'Jangan mengayun.',
  },
  cable_curl: {
    name: 'Cable Curl',
    instructions: 'Menghadap katrol bawah, angkat bar atau pegangan, lalu turunkan perlahan.',
    safetyNotes: 'Jaga siku tetap diam.',
  },
  triceps_pushdown: {
    name: 'Triceps Pushdown',
    instructions: 'Siku di samping badan, dorong bar atau tali ke bawah sampai lengan lurus, lalu kembali perlahan.',
    safetyNotes: 'Kunci posisi siku; jangan membungkuk di atas beban.',
  },
  overhead_triceps_ext: {
    name: 'Overhead Triceps Extension Kabel',
    instructions: 'Membelakangi katrol, luruskan lengan di atas kepala dari posisi siku ditekuk, lalu kembali perlahan.',
    safetyNotes: 'Gunakan posisi kaki depan-belakang untuk keseimbangan.',
  },
  skull_crusher: {
    name: 'Skull Crusher Barbel EZ',
    instructions: 'Berbaring di bangku, turunkan barbel ke arah dahi atau belakang kepala dengan menekuk siku, lalu luruskan.',
    safetyNotes: 'Gunakan beban sedang dan kontrol fase menurunkan.',
  },
  close_grip_bench: {
    name: 'Close-Grip Bench Press',
    instructions: 'Bench press dengan tangan sekitar selebar bahu, siku lebih dekat ke badan.',
    safetyNotes: 'Gunakan spotter atau pengaman rak saat mendekati batas.',
  },

  // ---------- Kaki ----------
  back_squat: {
    name: 'Back Squat Barbel',
    instructions: 'Barbel di punggung atas, kaki sekitar selebar bahu. Kencangkan perut, turun di antara pinggul hingga kedalaman yang nyaman, lalu berdiri.',
    safetyNotes: 'Lakukan squat di dalam rak dengan pengaman sedikit di bawah posisi terbawah Anda.',
  },
  front_squat: {
    name: 'Front Squat',
    instructions: 'Barbel bertumpu di depan bahu, siku tinggi. Turun sambil menjaga badan tegak, lalu berdiri.',
    safetyNotes: 'Gunakan pengaman. Jatuhkan barbel ke depan jika posisi hilang.',
  },
  goblet_squat: {
    name: 'Goblet Squat',
    instructions: 'Pegang dumbel di depan dada. Turun di antara lutut dengan badan tegak, lalu berdiri.',
    safetyNotes: 'Jaga tumit tetap menapak.',
  },
  leg_press: {
    name: 'Leg Press',
    instructions: 'Kaki selebar bahu di platform. Turunkan sampai lutut cukup tertekuk tanpa punggung bawah terangkat, lalu dorong.',
    safetyNotes: 'Jangan mengunci lutut keras di atas; jaga punggung bawah tetap di bantalan.',
  },
  hack_squat: {
    name: 'Hack Squat (Mesin)',
    instructions: 'Punggung menempel di bantalan, turun hingga kedalaman yang nyaman, lalu dorong kembali ke atas.',
    safetyNotes: 'Pasang pegangan pengaman sebelum keluar dari mesin.',
  },
  leg_extension: {
    name: 'Leg Extension',
    instructions: 'Luruskan lutut sampai kaki lurus, tahan sebentar, lalu turunkan perlahan.',
    safetyNotes: 'Sejajarkan lutut dengan poros mesin.',
  },
  bulgarian_split_squat: {
    name: 'Bulgarian Split Squat',
    instructions: 'Kaki belakang di bangku, turunkan lutut belakang ke arah lantai, lalu dorong naik lewat kaki depan.',
    safetyNotes: 'Mulai dengan berat badan untuk menemukan keseimbangan.',
  },
  walking_lunge: {
    name: 'Walking Lunge',
    instructions: 'Melangkah ke depan dan turunkan lutut belakang ke arah lantai, lalu melangkah lagi ke repetisi berikutnya.',
    safetyNotes: 'Pastikan jalur Anda bebas hambatan.',
  },
  bodyweight_squat: {
    name: 'Squat Berat Badan',
    instructions: 'Kaki selebar bahu, turun di antara pinggul lalu berdiri kembali.',
    safetyNotes: 'Berpegangan pada penopang jika keseimbangan jadi masalah.',
  },
  romanian_deadlift: {
    name: 'Romanian Deadlift',
    instructions: 'Lutut sedikit ditekuk, dorong pinggul ke belakang dan turunkan barbel menyusuri kaki sampai paha belakang terasa teregang, lalu berdiri.',
    safetyNotes: 'Jaga tulang belakang netral; turun hanya sejauh punggung tidak membungkuk.',
  },
  db_romanian_deadlift: {
    name: 'Romanian Deadlift Dumbel',
    instructions: 'Tekuk di pinggul dengan dumbel dekat kaki sampai terasa teregang, lalu kembali berdiri.',
    safetyNotes: 'Jaga punggung tetap netral.',
  },
  lying_leg_curl: {
    name: 'Lying Leg Curl',
    instructions: 'Tekuk bantalan ke arah bokong, lalu turunkan perlahan sampai kaki lurus.',
    safetyNotes: 'Jaga pinggul tetap menempel di bantalan.',
  },
  seated_leg_curl: {
    name: 'Seated Leg Curl',
    instructions: 'Tekuk bantalan ke bawah dan ke belakang, lalu kembali perlahan.',
    safetyNotes: 'Atur bantalan paha agar Anda tetap duduk dengan mantap.',
  },
  hip_thrust: {
    name: 'Hip Thrust Barbel',
    instructions: 'Punggung atas di bangku, barbel di atas pinggul. Dorong pinggul ke atas sampai tubuh lurus dari bahu ke lutut, lalu turunkan.',
    safetyNotes: 'Pakai bantalan di barbel. Jangan melengkungkan punggung berlebihan di posisi atas.',
  },
  glute_bridge: {
    name: 'Glute Bridge',
    instructions: 'Berbaring telentang, lutut ditekuk, dorong pinggul ke atas dan kencangkan bokong, lalu turunkan.',
    safetyNotes: 'Gerakan berasal dari pinggul, bukan punggung bawah.',
  },
  cable_kickback: {
    name: 'Glute Kickback Kabel',
    instructions: 'Dengan tali pergelangan kaki, tendang kaki ke belakang dan sedikit ke atas sambil menjaga badan diam.',
    safetyNotes: 'Berpegangan pada mesin untuk keseimbangan.',
  },
  hip_abduction: {
    name: 'Hip Abduction (Mesin)',
    instructions: 'Dorong bantalan ke luar dengan lutut, tahan sebentar, lalu kembali perlahan.',
    safetyNotes: 'Gunakan tempo yang terkontrol.',
  },
  standing_calf_raise: {
    name: 'Standing Calf Raise',
    instructions: 'Ujung telapak kaki di pijakan, turunkan tumit untuk meregang, lalu naik setinggi mungkin.',
    safetyNotes: 'Tahan di bawah, jangan memantul.',
  },
  seated_calf_raise: {
    name: 'Seated Calf Raise',
    instructions: 'Lutut di bawah bantalan, turunkan tumit lalu angkat setinggi mungkin.',
    safetyNotes: 'Kontrol regangan di posisi bawah.',
  },

  // ---------- Perut & inti ----------
  plank: {
    name: 'Plank',
    instructions: 'Lengan bawah di lantai, tubuh lurus dari kepala ke tumit. Tahan sambil bernapas teratur. Catat detik sebagai repetisi.',
    safetyNotes: 'Berhenti saat pinggul tidak bisa lagi dijaga sejajar.',
  },
  hanging_knee_raise: {
    name: 'Hanging Knee Raise',
    instructions: 'Bergantung di bar dan angkat lutut ke arah dada sambil menggulung panggul ke atas, lalu turunkan perlahan.',
    safetyNotes: 'Jangan mengayun.',
  },
  cable_crunch: {
    name: 'Cable Crunch',
    instructions: 'Berlutut, pegang tali di samping kepala dan tekuk rusuk ke arah pinggul, lalu kembali.',
    safetyNotes: 'Gerakkan tulang belakang, bukan pinggul.',
  },
  ab_wheel: {
    name: 'Ab Wheel Rollout',
    instructions: 'Dari posisi berlutut, gulirkan roda ke depan sambil menjaga perut kencang, lalu tarik kembali.',
    safetyNotes: 'Gulirkan hanya sejauh punggung bawah tidak melengkung turun.',
  },
  kb_swing: {
    name: 'Kettlebell Swing',
    instructions: 'Tekuk di pinggul dan ayunkan kettlebell ke belakang, lalu hentakkan pinggul ke depan untuk mengayunkannya setinggi dada.',
    safetyNotes: 'Ini gerakan engsel pinggul, bukan squat atau angkat lengan.',
  },

  // ---------- Kardio ----------
  running: {
    name: 'Lari',
    instructions: 'Di luar ruangan atau di treadmill. Berlari dengan badan tegak dan bahu rileks, mendarat lembut di bawah pinggul, dan jaga kecepatan yang bisa dipertahankan. Catat menit dan, jika tahu, jaraknya.',
    safetyNotes: 'Tambah waktu dan jarak secara bertahap. Lakukan pemanasan dengan beberapa menit jogging ringan atau jalan kaki.',
  },
  incline_walk: {
    name: 'Jalan Menanjak di Treadmill',
    instructions: 'Atur kemiringan dan kecepatan jalan cepat. Berdiri tegak dan ayunkan lengan secara alami tanpa berpegangan pada rel.',
    safetyNotes: 'Turunkan kemiringan atau kecepatan jika perlu berpegangan. Jepitkan kunci pengaman ke pakaian.',
  },
  cycling: {
    name: 'Sepeda Statis',
    instructions: 'Atur sadel agar lutut sedikit menekuk saat pedal di titik terbawah. Kayuh dengan mulus pada irama stabil dan sesuaikan resistansi dengan usaha.',
    safetyNotes: 'Sadel yang terlalu rendah membebani lutut. Jaga tubuh bagian atas tetap rileks.',
  },
  rowing_machine: {
    name: 'Mesin Dayung',
    instructions: 'Dorong dengan kaki dulu, lalu condongkan badan sedikit ke belakang dan tarik pegangan ke arah rusuk bawah. Kembali dengan urutan terbalik: lengan, badan, lalu kaki.',
    safetyNotes: 'Jaga punggung tetap lurus dan hindari membungkuk di awal tarikan. Sebagian besar tenaga berasal dari kaki.',
  },
  elliptical: {
    name: 'Elliptical Trainer',
    instructions: 'Berdiri tegak, dorong dan tarik pegangan sambil menggerakkan pedal dengan langkah yang mulus. Naikkan resistansi atau kemiringan agar lebih berat.',
    safetyNotes: 'Jaga seluruh telapak kaki tetap di pedal dan lutut tidak terkunci.',
  },
  stair_climber: {
    name: 'Stair Climber',
    instructions: 'Melangkah dengan tempo stabil, seluruh telapak kaki di setiap anak tangga. Tetap tegak dan gunakan rel hanya untuk keseimbangan.',
    safetyNotes: 'Mulai pelan-pelan; bersandar pada rel mengambil kerja dari kaki.',
  },
  jump_rope: {
    name: 'Lompat Tali',
    instructions: 'Putar tali dengan pergelangan tangan, siku dekat badan. Lakukan lompatan kecil dan cepat dengan bagian depan telapak kaki.',
    safetyNotes: 'Melompatlah di permukaan yang empuk dan tambah waktu secara perlahan untuk melindungi betis dan tulang kering.',
  },
  swimming: {
    name: 'Renang',
    instructions: 'Gaya apa saja dengan tempo stabil. Bernapas berirama dan jaga tubuh tetap memanjang dan dekat permukaan air.',
    safetyNotes: 'Berenanglah di tempat yang aman dan diawasi, dan istirahat di tepi kolam kapan pun perlu.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesId: ExerciseTextMap = { ...core, ...exercisesMoreA_id, ...exercisesMoreB_id };
