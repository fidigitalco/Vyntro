import type { ExerciseTextMap } from './types';
import { exercisesMoreA_tr } from './more/tr-a';
import { exercisesMoreB_tr } from './more/tr-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Göğüs ----------
  bench_press: {
    name: 'Barbell ile Bench Press',
    instructions: 'Gözleriniz barın altına gelecek şekilde sehpaya uzanın. Barı omuz genişliğinden biraz geniş tutun, kürek kemiklerinizi geriye çekin. Barı kontrollü şekilde göğsün ortasına indirin, ardından yukarı ve hafifçe geriye doğru itin.',
    safetyNotes: 'Tükenişe yakın çalışırken spotter (yardımcı) veya güvenlik kolları kullanın. Ayaklarınızı yere sabit basın ve barı göğsünüzden sektirmeyin.',
  },
  incline_db_press: {
    name: 'Dumbbell ile Incline Press',
    instructions: 'Sehpayı yaklaşık 30° açıya ayarlayın. Dumbbellları üst göğsün üzerine doğru itin, ardından dirsekleriniz hafifçe içeride olacak şekilde göğsün yanlarına indirin.',
    safetyNotes: 'Sırt üstü uzanmadan önce ve doğrulmadan önce dumbbellları göğsünüze getirin.',
  },
  db_bench_press: {
    name: 'Dumbbell ile Bench Press',
    instructions: 'Düz sehpaya uzanın, dumbbellar göğsünüzün üzerinde olsun. Göğsünüzde gerilme hissedene kadar kontrollü şekilde indirin, ardından tekrar yukarı itin.',
    safetyNotes: 'En alt pozisyonu kontrol edin; dirseklerin sehpanın çok altına düşmesine izin vermeyin.',
  },
  incline_bench_press: {
    name: 'Barbell ile Incline Bench Press',
    instructions: 'Eğimli sehpada barı üst göğse indirin ve tekrar omuzların üzerine doğru itin.',
    safetyNotes: 'Tükenişe yakın çalışırken güvenlik kolları veya spotter kullanın.',
  },
  machine_chest_press: {
    name: 'Chest Press (Makine)',
    instructions: 'Koltuğu, tutamaklar göğsün ortası hizasında olacak şekilde ayarlayın. Kollarınız neredeyse düzleşene kadar ileri itin, ardından yavaşça geri dönün.',
    safetyNotes: 'Hareket boyunca sırtınızı pede dayalı tutun.',
  },
  cable_fly: {
    name: 'Cable Fly',
    instructions: 'Dirsekleriniz hafif bükülü şekilde, tutamakları geniş bir yay çizerek göğsünüzün önünde birleştirin, ardından kontrollü şekilde tekrar açın.',
    safetyNotes: 'Dirsek açısını sabit tutun; hareketi bir pres hareketine dönüştürmeyin.',
  },
  push_up: {
    name: 'Şınav',
    instructions: 'Ellerinizi omuz genişliğinden biraz geniş koyun, vücudunuz düz bir çizgi oluştursun. Göğsünüzü yere doğru indirin ve tekrar yukarı itin.',
    safetyNotes: 'Kolaylaştırmak için ellerinizi yüksek bir yüzeye koyun. Kalçanızın aşağı sarkmasına izin vermeyin.',
  },
  dip: {
    name: 'Dips',
    instructions: 'Paralel barlarda vücudunuzu taşıyın, hafifçe öne eğilin ve omuzlarınız dirseklerinizin biraz altına inene kadar alçalın, ardından yukarı itin.',
    safetyNotes: 'Yalnızca omuzlarınız için rahat olan derinliğe kadar inin.',
  },
  assisted_dip: {
    name: 'Destekli Dips (Makine)',
    instructions: 'Destek pedine diz çökün ve dips hareketini yapın. Destek arttıkça hareket kolaylaşır.',
    safetyNotes: 'Pede dikkatli şekilde çıkın ve inin.',
  },

  // ---------- Sırt ----------
  deadlift: {
    name: 'Deadlift',
    instructions: 'Bar ayağınızın ortasının üzerinde olsun. Kalçadan menteşe hareketiyle eğilerek barı kavrayın, gövdenizi sıkın ve barı vücudunuza yakın tutarak yeri iterek kalkın. Tamamen dikleşin, ardından kontrollü şekilde indirin.',
    safetyNotes: 'Omurganızı nötr ve barı vücudunuza yakın tutun. Hareketi önce hafif ağırlıklarla öğrenin.',
  },
  barbell_row: {
    name: 'Barbell Row',
    instructions: 'Sırtınız düz şekilde kalçadan öne eğilin. Kürek kemiklerinizi sıkarak barı alt kaburgalarınıza doğru çekin, ardından kontrollü şekilde indirin.',
    safetyNotes: 'Gövde açınızı sabit tutun; ağırlığı silkeleyerek kaldırmayın.',
  },
  db_row: {
    name: 'Tek Kol Dumbbell Row',
    instructions: 'Bir sehpadan destek alın. Dumbbellı kalçanıza doğru çekin, ardından kolunuz düzleşene kadar indirin.',
    safetyNotes: 'Sırtınızı düz tutun ve gövdenizi döndürmeyin.',
  },
  lat_pulldown: {
    name: 'Lat Pulldown',
    instructions: 'Barı omuz genişliğinden biraz geniş tutun. Dirseklerinizi aşağı sürerek barı üst göğsünüze çekin, ardından yavaşça geri bırakın.',
    safetyNotes: 'Çok fazla geriye yaslanmayın ve barı ensenizin arkasına çekmeyin.',
  },
  pull_up: {
    name: 'Barfiks',
    instructions: 'Avuç içleriniz öne bakacak şekilde bara asılın. Çeneniz barın üzerine çıkana kadar çekin, ardından kontrollü şekilde tam asılı pozisyona inin.',
    safetyNotes: 'Henüz tam tekrar yapamıyorsanız destekli varyasyonu veya direnç bantlarını kullanın.',
  },
  assisted_pull_up: {
    name: 'Destekli Barfiks (Makine)',
    instructions: 'Destek platformuna diz çökün veya basın ve barfiks hareketini yapın. Destek arttıkça hareket kolaylaşır.',
    safetyNotes: 'Platforma dikkatli şekilde çıkın ve inin.',
  },
  seated_cable_row: {
    name: 'Oturarak Cable Row',
    instructions: 'Dik oturun, kürek kemiklerinizi sıkarak tutamağı karnınıza doğru çekin, ardından kollarınızın tamamen uzanmasına izin verin.',
    safetyNotes: 'Gövdenizi büyük ölçüde sabit tutun; öne arkaya sallanmayın.',
  },
  chest_supported_row: {
    name: 'Göğüs Destekli Row',
    instructions: 'Göğsünüz pede dayalı şekilde, dirsekleriniz gövdenizi geçene kadar tutamakları geriye çekin, ardından yavaşça geri dönün.',
    safetyNotes: 'Göğsünüzü pedle temas halinde tutun.',
  },
  inverted_row: {
    name: 'Ters Row',
    instructions: 'Vücudunuz düz şekilde bir barın veya halkaların altında asılı durun. Göğsünüzü bara doğru çekin, ardından kontrollü şekilde inin.',
    safetyNotes: 'Kolaylaştırmak için dizlerinizi bükün.',
  },

  // ---------- Omuz ----------
  overhead_press: {
    name: 'Overhead Press',
    instructions: 'Ayakta, bar omuzlarınızın önünde olsun. Gövdenizi sıkın ve barı baş üstüne itin; barın geçmesi için başınızı hafifçe geriye alın, ardından indirin.',
    safetyNotes: 'Belinizi aşırı çukurlaştırmayın; kalça kaslarınızı sıkın.',
  },
  db_shoulder_press: {
    name: 'Dumbbell ile Shoulder Press',
    instructions: 'Oturarak veya ayakta, dumbbellları omuz hizasından baş üstüne itin, ardından kontrollü şekilde indirin.',
    safetyNotes: 'Belinizi çukurlaştırma eğiliminiz varsa sırt destekli bir sehpa kullanın.',
  },
  lateral_raise: {
    name: 'Dumbbell ile Lateral Raise',
    instructions: 'Dirsekleriniz hafif bükülü şekilde, dumbbellları yanlara doğru yaklaşık omuz hizasına kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Hafif ağırlıklar kullanın; sallanmadan yapın.',
  },
  cable_lateral_raise: {
    name: 'Cable Lateral Raise',
    instructions: 'Alçak makaraya yan dönük durun, tutamağı yana doğru omuz hizasına kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Hareketi akıcı ve kontrollü tutun.',
  },
  face_pull: {
    name: 'Face Pull',
    instructions: 'Halat yüz hizasındayken, halatı iki yana açarak ve ellerinizi geriye döndürerek yüzünüze doğru çekin.',
    safetyNotes: 'Orta düzey ağırlıklar kullanın ve omuzlarınızı aşağıda tutun.',
  },
  rear_delt_fly: {
    name: 'Reverse Pec Deck',
    instructions: 'Yüzünüz pede dönük şekilde, hareketi dirseklerinizle yönlendirerek tutamakları geniş bir yay çizerek geriye götürün, ardından yavaşça geri dönün.',
    safetyNotes: 'Göğsünüzü pedde tutun.',
  },

  // ---------- Biseps ----------
  barbell_curl: {
    name: 'Barbell Curl',
    instructions: 'Dirsekleriniz yanlarınızdayken barı omuzlarınıza doğru bükerek kaldırın, ardından tamamen indirin.',
    safetyNotes: 'Ağırlığı kaldırmak için gövdenizi sallamayın.',
  },
  db_curl: {
    name: 'Dumbbell Curl',
    instructions: 'Avuç içlerinizi yukarı çevirirken dumbbellları bükerek kaldırın, ardından kollarınız tamamen uzanana kadar kontrollü şekilde indirin.',
    safetyNotes: 'Dirseklerinizi vücudunuza yakın tutun.',
  },
  hammer_curl: {
    name: 'Hammer Curl',
    instructions: 'Avuç içleriniz birbirine bakacak şekilde dumbbellları bükerek kaldırın ve yavaşça indirin.',
    safetyNotes: 'Sallanmadan yapın.',
  },
  cable_curl: {
    name: 'Cable Curl',
    instructions: 'Yüzünüz alçak makaraya dönük şekilde barı veya tutamağı bükerek kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Dirseklerinizi sabit tutun.',
  },

  // ---------- Triseps ----------
  triceps_pushdown: {
    name: 'Triceps Pushdown',
    instructions: 'Dirsekleriniz yanlarınızdayken barı veya halatı kollarınız düzleşene kadar aşağı itin, ardından yavaşça geri dönün.',
    safetyNotes: 'Dirseklerinizi sabit tutun; ağırlığın üzerine eğilmeyin.',
  },
  overhead_triceps_ext: {
    name: 'Kablo ile Baş Üstü Triceps Extension',
    instructions: 'Sırtınız makaraya dönük şekilde, dirsekleriniz bükülü pozisyondan kollarınızı baş üstüne doğru uzatın, ardından yavaşça geri dönün.',
    safetyNotes: 'Denge için bir ayağınız önde olacak şekilde çapraz duruş alın.',
  },
  skull_crusher: {
    name: 'EZ Bar ile Skull Crusher',
    instructions: 'Sehpaya uzanmış haldeyken dirseklerinizi bükerek barı alnınıza doğru veya başınızın arkasına indirin, ardından kollarınızı uzatın.',
    safetyNotes: 'Orta düzey ağırlıklar kullanın ve indirme aşamasını kontrol edin.',
  },
  close_grip_bench: {
    name: 'Dar Tutuş Bench Press',
    instructions: 'Elleriniz yaklaşık omuz genişliğinde, dirsekleriniz vücudunuza daha yakın olacak şekilde bench press yapın.',
    safetyNotes: 'Tükenişe yakın spotter veya güvenlik kolları kullanın.',
  },

  // ---------- Ön Bacak ----------
  back_squat: {
    name: 'Barbell ile Squat',
    instructions: 'Bar üst sırtınızda, ayaklarınız yaklaşık omuz genişliğinde olsun. Gövdenizi sıkın, kalçalarınızın arasına doğru rahat bir derinliğe kadar çömelin, ardından kalkın.',
    safetyNotes: 'Squatı, güvenlik barları en alt pozisyonunuzun hemen altına ayarlanmış bir rack içinde yapın.',
  },
  front_squat: {
    name: 'Front Squat',
    instructions: 'Bar omuzlarınızın ön kısmında, dirsekleriniz yukarıda olsun. Gövdenizi dik tutarak çömelin, ardından kalkın.',
    safetyNotes: 'Güvenlik barları kullanın. Pozisyonu kaybederseniz barı öne doğru bırakın.',
  },
  goblet_squat: {
    name: 'Goblet Squat',
    instructions: 'Bir dumbbellı göğsünüzde tutun. Gövdeniz dik şekilde dizlerinizin arasına doğru çömelin, ardından kalkın.',
    safetyNotes: 'Topuklarınızı yerde tutun.',
  },
  leg_press: {
    name: 'Leg Press',
    instructions: 'Ayaklarınızı platforma omuz genişliğinde yerleştirin. Beliniz pedden kalkmadan dizleriniz iyice bükülene kadar indirin, ardından itin.',
    safetyNotes: 'Üst noktada dizlerinizi sertçe kilitlemeyin; belinizi pedde tutun.',
  },
  hack_squat: {
    name: 'Hack Squat (Makine)',
    instructions: 'Sırtınız pede dayalı şekilde rahat bir derinliğe kadar çömelin, ardından güçlü şekilde yukarı itin.',
    safetyNotes: 'Makineden çıkmadan önce güvenlik kollarını devreye alın.',
  },
  leg_extension: {
    name: 'Leg Extension',
    instructions: 'Bacaklarınız düzleşene kadar dizlerinizi uzatın, kısa bir süre bekleyin, ardından yavaşça indirin.',
    safetyNotes: 'Dizinizi makinenin dönme noktasıyla aynı hizaya getirin.',
  },
  bulgarian_split_squat: {
    name: 'Bulgarian Split Squat',
    instructions: 'Arka ayağınız sehpanın üzerindeyken arka dizinizi yere doğru indirin, ardından ön ayağınızdan güç alarak yukarı kalkın.',
    safetyNotes: 'Dengenizi bulmak için önce vücut ağırlığıyla başlayın.',
  },
  walking_lunge: {
    name: 'Yürüyerek Lunge',
    instructions: 'Öne adım atın ve arka dizinizi yere doğru indirin, ardından bir sonraki tekrara adım atarak geçin.',
    safetyNotes: 'Önünüzdeki yolun boş olduğundan emin olun.',
  },
  bodyweight_squat: {
    name: 'Vücut Ağırlığıyla Squat',
    instructions: 'Ayaklarınız omuz genişliğinde, kalçalarınızın arasına doğru çömelin ve tekrar kalkın.',
    safetyNotes: 'Denge sorunu yaşıyorsanız bir desteğe tutunun.',
  },

  // ---------- Arka Bacak ----------
  romanian_deadlift: {
    name: 'Romen Deadlift',
    instructions: 'Dizleriniz hafif bükülü şekilde kalçanızı geriye itin ve arka bacak kaslarınızda gerilme hissedene kadar barı bacaklarınız boyunca indirin, ardından dikleşin.',
    safetyNotes: 'Omurganızı nötr tutun; yalnızca sırtınız yuvarlanmadan inebildiğiniz kadar aşağı inin.',
  },
  db_romanian_deadlift: {
    name: 'Dumbbell ile Romen Deadlift',
    instructions: 'Dumbbellları bacaklarınıza yakın tutarak gerilme hissedene kadar kalçadan eğilin, ardından ayakta duruş pozisyonuna dönün.',
    safetyNotes: 'Sırtınızı nötr tutun.',
  },
  lying_leg_curl: {
    name: 'Lying Leg Curl',
    instructions: 'Pedi kalçanıza doğru bükerek çekin, ardından bacaklarınız tamamen uzanana kadar yavaşça indirin.',
    safetyNotes: 'Kalçanızı pedin üzerinde aşağıda tutun.',
  },
  seated_leg_curl: {
    name: 'Seated Leg Curl',
    instructions: 'Pedi aşağı ve geriye doğru bükerek çekin, ardından yavaşça geri dönün.',
    safetyNotes: 'Uyluk pedini, koltukta sağlam şekilde oturacağınız biçimde ayarlayın.',
  },

  // ---------- Kalça ----------
  hip_thrust: {
    name: 'Barbell ile Hip Thrust',
    instructions: 'Üst sırtınız sehpada, bar kalçanızın üzerinde olsun. Vücudunuz omuzlardan dizlere kadar düz bir çizgi oluşturana kadar kalçanızı yukarı itin, ardından indirin.',
    safetyNotes: 'Bar üzerinde bir ped kullanın. Üst noktada belinizi aşırı çukurlaştırmayın.',
  },
  glute_bridge: {
    name: 'Glute Bridge',
    instructions: 'Sırt üstü uzanın, dizleriniz bükülü olsun; kalçanızı yukarı itin ve kalça kaslarınızı sıkın, ardından indirin.',
    safetyNotes: 'Hareketi belinizden değil, kalçanızdan yapın.',
  },
  cable_kickback: {
    name: 'Cable Glute Kickback',
    instructions: 'Ayak bileği bandı takılıyken gövdenizi sabit tutarak bacağınızı geriye ve hafifçe yukarı doğru itin.',
    safetyNotes: 'Denge için makineye tutunun.',
  },
  hip_abduction: {
    name: 'Hip Abduction (Makine)',
    instructions: 'Dizlerinizle pedleri dışarı doğru itin, kısa bir süre bekleyin, ardından yavaşça geri dönün.',
    safetyNotes: 'Kontrollü bir tempo kullanın.',
  },

  // ---------- Baldır ----------
  standing_calf_raise: {
    name: 'Ayakta Calf Raise',
    instructions: 'Ayaklarınızın ön kısmı basamakta olsun; gerilme için topuklarınızı indirin, ardından olabildiğince yükseğe kalkın.',
    safetyNotes: 'Alt noktada sekmek yerine kısa bir süre bekleyin.',
  },
  seated_calf_raise: {
    name: 'Oturarak Calf Raise',
    instructions: 'Dizleriniz pedin altında olsun; topuklarınızı indirin, ardından olabildiğince yükseğe kaldırın.',
    safetyNotes: 'Alt noktadaki gerilmeyi kontrol edin.',
  },

  // ---------- Karın ----------
  plank: {
    name: 'Plank',
    instructions: 'Önkollarınız yerde, vücudunuz baştan topuklara kadar düz olsun. Düzenli nefes alarak bu pozisyonda kalın. Saniyeleri tekrar olarak kaydedin.',
    safetyNotes: 'Kalçanızı düz tutamadığınız anda bırakın.',
  },
  hanging_knee_raise: {
    name: 'Asılı Diz Çekme',
    instructions: 'Bir bara asılın ve leğeninizi yukarı doğru kıvırarak dizlerinizi göğsünüze doğru kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Sallanmadan yapın.',
  },
  cable_crunch: {
    name: 'Cable Crunch',
    instructions: 'Diz çökmüş halde halatı başınızın yanında tutun ve kaburgalarınızı kalçanıza doğru bükün, ardından geri dönün.',
    safetyNotes: 'Hareketi kalçanızdan değil, omurganızdan yapın.',
  },
  ab_wheel: {
    name: 'Ab Wheel Rollout',
    instructions: 'Dizlerinizin üzerindeyken karın bölgenizi sıkı tutarak tekerleği öne doğru yuvarlayın, ardından geri çekin.',
    safetyNotes: 'Yalnızca beliniz çökmeden gidebildiğiniz kadar öne uzanın.',
  },
  kb_swing: {
    name: 'Kettlebell Swing',
    instructions: 'Kalçadan menteşe hareketiyle eğilip kettlebellı bacaklarınızın arasından geriye savurun, ardından kalçanızı hızla öne iterek göğüs hizasına kadar sallayın.',
    safetyNotes: 'Bu bir kalça menteşe hareketidir; squat ya da kol kaldırma değildir.',
  },

  // ---------- Kardiyo ----------
  running: {
    name: 'Koşu',
    instructions: 'Dışarıda ya da koşu bandında. Dik durun, omuzlarınızı gevşek tutun, ayaklarınızı kalçanızın altına yumuşakça basın ve sürdürebileceğiniz bir tempoda koşun. Dakikaları ve biliyorsanız mesafeyi kaydedin.',
    safetyNotes: 'Süreyi ve mesafeyi kademeli olarak artırın. Birkaç dakika hafif tempolu koşu ya da yürüyüşle ısının.',
  },
  incline_walk: {
    name: 'Eğimli Koşu Bandı Yürüyüşü',
    instructions: 'Bir eğim ve tempolu bir yürüyüş hızı ayarlayın. Dik durun ve tutamaklara tutunmadan kollarınızı doğal şekilde sallayın.',
    safetyNotes: 'Tutunmanız gerekiyorsa eğimi ya da hızı düşürün. Güvenlik anahtarını kıyafetinize takın.',
  },
  cycling: {
    name: 'Kondisyon Bisikleti',
    instructions: 'Seleyi, pedal en alt noktadayken diziniz hafifçe bükülü kalacak şekilde ayarlayın. Sabit bir ritimde akıcı şekilde pedal çevirin ve direnci eforunuza göre ayarlayın.',
    safetyNotes: 'Çok alçak bir sele dizleri zorlar. Üst vücudunuzu gevşek tutun.',
  },
  rowing_machine: {
    name: 'Kürek Makinesi',
    instructions: 'Önce bacaklarla itin, sonra hafifçe geriye yaslanıp tutamağı alt kaburgalarınıza çekin. Ters sırayla dönün: kollar, gövde, sonra bacaklar.',
    safetyNotes: 'Sırtınızı düz tutun ve çekişin başında kamburlaşmayın. Gücün büyük kısmı bacaklardan gelir.',
  },
  elliptical: {
    name: 'Eliptik Bisiklet',
    instructions: 'Dik durun, pedalları akıcı bir adımla hareket ettirirken kolları itip çekin. Daha fazla zorlanmak için direnci ya da eğimi artırın.',
    safetyNotes: 'Ayağınızın tamamını pedallarda, dizlerinizi hafif bükülü tutun.',
  },
  stair_climber: {
    name: 'Merdiven Makinesi',
    instructions: 'Her basamağa ayağınızın tamamını basarak sabit bir tempoda adım atın. Dik durun ve tutamakları yalnızca denge için kullanın.',
    safetyNotes: 'Yavaş başlayın; tutamaklara yaslanmak yükü bacaklardan alır.',
  },
  jump_rope: {
    name: 'İp Atlama',
    instructions: 'İpi bileklerinizle çevirin, dirsekleriniz vücudunuza yakın olsun. Ayaklarınızın ön kısmında küçük, hızlı sıçramalar yapın.',
    safetyNotes: 'Baldırlarınızı ve kaval kemiklerinizi korumak için yumuşak bir zeminde atlayın ve süreyi yavaş yavaş artırın.',
  },
  swimming: {
    name: 'Yüzme',
    instructions: 'Herhangi bir stilde sabit bir tempoda. Ritmik nefes alın, vücudunuzu uzun ve yüzeye yakın tutun.',
    safetyNotes: 'Güvenli ve gözetimli bir yerde yüzün, ihtiyaç duyduğunuzda havuz kenarında dinlenin.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesTr: ExerciseTextMap = { ...core, ...exercisesMoreA_tr, ...exercisesMoreB_tr };
