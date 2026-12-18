import type { ExerciseTextMap } from '../types';

/** Turkish texts for the extended library, part A (see src/data/exercisesMore.ts). */
export const exercisesMoreA_tr: ExerciseTextMap = {
  // ---------- Göğüs ----------
  decline_bench_press: {
    name: 'Barbell ile Decline Bench Press',
    instructions: 'Bacaklarınızı sabitleyerek decline sehpaya uzanın. Barı kontrollü şekilde alt göğsünüze indirin, ardından tekrar göğsünüzün üzerine doğru itin.',
    safetyNotes: 'Spotter veya güvenlik kolları kullanın. Başınız dönmesin diye setten sonra yavaşça doğrulun.',
  },
  decline_db_press: {
    name: 'Dumbbell ile Decline Press',
    instructions: 'Bacaklarınızı sabitleyerek ve her elinizde bir dumbbell ile decline sehpaya uzanın. Ağırlıkları alt göğsün yanlarına indirin, ardından yukarı itin.',
    safetyNotes: 'Doğrulmadan önce dumbbellları göğsünüze getirin. Bileklerinizi düz tutun.',
  },
  db_fly: {
    name: 'Dumbbell Fly',
    instructions: 'Dumbbelllar göğsünüzün üzerinde ve dirsekleriniz hafif bükülü olacak şekilde düz sehpaya uzanın. Göğsünüzde gerilme hissedene kadar kollarınızı geniş açın, ardından tekrar birleştirin.',
    safetyNotes: 'Hafif ağırlık kullanın ve kollarınızı sehpa seviyesinin altına indirmeyin. Dirsekleri hafif bükülü tutun.',
  },
  incline_db_fly: {
    name: 'Dumbbell ile Incline Fly',
    instructions: 'Dumbbelllar göğsünüzün üzerinde olacak şekilde hafif eğimli sehpaya uzanın. Dirsekleri hafif bükülü tutarak kollarınızı geniş bir yay çizerek açın, ardından sıkıştırarak tekrar yukarı getirin.',
    safetyNotes: 'Rahat bir gerilme noktasında durun. Çok derine inmek omzun ön kısmını zorlayabilir.',
  },
  high_low_cable_fly: {
    name: 'Yukarıdan Aşağı Cable Fly',
    instructions: 'İki makarayı da yukarıya ayarlayın ve bir ayağınız önde olacak şekilde ortada durun. Dirsekler hafif bükülüyken tutamakları aşağı ve kalçanızın önünde birbirine doğru çekin, ardından yavaşça geri dönün.',
    safetyNotes: 'Göğsünüzü dik tutun ve kabloların kollarınızı fazla geriye çekmesine izin vermeyin.',
  },
  low_high_cable_fly: {
    name: 'Aşağıdan Yukarı Cable Fly',
    instructions: 'İki makarayı da aşağıya ayarlayın ve ortada durun. Dirsekler hafif bükülüyken tutamakları yukarı ve birbirine doğru göğüs veya çene hizasına kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Hafif ağırlık kullanın ve kaldırırken belinizi kavislendirmeyin.',
  },
  pec_deck: {
    name: 'Pec Deck Fly',
    instructions: 'Sırtınız pede tamamen dayalı ve tutamaklar göğüs hizasında olacak şekilde oturun. Tutamakları önünüzde birleştirin, göğsünüzü sıkın, ardından yavaşça açın.',
    safetyNotes: 'Koltuğu, tutamaklar göğüs hizasında başlayacak şekilde ayarlayın. Ağırlığın kollarınızı fazla geriye çekmesine izin vermeyin.',
  },
  incline_machine_press: {
    name: 'Incline Chest Press (Makine)',
    instructions: 'Sırtınız pede dayalı ve tutamaklar üst göğüs hizasında olacak şekilde oturun. Kollarınız neredeyse düzleşene kadar tutamakları ileri ve yukarı itin, ardından yavaşça geri dönün.',
    safetyNotes: 'Kürek kemiklerinizi geride ve sırtınızı pedde tutun. Dirsekleri sertçe kilitlemeyin.',
  },
  smith_bench_press: {
    name: 'Bench Press (Smith Makinesi)',
    instructions: 'Sehpayı, bar göğsünüzün ortasına denk gelecek şekilde ayarlayın. Barı kancalardan çıkarın, kontrollü şekilde göğsünüze indirin, ardından tekrar yukarı itin.',
    safetyNotes: 'Başlamadan önce güvenlik durdurucularını ayarlayın. Barı kancalara kilitlemek için her zaman çevirin.',
  },
  wide_push_up: {
    name: 'Geniş Şınav',
    instructions: 'Elleriniz omuz genişliğinden geniş olacak şekilde şınav pozisyonunda başlayın. Vücudunuzu düz bir çizgide tutarak göğsünüzü yere doğru indirin, ardından tekrar yukarı itin.',
    safetyNotes: 'Kalçanızın sarkmasına izin vermeyin. Ellerinizi omuzlarınızı ağrıtacak kadar geniş açmayın.',
  },
  incline_push_up: {
    name: 'Incline Şınav',
    instructions: 'Ellerinizi bir sehpa, kutu veya masaya koyun ve ayaklarınızı geriye alın. Vücudunuzu düz tutarak göğsünüzü kenara doğru indirin, ardından tekrar itin.',
    safetyNotes: 'Yüzeyin sabit olduğundan ve kaymayacağından emin olun. Karın bölgenizi sıkı tutun.',
  },
  decline_push_up: {
    name: 'Decline Şınav',
    instructions: 'Ayaklarınızı bir sehpa veya kutuya, ellerinizi ise omuzlarınızın altında yere koyun. Vücudunuzu düz tutarak göğsünüzü yere doğru indirin, ardından itin.',
    safetyNotes: 'Belinizin sarkmasına izin vermeyin. Bu hareket sizin için yeniyse alçak bir kutuyla başlayın.',
  },
  knee_push_up: {
    name: 'Diz Üstü Şınav',
    instructions: 'Eller ve dizler üzerinde başlayın, elleriniz omuzlarınızdan biraz geniş olsun. Baştan dizlere düz bir çizgi koruyarak göğsünüzü indirin, ardından tekrar itin.',
    safetyNotes: 'Dizlerinizin altına mat veya havlu koyun. Kalçanızın bükülmesine izin vermeyin.',
  },
  wall_push_up: {
    name: 'Duvar Şınavı',
    instructions: 'Duvardan bir kol boyu uzakta durun ve ellerinizi omuz hizasında duvara koyun. Dirseklerinizi bükerek göğsünüzü duvara yaklaştırın, ardından geri itin.',
    safetyNotes: 'Kaymayan ayakkabı giyin. Kolaylaştırmak için duvara biraz daha yakın durun.',
  },
  archer_push_up: {
    name: 'Okçu Şınavı',
    instructions: 'Ellerinizi çok geniş koyun. Diğer kolunuz neredeyse düz kalırken vücudunuzu bir elinize doğru indirin, ardından tekrar itin. Her tekrarda veya her sette taraf değiştirin.',
    safetyNotes: 'Önce normal şınavda ustalaşın. Kalçanızın dönmesine veya sarkmasına izin vermeyin.',
  },
  diamond_push_up: {
    name: 'Elmas Şınav',
    instructions: 'Ellerinizi göğsünüzün altında birbirine yakın koyun; başparmaklar ve işaret parmakları bir elmas şekli oluştursun. İnerken ve iterken dirseklerinizi vücudunuza yakın tutun.',
    safetyNotes: 'Bilekleriniz veya dirsekleriniz ağrırsa ellerinizi biraz aralayın.',
  },

  // ---------- Sırt: kanatlar ----------
  chin_up: {
    name: 'Chin-Up',
    instructions: 'Avuç içleriniz size bakacak şekilde, yaklaşık omuz genişliğinde bara asılın. Çeneniz barın üzerine çıkana kadar çekin, ardından kontrollü şekilde tamamen inin.',
    safetyNotes: 'Sallanmayın veya bacaklarınızla tekme atmayın. Dirseklerinizi korumak için yavaş inin.',
  },
  wide_pull_up: {
    name: 'Geniş Tutuş Barfiks',
    instructions: 'Avuç içleriniz öne bakacak ve elleriniz omuzlarınızdan geniş olacak şekilde bara asılın. Göğsünüzü bara doğru çekin, ardından yavaşça tam asılı pozisyona inin.',
    safetyNotes: 'Omuzlarınıza iyi gelen bir tutuş genişliği seçin. Sallanmaktan kaçının.',
  },
  close_grip_pulldown: {
    name: 'Dar Tutuş Lat Pulldown',
    instructions: 'Uyluklarınız pedin altında olacak şekilde makineye oturun ve barı veya V-tutamağı dar tutun. Üst göğsünüze çekin, ardından yavaşça yükselmesine izin verin.',
    safetyNotes: 'Yalnızca biraz geriye yaslanın. Barı silkelemek için vücut ağırlığınızı kullanmayın.',
  },
  neutral_grip_pulldown: {
    name: 'Nötr Tutuş Lat Pulldown',
    instructions: 'Makineye oturun ve tutamağı avuç içleriniz birbirine bakacak şekilde tutun. Dirseklerinizi aşağı sürerek tutamağı üst göğsünüze çekin, ardından yavaşça geri bırakın.',
    safetyNotes: 'Göğsünüzü dik, omuzlarınızı aşağıda tutun. Yukarı çıkarken ağırlığı kontrol edin.',
  },
  single_arm_pulldown: {
    name: 'Tek Kol Lat Pulldown',
    instructions: 'Yüksek makaradaki tek tutamağı kavrayın. Eliniz omzunuza yaklaşana kadar dirseğinizi yanınıza doğru aşağı çekin, ardından kolun yavaşça yükselmesine izin verin. İki tarafı da yapın.',
    safetyNotes: 'Ağırlığı hareket ettirmek için gövdenizi döndürmeyin. Kontrol edebileceğiniz bir yük kullanın.',
  },
  straight_arm_pulldown: {
    name: 'Straight-Arm Pulldown',
    instructions: 'Yüzünüz yüksek makaraya dönük durun ve barı veya halatı düz kollarla tutun. Hafifçe öne eğilin ve tutamağı uyluklarınıza kadar aşağı çekin, ardından yavaşça yükselmesine izin verin.',
    safetyNotes: 'Dirseklerinizde hafif bir bükülme bırakın. Sırtınızı yuvarlamayın.',
  },
  db_pullover: {
    name: 'Dumbbell Pullover',
    instructions: 'Sehpaya enine veya boyuna uzanın ve bir dumbbellı iki elinizle göğsünüzün üzerinde tutun. Bir yay çizerek başınızın arkasına indirin, ardından tekrar göğsünüzün üzerine çekin.',
    safetyNotes: 'Hafif ağırlık kullanın ve rahat bir gerilme noktasında durun. Dumbbellı sıkıca tutun.',
  },
  machine_pullover: {
    name: 'Pullover (Makine)',
    instructions: 'Makineye oturun ve koltuğu, omuzlarınız dönme ekseniyle hizalanacak şekilde ayarlayın. Barı aşağı ve bir yay çizerek karnınıza doğru itin, ardından yavaşça geri dönün.',
    safetyNotes: 'Hafif bir ağırlıkla başlayın. Hareketin üst noktasında ağrı hissederseniz durun.',
  },

  // ---------- Sırt: row hareketleri ----------
  pendlay_row: {
    name: 'Pendlay Row',
    instructions: 'Sırtınız düz ve yere neredeyse paralel olacak şekilde öne eğilin. Barı yerden alt göğsünüze çekin, ardından her tekrarda tekrar yere bırakın.',
    safetyNotes: 'Sırtınızı düz tutun. Ağırlığı hareket ettirmek için gövdenizi kaldırmayın.',
  },
  t_bar_row: {
    name: 'T-Bar Row',
    instructions: 'Barın üzerinde durun, kalçadan menteşe yaparak ve sırtınızı düz tutarak tutamağı kavrayın. Ağırlığı göğsünüze doğru çekin, sırtınızı sıkın, ardından yavaşça indirin.',
    safetyNotes: 'Sırtınızı düz, dizlerinizi hafif bükülü tutun. Ağırlığı silkeleyerek kaldırmayın.',
  },
  machine_row: {
    name: 'Row (Makine)',
    instructions: 'Göğsünüz pede dayalı şekilde oturun ve tutamakları kavrayın. Kürek kemiklerinizi birbirine sıkarken tutamakları geriye çekin, ardından yavaşça geri dönün.',
    safetyNotes: 'Göğsünüzü pedden ayırmayın. Ağırlığı hareket ettirmek için geriye yaslanmayın.',
  },
  meadows_row: {
    name: 'Meadows Row',
    instructions: 'Landmine barına yan durun ve barın ucunu tek elinizle tutun. Dizinize destek alarak barı kalçanıza doğru yukarı çekin, ardından indirin. İki tarafı da yapın.',
    safetyNotes: 'Sırtınızı düz tutun. Tutuşunuz sırtınızdan önce yoruluyorsa kayış (strap) kullanın.',
  },
  trx_row: {
    name: 'TRX Row (Süspansiyon Askısı)',
    instructions: 'Tutamakları kavrayın ve kollarınız ile vücudunuz düz şekilde geriye yaslanın. Göğsünüzü ellerinize doğru çekin, ardından yavaşça inin. Zorlaştırmak için ayaklarınızı öne doğru getirin.',
    safetyNotes: 'Başlamadan önce bağlantı noktasını kontrol edin. Kalçanızın düşmesine izin vermeyin.',
  },
  band_row: {
    name: 'Direnç Bandı ile Row',
    instructions: 'Bandı göğüs hizasında sabitleyin veya otururken ayaklarınıza dolayın. Uçları karnınıza doğru çekin, kürek kemiklerinizi sıkın, ardından yavaşça geri dönün.',
    safetyNotes: 'Bantta çatlak olup olmadığını kontrol edin ve bağlantının sağlam olduğundan emin olun.',
  },

  // ---------- Sırt: trapez ve üst sırt ----------
  db_shrug: {
    name: 'Shrug (Dumbbell)',
    instructions: 'Her elinizde bir dumbbell, kollarınız yanlarınızda olacak şekilde dik durun. Omuzlarınızı kulaklarınıza doğru düz yukarı kaldırın, kısa bir süre bekleyin, ardından yavaşça indirin.',
    safetyNotes: 'Omuzlarınızı döndürmeyin. Boynunuzu rahat, başınızı sabit tutun.',
  },
  barbell_shrug: {
    name: 'Shrug (Barbell)',
    instructions: 'Dik durun ve barı omuz genişliğinde tutuşla uyluklarınızın önünde tutun. Omuzlarınızı düz yukarı kaldırın, bekleyin, ardından yavaşça indirin.',
    safetyNotes: 'Kollarınızı düz, boynunuzu rahat tutun. Ağırlığı silkelemeyin.',
  },
  cable_shrug: {
    name: 'Shrug (Kablo)',
    instructions: 'Bir bar veya iki tutamakla alçak makaraya dönük durun. Omuzlarınızı kulaklarınıza doğru düz yukarı kaldırın, bekleyin, ardından yavaşça indirin.',
    safetyNotes: 'Ağırlık bloğuna yakın durun ve sırtınızı düz tutun.',
  },
  prone_y_raise: {
    name: 'Yüzüstü Y Kaldırma',
    instructions: 'Yere veya eğimli bir sehpaya yüzüstü uzanın. Başparmaklarınız yukarı bakacak şekilde kollarınızı Y şeklinde öne kaldırın, bekleyin, ardından yavaşça indirin.',
    safetyNotes: 'Ağırlıksız veya çok hafif ağırlıkla yapın. Yalnızca rahat hissettiğiniz yüksekliğe kadar kaldırın.',
  },
  prone_t_raise: {
    name: 'Yüzüstü T Kaldırma',
    instructions: 'Yere veya eğimli bir sehpaya yüzüstü uzanın. Kollarınızı T şeklinde yanlara kaldırın, kürek kemiklerinizi birbirine sıkın, ardından yavaşça indirin.',
    safetyNotes: 'Boynunuzu nötr tutun ve aşağı bakın. Çok hafif ağırlık kullanın veya ağırlıksız yapın.',
  },
  prone_w_raise: {
    name: 'Yüzüstü W Kaldırma',
    instructions: 'Dirsekleriniz bükülü ve yanlarınıza yakın olacak şekilde W şekli oluşturarak yüzüstü uzanın. Kollarınızı yerden kaldırın, kürek kemiklerinizi sıkın, ardından yavaşça indirin.',
    safetyNotes: 'Yavaş hareket edin ve omuzlarınızı yukarı çekmeyin. Alnınızı yere yakın tutun.',
  },
  reverse_snow_angel: {
    name: 'Ters Kar Meleği',
    instructions: 'Kollarınız yanlarınızda ve yerden hafifçe yukarıda olacak şekilde yüzüstü uzanın. Kollarınızı geniş bir yay çizerek başınızın üzerine götürün, ardından tekrar kalçanıza getirin.',
    safetyNotes: 'Kollarınızı alçakta tutun ve yavaş hareket edin. Omuzlarınızda sıkışma hissederseniz durun.',
  },
  farmers_carry: {
    name: 'Farmer Walk',
    instructions: 'Her elinize ağır bir dumbbell alın ve dik durun. Omuzlarınız geride ve karın bölgeniz sıkı şekilde kısa, dengeli adımlarla yürüyün. Taşıdığınız saniyeleri kaydedin.',
    safetyNotes: 'Ağırlıkları düz bir sırtla kaldırın ve bırakın. Önce yolu boşaltın.',
  },

  // ---------- Sırt: bel ----------
  rack_pull: {
    name: 'Rack Pull',
    instructions: 'Barı yaklaşık diz hizasında rack pimlerine veya bloklara yerleştirin. Kavrayın, karın bölgenizi sıkın ve kalçanızı öne iterek doğrulun, ardından tekrar pimlere indirin.',
    safetyNotes: 'Hareket boyunca sırtınızı düz tutun. Üst noktada geriye yaslanmayın.',
  },
  back_extension: {
    name: 'Back Extension (Hiperekstansiyon)',
    instructions: 'Pedi kalçanızın hemen altına ayarlayın ve ayaklarınızı sabitleyin. Kalçadan bükülerek üst gövdenizi indirin, ardından vücudunuz düz bir çizgi oluşturana kadar yükselin.',
    safetyNotes: 'Sallanarak kalkmayın ve düz çizginin ötesine kavis yapmayın. Yük eklemek için bir plaka tutun.',
  },
  good_morning: {
    name: 'Good Morning',
    instructions: 'Barı squat yapar gibi üst sırtınızda tutun. Dizler hafif bükülü ve sırtınız düzken kalçanızı geriye itin ve göğsünüzü indirin, ardından tekrar doğrulun.',
    safetyNotes: 'Çok hafif başlayın. Sırtınız yuvarlanmaya başlamadan önce eğilmeyi durdurun.',
  },
  superman: {
    name: 'Superman',
    instructions: 'Kollarınızı öne uzatarak yüzüstü uzanın. Kollarınızı, göğsünüzü ve bacaklarınızı yerden biraz kaldırın, bekleyin, ardından yavaşça indirin.',
    safetyNotes: 'Yalnızca biraz kaldırın ve boynunuzu uzun tutun. Belinizi zorla kavislendirmeyin.',
  },
  reverse_hyper: {
    name: 'Reverse Hyperextension',
    instructions: 'Kalçanız kenarda olacak şekilde reverse hyper sehpasına yüzüstü uzanın ve tutamakları kavrayın. Bacaklarınızı arkanızda kalça hizasına kaldırın, ardından kontrollü şekilde indirin.',
    safetyNotes: 'Ağırlığı sallamayın. Hafif başlayın ve inişi kontrol edin.',
  },

  // ---------- Omuz ----------
  arnold_press: {
    name: 'Arnold Press',
    instructions: 'Dumbbelllar omuzlarınızın önünde, avuç içleriniz size bakacak şekilde oturun. Avuç içlerinizi öne çevirerek yukarı itin, inerken dönüşü tersine yapın.',
    safetyNotes: 'Sırtınızı sehpaya dayalı tutun ve dirsekleri sertçe kilitlemeyin.',
  },
  front_raise: {
    name: 'Dumbbell ile Front Raise',
    instructions: 'Her elinizde bir dumbbell, uyluklarınızın önünde olacak şekilde durun. Dirsekler hafif bükülüyken kollarınızı omuz hizasına kadar öne kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Ağırlığı kaldırmak için vücudunuzu sallamayın. Omuz hizasında durun.',
  },
  cable_front_raise: {
    name: 'Cable Front Raise',
    instructions: 'Sırtınız alçak makaraya dönük, tutamak bacaklarınızın arasında olacak şekilde durun veya bir bar tutun. Kolunuzu omuz hizasına kadar öne kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Karın bölgenizi sıkı tutun ve kol yükselirken geriye yaslanmayın.',
  },
  machine_shoulder_press: {
    name: 'Shoulder Press (Makine)',
    instructions: 'Sırtınız pede dayalı ve tutamaklar omuz hizasında olacak şekilde oturun. Kollarınız neredeyse düzleşene kadar tutamakları yukarı itin, ardından yavaşça indirin.',
    safetyNotes: 'Koltuğu, tutamaklar omuz hizasında başlayacak şekilde ayarlayın. Belinizi kavislendirmeyin.',
  },
  landmine_press: {
    name: 'Landmine Press',
    instructions: 'Ayakta veya diz çökmüş halde landmine barının ucunu omzunuzda tutun. Kolunuz düzleşene kadar yukarı ve ileri itin, ardından kontrollü şekilde indirin. İki tarafı da yapın.',
    safetyNotes: 'Karın bölgenizi sıkın ve geriye yaslanmayın. Barın ucunun sağlam sabitlendiğinden emin olun.',
  },
  leaning_cable_lateral: {
    name: 'Eğik Cable Lateral Raise',
    instructions: 'Bir elinizle sabit bir direği tutun ve ondan uzağa doğru eğilin. Diğer elinizle alçak makaranın tutamağını omuz hizasına kadar yana kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Direği sıkıca tutun. Hafif ağırlık kullanın ve omuzlarınızı yukarı çekmeyin.',
  },
  machine_lateral_raise: {
    name: 'Lateral Raise (Makine)',
    instructions: 'Kollarınız pedlere dayalı şekilde makineye oturun. Kollarınızı omuz hizasına kadar yanlara kaldırın, kısa bir süre bekleyin, ardından yavaşça indirin.',
    safetyNotes: 'Omuzlarınızı makinenin dönme ekseniyle hizalayın. Omuzlarınızı yukarı çekmeyin.',
  },
  upright_row: {
    name: 'Upright Row',
    instructions: 'Barı yaklaşık omuz genişliğinde tutuşla uyluklarınızın önünde tutun. Dirseklerinizle öncülük ederek barı vücudunuz boyunca alt göğüs hizasına kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Alt göğüsten daha yukarı çekmeyin. Omuzlarınızda sıkışma hissederseniz tutuşu genişletin.',
  },
  lu_raise: {
    name: 'Lu Raise',
    instructions: 'Başparmaklarınız yukarı ve kollarınız düz olacak şekilde hafif dumbbell veya plakalar tutun. Kollarınızı hafif bir V şeklinde öne ve yukarı, başınızın üzerine kadar kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Çok hafif ağırlık kullanın. Kollarınızı kaldırmak için belinizi kavislendirmeyin.',
  },
  bent_over_reverse_fly: {
    name: 'Eğilerek Reverse Fly',
    instructions: 'Sırtınız düz şekilde öne eğilin ve dumbbellları göğsünüzün altında tutun. Dirsekler hafif bükülüyken kollarınızı yanlara kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Sırtınızı düz, boynunuzu nötr tutun. Hafif ağırlıklar kullanın.',
  },
  cable_rear_delt_fly: {
    name: 'Cable Rear Delt Fly',
    instructions: 'İki kabloyu omuz hizasına ayarlayın ve çaprazlayın: sol kabloyu sağ elinizle, sağ kabloyu sol elinizle tutun. Kollarınızı yanlara ve geriye çekin, ardından yavaşça geri dönün.',
    safetyNotes: 'Dirseklerinizde hafif bir bükülme bırakın. Omuzlarınızı yukarı çekmeyin ve geriye yaslanmayın.',
  },
  rear_delt_row: {
    name: 'Rear Delt Row',
    instructions: 'Her elinizde bir dumbbell ile eğimli sehpaya yüzüstü uzanın. Dirsekleriniz geniş ve omuz hizasında olacak şekilde ağırlıkları yukarı çekin, ardından yavaşça indirin.',
    safetyNotes: 'Hafif ağırlık kullanın ve göğsünüzü sehpadan ayırmayın.',
  },
  pike_push_up: {
    name: 'Pike Şınav',
    instructions: 'Şınav pozisyonunda başlayın, ardından ayaklarınızı ellerinize doğru yürütün ve kalçanızı yukarı kaldırın. Dirseklerinizi bükerek başınızı yere doğru indirin, ardından tekrar itin.',
    safetyNotes: 'Yavaşça inin ve başınızın üzerine düşmeyin. Yumuşak bir zemin kullanın.',
  },

  // ---------- Omuz: rotator manşet ----------
  external_rotation: {
    name: 'Bant ile Dış Rotasyon',
    instructions: 'Bandı dirsek hizasında sabitleyin ve yan durun. Dirseğinizi 90 derece bükülü şekilde yanınızda tutun ve ön kolunuzu dışarı çevirin, ardından yavaşça geri dönün. İki tarafı da yapın.',
    safetyNotes: 'Hafif bir bant kullanın. Dirseğinizi yanınıza bastırılmış tutun.',
  },
  internal_rotation: {
    name: 'Bant ile İç Rotasyon',
    instructions: 'Bandı dirsek hizasında sabitleyin ve yan durun. Dirseğinizi 90 derece bükülü şekilde yanınızda tutun ve ön kolunuzu içe, karnınıza doğru çevirin, ardından yavaşça geri dönün.',
    safetyNotes: 'Hafif bir bant kullanın ve yavaş hareket edin. Dirseğinizin vücudunuzdan uzaklaşmasına izin vermeyin.',
  },
  cable_external_rotation: {
    name: 'Kablo ile Dış Rotasyon',
    instructions: 'Kabloyu dirsek hizasına ayarlayın ve yan durun. Dirseğinizi 90 derece bükülü şekilde yanınızda tutun ve ön kolunuzu dışarı çevirin, ardından yavaşça geri dönün. İki tarafı da yapın.',
    safetyNotes: 'En hafif ağırlığı kullanın. Dirseğin altına rulo yapılmış bir havlu koymak onu yerinde tutmaya yardımcı olur.',
  },
  side_lying_external_rotation: {
    name: 'Yan Yatarak Dış Rotasyon',
    instructions: 'Üstteki elinizde hafif bir dumbbell, dirseğiniz yanınızda 90 derece bükülü olacak şekilde yan yatın. Ön kolunuzu yukarı çevirin, ardından yavaşça indirin.',
    safetyNotes: 'Çok hafif ağırlık kullanın. Dirseğinizi yanınıza dayalı tutun.',
  },
  band_pull_apart: {
    name: 'Band Pull-Apart',
    instructions: 'Bandı düz kollarla omuz hizasında önünüzde tutun. Bant göğsünüze değene kadar ellerinizi yanlara açın, ardından yavaşça geri dönün.',
    safetyNotes: 'Omuzlarınızı aşağıda tutun ve belinizi kavislendirmeyin. Bantta hasar olup olmadığını kontrol edin.',
  },
  cuban_rotation: {
    name: 'Cuban Rotation',
    instructions: 'Üst kollarınız yanlara açık, dirsekleriniz 90 derece bükülü ve elleriniz aşağı bakacak şekilde hafif dumbbellar tutun. Elleriniz yukarı bakana kadar ön kollarınızı çevirin, ardından yavaşça indirin.',
    safetyNotes: 'Çok hafif ağırlıklar kullanın. Yavaş hareket edin ve ağrı hissederseniz durun.',
  },

  // ---------- Biseps ----------
  ez_bar_curl: {
    name: 'EZ Bar Curl',
    instructions: 'Dik durun ve EZ barı açılı tutuş yerlerinden kavrayın. Dirseklerinizi yanlarınızda tutarak barı göğsünüze doğru kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Vücudunuzu sallamayın. Dirseklerinizi yanlarınızda sabit tutun.',
  },
  alternating_db_curl: {
    name: 'Alternatif Dumbbell Curl',
    instructions: 'Her elinizde bir dumbbell, avuç içleriniz öne bakacak şekilde durun. Diğeri aşağıda kalırken bir dumbbellı kaldırın, yavaşça indirin, ardından kol değiştirin.',
    safetyNotes: 'Üst kollarınızı sabit tutun. Ağırlığı kaldırmak için geriye yaslanmayın.',
  },
  cross_body_hammer_curl: {
    name: 'Cross-Body Hammer Curl',
    instructions: 'Dumbbelllar yanlarınızda, avuç içleriniz içe bakacak şekilde durun. Bir dumbbellı vücudunuzun önünden karşı omzunuza doğru kaldırın, ardından yavaşça indirin. Kol değiştirin.',
    safetyNotes: 'Ağırlığı sallamaktan kaçının. Bileğinizi düz, üst kolunuzu sabit tutun.',
  },
  incline_db_curl: {
    name: 'Dumbbell ile Incline Curl',
    instructions: 'Kollarınız düz aşağı sarkacak şekilde eğimli sehpaya yaslanarak oturun. Üst kollarınızı oynatmadan dumbbellları kaldırın, ardından yavaşça tamamen indirin.',
    safetyNotes: 'Normalden daha hafif ağırlıklar kullanın. Alt noktadaki gerilme yoğundur.',
  },
  preacher_curl: {
    name: 'Preacher Curl',
    instructions: 'Üst kollarınızın arkası pede dayalı şekilde preacher sehpasına oturun. Barı kaldırın, ardından kollarınız neredeyse düzleşene kadar yavaşça indirin.',
    safetyNotes: 'Alt noktada ağırlığı bırakmayın. Dirseklerinizde hafif bir bükülme bırakın.',
  },
  concentration_curl: {
    name: 'Concentration Curl',
    instructions: 'Sehpaya oturun ve üst kolunuzun arkasını iç uyluğunuza dayayın. Dumbbellı omzunuza doğru kaldırın, ardından yavaşça indirin. İki kolu da yapın.',
    safetyNotes: 'Üst kolunuzu sabit tutun ve vücudunuzu sallamayın.',
  },
  bayesian_curl: {
    name: 'Bayesian Cable Curl',
    instructions: 'Sırtınız alçak makaraya dönük, tutamak bir elinizde ve kolunuz vücudunuzun biraz arkasında olacak şekilde durun. Tutamağı yukarı kaldırın, ardından yavaşça indirin. İki kolu da yapın.',
    safetyNotes: 'Dirseğinizi sabit tutun. Gerilmiş pozisyonda kontrol edebileceğiniz bir yük kullanın.',
  },
  spider_curl: {
    name: 'Spider Curl',
    instructions: 'Kollarınız düz aşağı sarkacak şekilde eğimli sehpaya yüzüstü uzanın. Dumbbellları kaldırın, üstte sıkın, ardından yavaşça indirin.',
    safetyNotes: 'Göğsünüzü sehpada, üst kollarınızı sabit tutun.',
  },
  machine_curl: {
    name: 'Biceps Curl (Makine)',
    instructions: 'Üst kollarınız pedde ve dirsekleriniz dönme ekseninde olacak şekilde makineye oturun. Tutamakları kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Koltuğu, dirsekleriniz dönme ekseniyle hizalanacak şekilde ayarlayın. Ağırlığın düşmesine izin vermeyin.',
  },
  zottman_curl: {
    name: 'Zottman Curl',
    instructions: 'Avuç içleriniz yukarı bakacak şekilde dumbbellları kaldırın. Üstte avuç içlerinizi aşağı çevirin, ardından ağırlıkları avuç içleri aşağıda olacak şekilde yavaşça indirin.',
    safetyNotes: 'İniş daha zor olduğu için daha hafif ağırlık kullanın. Dirseklerinizi sabit tutun.',
  },
  band_curl: {
    name: 'Direnç Bandı ile Curl',
    instructions: 'Bandın ortasına basın ve uçlarını avuç içleriniz öne bakacak şekilde tutun. Dirseklerinizi yanlarınızda tutarak ellerinizi yukarı kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Bandı ayaklarınızın altında sağlam tutun. Bantta çatlak olup olmadığını kontrol edin.',
  },

  // ---------- Triseps ----------
  rope_pushdown: {
    name: 'Rope Pushdown',
    instructions: 'Dirsekleriniz yanlarınızda olacak şekilde yüksek makaradaki halatı tutun. Halatı aşağı itin ve altta uçlarını açın, ardından yavaşça yükselmesine izin verin.',
    safetyNotes: 'Dirseklerinizi sabit tutun ve halatın üzerine eğilmeyin.',
  },
  straight_bar_pushdown: {
    name: 'Düz Bar Pushdown',
    instructions: 'Avuç içleriniz aşağı ve dirsekleriniz yanlarınızda olacak şekilde yüksek makaradaki düz barı tutun. Kollarınız düzleşene kadar barı aşağı itin, ardından yavaşça yükselmesine izin verin.',
    safetyNotes: 'İtmek için vücut ağırlığınızı kullanmayın. Bileklerinizi düz tutun.',
  },
  reverse_grip_pushdown: {
    name: 'Ters Tutuş Pushdown',
    instructions: 'Avuç içleriniz yukarı ve dirsekleriniz yanlarınızda olacak şekilde yüksek makaradaki barı tutun. Kollarınız düzleşene kadar barı aşağı itin, ardından yavaşça yükselmesine izin verin.',
    safetyNotes: 'Normal pushdowndan daha hafif ağırlık kullanın. Bileklerinizi sağlam tutun.',
  },
  single_arm_cable_ext: {
    name: 'Tek Kol Kablo Triceps Extension',
    instructions: 'Dirseğiniz yanınızda olacak şekilde yüksek makaradaki tek tutamağı bir elinizle tutun. Kolunuzu aşağı doğru düzleştirin, ardından yavaşça tekrar bükülmesine izin verin. İki kolu da yapın.',
    safetyNotes: 'Dirseğinizi sabit tutun. Ağırlığı hareket ettirmek için gövdenizi döndürmeyin.',
  },
  lying_triceps_ext: {
    name: 'Yatarak Dumbbell Triceps Extension',
    instructions: 'Dumbbelllar göğsünüzün üzerinde, avuç içleriniz içe bakacak şekilde sehpaya uzanın. Dirseklerinizi bükerek ağırlıkları başınızın yanlarına indirin, ardından kollarınızı düzleştirin.',
    safetyNotes: 'Dirseklerinizi yukarı bakacak şekilde tutun. Ağırlıklar yüzünüzden uzak kalsın diye yavaşça indirin.',
  },
  db_overhead_ext: {
    name: 'Dumbbell ile Baş Üstü Triceps Extension',
    instructions: 'Oturarak veya ayakta bir dumbbellı iki elinizle başınızın üzerinde tutun. Dirseklerinizi bükerek başınızın arkasına indirin, ardından kollarınızı düzleştirin.',
    safetyNotes: 'Dirseklerinizi başınıza yakın tutun ve belinizi kavislendirmeyin.',
  },
  triceps_kickback: {
    name: 'Triceps Kickback',
    instructions: 'Sırtınız düz şekilde öne eğilin ve üst kolunuzu vücudunuzun yanında tutun. Dirseğinizi düzleştirerek dumbbellı geriye itin, ardından yavaşça bükün.',
    safetyNotes: 'Hafif ağırlık kullanın. Dumbbellı hareket ettirmek için kolunuzu sallamayın.',
  },
  bench_dip: {
    name: 'Bench Dips',
    instructions: 'Ellerinizi kalçanızın yanına koyarak sehpanın kenarına oturun ve öne kayarak sehpadan inin. Dirseklerinizi bükerek kalçanızı indirin, ardından tekrar yukarı itin.',
    safetyNotes: 'Yalnızca üst kollarınız yere paralel olana kadar inin. Sırtınızı sehpaya yakın tutun.',
  },
  band_triceps_ext: {
    name: 'Bant ile Triceps Extension',
    instructions: 'Bandı yukarıya sabitleyin veya bir elinizi sırtınızın arkasında tutarak başınızın üzerinde tutun. Dirseklerinizi sabit tutarak bandın direncine karşı kollarınızı düzleştirin, ardından yavaşça geri dönün.',
    safetyNotes: 'Bağlantının sağlam olduğundan emin olun. Bantta çatlak olup olmadığını kontrol edin.',
  },

  // ---------- Ön Kol ----------
  wrist_curl: {
    name: 'Wrist Curl',
    instructions: 'Oturun ve ön kollarınızı avuç içleriniz yukarı bakacak şekilde uyluklarınıza veya sehpaya koyun, bilekleriniz kenardan taşsın. Dumbbellları bileklerinizle yukarı kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Hafif ağırlıklar kullanın, tam ve yavaş bir hareket açıklığıyla çalışın.',
  },
  reverse_wrist_curl: {
    name: 'Reverse Wrist Curl',
    instructions: 'Oturun ve ön kollarınızı avuç içleriniz aşağı bakacak şekilde uyluklarınıza veya sehpaya koyun, bilekleriniz kenardan taşsın. Ellerinizin üst kısmını yukarı kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Çok hafif ağırlıklar kullanın ve yavaş hareket edin. Bilekleriniz ağrırsa durun.',
  },
  reverse_curl: {
    name: 'Reverse Curl',
    instructions: 'Barı avuç içleriniz aşağı bakacak şekilde, yaklaşık omuz genişliğinde tutun. Dirseklerinizi yanlarınızda tutarak barı kaldırın, ardından yavaşça indirin.',
    safetyNotes: 'Normal curldan daha hafif ağırlık kullanın. Bileklerinizi düz tutun.',
  },
  plate_pinch: {
    name: 'Plate Pinch',
    instructions: 'İki ağırlık plakasını düz yüzleri dışa bakacak şekilde parmaklarınız ve başparmağınız arasında sıkıştırın. Dik durun ve yanınızda tutun. Tuttuğunuz saniyeleri kaydedin.',
    safetyNotes: 'Plakaları alçakta tutun ve kayma ihtimaline karşı ayaklarınızı uzak tutun.',
  },
  dead_hang: {
    name: 'Dead Hang',
    instructions: 'Barfiks barını yaklaşık omuz genişliğinde kavrayın ve kollarınız düz, ayaklarınız yerden kesik şekilde asılın. Vücudunuzu sabit tutun ve düzenli nefes alın. Tuttuğunuz saniyeleri kaydedin.',
    safetyNotes: 'Kontrollü şekilde inin, kendinizi bırakmayın. Omuzlarınız ağrırsa durun.',
  },
  wrist_roller: {
    name: 'Wrist Roller',
    instructions: 'Wrist roller aletini düz kollarla önünüzde tutun. Ağırlığı yukarı sarmak için tutamağı bileklerinizle çevirin, ardından indirmek için yavaşça geri açın.',
    safetyNotes: 'Hafif bir ağırlıkla başlayın. Ağırlığı ayaklarınızdan uzak tutun.',
  },
  finger_curl: {
    name: 'Barbell ile Finger Curl',
    instructions: 'Oturarak veya ayakta barı avuç içleriniz yukarı bakacak şekilde tutun. Barın parmak uçlarınıza kadar yuvarlanmasına izin verin, ardından parmaklarınızı bükerek tekrar avuçlarınıza getirin.',
    safetyNotes: 'Hafif ağırlık kullanın ve bar kaymasın diye sıkı tutun.',
  },
  grip_squeeze: {
    name: 'El Yayı Sıkma',
    instructions: 'Bir el yayını veya stres topunu bir elinizde tutun. Olabildiğince güçlü sıkın, bir an bekleyin, ardından elinizi yavaşça açın. İki eli de çalıştırın.',
    safetyNotes: 'Tamamen kapatabileceğiniz bir el yayı seçin. Parmaklarınız veya bileğiniz ağrırsa durun.',
  },
};
