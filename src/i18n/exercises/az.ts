import type { ExerciseTextMap } from './types';
import { exercisesMoreA_az } from './more/az-a';
import { exercisesMoreB_az } from './more/az-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Sinə ----------
  bench_press: {
    name: 'Ştanqla uzanaraq sıxma',
    instructions: 'Gözləriniz ştanqın altında olacaq şəkildə skamyaya uzanın. Ştanqı çiyinlərdən bir qədər geniş tutun, kürək sümüklərini geriyə çəkin. Ştanqı nəzarətlə sinənin ortasına endirin, sonra yuxarı və bir qədər geriyə doğru sıxın.',
    safetyNotes: 'Əzələ imtinasına yaxın məşq edərkən sığortaçıdan (spotter) və ya təhlükəsizlik dayaqlarından istifadə edin. Ayaqlarınızı yerə möhkəm dayayın və ştanqı sinədən sıçratmayın.',
  },
  incline_db_press: {
    name: 'Maili skamyada hantel sıxma',
    instructions: 'Skamyanı təxminən 30°-yə qurun. Hantelləri sinənin yuxarı hissəsi üzərinə sıxın, sonra dirsəkləri bədənə bir qədər yaxın saxlayaraq onları sinənin yanlarına endirin.',
    safetyNotes: 'Arxaya uzanmazdan əvvəl və qalxıb oturmazdan əvvəl hantelləri sinənizə gətirin.',
  },
  db_bench_press: {
    name: 'Hantellə uzanaraq sıxma',
    instructions: 'Düz skamyaya uzanın, hantellər sinənin üzərində olsun. Sinədə dartılma hiss edənə qədər nəzarətlə endirin, sonra yenidən yuxarı sıxın.',
    safetyNotes: 'Aşağı nöqtəni nəzarətdə saxlayın; dirsəklərin skamya səviyyəsindən çox aşağı düşməsinə imkan verməyin.',
  },
  incline_bench_press: {
    name: 'Maili skamyada ştanq sıxma',
    instructions: 'Maili skamyada ştanqı sinənin yuxarı hissəsinə endirin və yenidən çiyinlərin üzərinə sıxın.',
    safetyNotes: 'Əzələ imtinasına yaxın olduqda təhlükəsizlik dayaqlarından və ya sığortaçıdan istifadə edin.',
  },
  machine_chest_press: {
    name: 'Sinə sıxma (trenajor)',
    instructions: 'Oturacağı elə tənzimləyin ki, dəstəklər sinənin ortası hündürlüyündə olsun. Qollar demək olar ki, düzələnə qədər irəli sıxın, sonra yavaşca geri qayıdın.',
    safetyNotes: 'Bütün hərəkət boyu kürəyinizi söykənəcəkdən ayırmayın.',
  },
  cable_fly: {
    name: 'Kabeldə qolların birləşdirilməsi',
    instructions: 'Dirsəkləri bir qədər bükülü saxlayaraq dəstəkləri sinənin qarşısında geniş qövs üzrə bir-birinə yaxınlaşdırın, sonra nəzarətlə yenidən açın.',
    safetyNotes: 'Dirsək bucağını sabit saxlayın; hərəkəti sıxmaya çevirməyin.',
  },
  push_up: {
    name: 'Yerdən itələnmə',
    instructions: 'Əllər çiyinlərdən bir qədər geniş, bədən düz xətt boyunca olsun. Sinənizi yerə doğru endirin və yenidən itələnib qalxın.',
    safetyNotes: 'Hərəkəti asanlaşdırmaq üçün əllərinizi hündür səthə qoyun. Çanağın aşağı sallanmasına yol verməyin.',
  },
  dip: {
    name: 'Paralel qollarda itələnmə',
    instructions: 'Paralel qollara dayanaraq bədəninizi saxlayın, bir qədər irəli əyilin və çiyinlər dirsəklərdən bir az aşağı düşənə qədər enin, sonra yuxarı itələnin.',
    safetyNotes: 'Yalnız çiyinləriniz üçün rahat olan dərinliyə qədər enin.',
  },
  assisted_dip: {
    name: 'Köməkli paralel qollarda itələnmə (trenajor)',
    instructions: 'Köməkçi yastığın üzərinə diz çökün və paralel qollarda itələnmə hərəkətini yerinə yetirin. Kömək nə qədər çox olarsa, hərəkət bir o qədər asan olar.',
    safetyNotes: 'Yastığa ehtiyatla çıxın və ondan ehtiyatla düşün.',
  },

  // ---------- Kürək ----------
  deadlift: {
    name: 'Ştanqla dartış',
    instructions: 'Ştanq ayağın ortası üzərində olsun. Çanaqdan əyilərək ştanqı tutun, gövdə əzələlərini gərginləşdirin və ştanqı bədənə yaxın saxlayaraq ayaqlarınızla yeri itələyin. Tam dikəlin, sonra nəzarətlə endirin.',
    safetyNotes: 'Onurğanı neytral vəziyyətdə, ştanqı isə bədənə yaxın saxlayın. Hərəkəti əvvəlcə yüngül çəkilərlə öyrənin.',
  },
  barbell_row: {
    name: 'Əyilərək ştanq dartma',
    instructions: 'Kürəyinizi düz saxlayaraq çanaqdan irəli əyilin. Kürək sümüklərini sıxaraq ştanqı aşağı qabırğalara doğru dartın, sonra nəzarətlə endirin.',
    safetyNotes: 'Gövdənin bucağını sabit saxlayın; çəkini qəfil dartışla qaldırmayın.',
  },
  db_row: {
    name: 'Bir əllə hantel dartma',
    instructions: 'Skamyaya dayanaraq bədəninizi saxlayın. Hanteli ombaya doğru dartın, sonra qol düzələnə qədər endirin.',
    safetyNotes: 'Kürəyinizi düz saxlayın və gövdəni burmayın.',
  },
  lat_pulldown: {
    name: 'Yuxarı blokun dartılması',
    instructions: 'Dəstəyi çiyinlərdən bir qədər geniş tutun. Dirsəkləri aşağı endirərək onu sinənin yuxarı hissəsinə dartın, sonra yavaşca qaytarın.',
    safetyNotes: 'Çox geriyə əyilməyin və dəstəyi boyun arxasına dartmayın.',
  },
  pull_up: {
    name: 'Turnikdə dartınma',
    instructions: 'Üstdən tutuşla asılın. Çənəniz turnikdən yuxarı qalxana qədər dartının, sonra nəzarətlə tam asılı vəziyyətə enin.',
    safetyNotes: 'Hələ tam təkrarlar edə bilmirsinizsə, köməkli variantdan və ya rezin lentlərdən istifadə edin.',
  },
  assisted_pull_up: {
    name: 'Köməkli dartınma (trenajor)',
    instructions: 'Köməkçi platformaya diz çökün və ya ayaq üstə durun və dartınma hərəkətini yerinə yetirin. Kömək nə qədər çox olarsa, hərəkət bir o qədər asan olar.',
    safetyNotes: 'Platformaya ehtiyatla çıxın və ondan ehtiyatla düşün.',
  },
  seated_cable_row: {
    name: 'Oturaraq aşağı blokun dartılması',
    instructions: 'Dik oturun, kürək sümüklərini sıxaraq dəstəyi qarnınıza doğru dartın, sonra qolların tam açılmasına imkan verin.',
    safetyNotes: 'Gövdəni əsasən hərəkətsiz saxlayın; yırğalanmayın.',
  },
  chest_supported_row: {
    name: 'Sinə dayaqlı dartma',
    instructions: 'Sinəniz yastığa söykənmiş halda dəstəkləri dirsəklər gövdəni keçənə qədər geriyə dartın, sonra yavaşca qaytarın.',
    safetyNotes: 'Sinənizi yastıqdan ayırmayın.',
  },
  inverted_row: {
    name: 'Üfüqi dartınma',
    instructions: 'Bədəniniz düz olmaqla turnikin və ya halqaların altında asılın. Sinənizi turnikə doğru dartın, sonra nəzarətlə enin.',
    safetyNotes: 'Hərəkəti asanlaşdırmaq üçün dizlərinizi bükün.',
  },

  // ---------- Çiyinlər ----------
  overhead_press: {
    name: 'Ayaq üstə ştanq sıxma',
    instructions: 'Ayaq üstə durun, ştanq çiyinlərin ön hissəsində olsun. Gövdə əzələlərini gərginləşdirin və ştanqı başın üstünə sıxın; ştanqın keçməsi üçün başınızı bir qədər geriyə çəkin, sonra endirin.',
    safetyNotes: 'Belin həddindən artıq əyilməsinə yol verməyin; sağrı əzələlərini sıxın.',
  },
  db_shoulder_press: {
    name: 'Hantellə çiyin sıxma',
    instructions: 'Oturaraq və ya ayaq üstə hantelləri çiyin hündürlüyündən başın üstünə sıxın, sonra nəzarətlə endirin.',
    safetyNotes: 'Beli əyməyə meyliniz varsa, arxa dayaqlı skamyadan istifadə edin.',
  },
  lateral_raise: {
    name: 'Hantelləri yanlara qaldırma',
    instructions: 'Dirsəkləri bir qədər bükülü saxlayaraq hantelləri yanlara təxminən çiyin hündürlüyünə qədər qaldırın, sonra yavaşca endirin.',
    safetyNotes: 'Yüngül çəkilərdən istifadə edin; çəkiləri yelləməyin.',
  },
  cable_lateral_raise: {
    name: 'Kabeldə qolu yana qaldırma',
    instructions: 'Aşağı bloka yan tərəfinizlə durun, dəstəyi yana doğru çiyin hündürlüyünə qədər qaldırın, sonra yavaşca endirin.',
    safetyNotes: 'Hərəkəti rəvan və nəzarətli edin.',
  },
  face_pull: {
    name: 'Kəndiri üzə doğru dartma',
    instructions: 'Kəndir üz hündürlüyündə olmaqla onu üzünüzə doğru dartın; bu zaman kəndirin uclarını aralayın və əllərinizi geriyə döndərin.',
    safetyNotes: 'Orta çəkilərdən istifadə edin və çiyinlərinizi aşağıda saxlayın.',
  },
  rear_delt_fly: {
    name: 'Əks qanad hərəkəti (trenajor)',
    instructions: 'Üzünüz yastığa tərəf olmaqla hərəkəti dirsəklərlə aparın və dəstəkləri geniş qövs üzrə geriyə çəkin, sonra yavaşca qaytarın.',
    safetyNotes: 'Sinənizi yastıqdan ayırmayın.',
  },

  // ---------- Biseps ----------
  barbell_curl: {
    name: 'Ştanqla biseps bükmə',
    instructions: 'Dirsəklər bədənin yanlarında olmaqla ştanqı çiyinlərə doğru qaldırın, sonra tam endirin.',
    safetyNotes: 'Çəkini qaldırmaq üçün gövdəni yelləməyin.',
  },
  db_curl: {
    name: 'Hantellə biseps bükmə',
    instructions: 'Ovuclarınızı yuxarı çevirərək hantelləri qaldırın, sonra qollar tam açılana qədər nəzarətlə endirin.',
    safetyNotes: 'Dirsəkləri bədənə yaxın saxlayın.',
  },
  hammer_curl: {
    name: 'Çəkic tutuşu ilə bükmə',
    instructions: 'Ovuclar bir-birinə baxmaqla hantelləri qaldırın və yavaşca endirin.',
    safetyNotes: 'Çəkiləri yelləməyin.',
  },
  cable_curl: {
    name: 'Kabeldə biseps bükmə',
    instructions: 'Üzünüzü aşağı bloka tərəf çevirərək durun, qolu və ya dəstəyi yuxarı qaldırın, sonra yavaşca endirin.',
    safetyNotes: 'Dirsəkləri hərəkətsiz saxlayın.',
  },

  // ---------- Triseps ----------
  triceps_pushdown: {
    name: 'Kabeldə triseps açma',
    instructions: 'Dirsəklər bədənin yanlarında olmaqla qolu və ya kəndiri qollarınız düzələnə qədər aşağı itələyin, sonra yavaşca qaytarın.',
    safetyNotes: 'Dirsəkləri bədənə sıxılı saxlayın; çəkinin üzərinə əyilməyin.',
  },
  overhead_triceps_ext: {
    name: 'Kabeldə baş üstündən triseps açma',
    instructions: 'Bloka arxanızı çevirin və dirsəklər bükülü vəziyyətdən qollarınızı başın üstündə açın, sonra yavaşca qaytarın.',
    safetyNotes: 'Tarazlıq üçün bir ayağınızı irəli qoyaraq pilləli duruşda durun.',
  },
  skull_crusher: {
    name: 'EZ-ştanqla fransız sıxması',
    instructions: 'Skamyada uzanaraq dirsəkləri bükün və ştanqı alnınıza və ya başınızın arxasına doğru endirin, sonra qollarınızı açın.',
    safetyNotes: 'Orta çəkilərdən istifadə edin və endirmə fazasını nəzarətdə saxlayın.',
  },
  close_grip_bench: {
    name: 'Dar tutuşla ştanq sıxma',
    instructions: 'Əllər təxminən çiyin genişliyində olmaqla və dirsəkləri bədənə daha yaxın saxlayaraq uzanaraq sıxma edin.',
    safetyNotes: 'Əzələ imtinasına yaxın sığortaçıdan və ya təhlükəsizlik dayaqlarından istifadə edin.',
  },

  // ---------- Bud önü ----------
  back_squat: {
    name: 'Ştanqla çömbəlmə',
    instructions: 'Ştanq kürəyin yuxarı hissəsində, ayaqlar təxminən çiyin genişliyində olsun. Gövdə əzələlərini gərginləşdirin, çanağı ayaqlarınızın arasına endirərək rahat dərinliyə qədər çömbəlin, sonra qalxın.',
    safetyNotes: 'Təhlükəsizlik dayaqları ən aşağı nöqtənizdən bir qədər aşağıda qurulmuş çərçivənin (rack) içində çömbəlin.',
  },
  front_squat: {
    name: 'Ştanq qabaqda çömbəlmə',
    instructions: 'Ştanq çiyinlərin ön hissəsində dayansın, dirsəklər yuxarıda olsun. Gövdəni dik saxlayaraq çömbəlin, sonra qalxın.',
    safetyNotes: 'Təhlükəsizlik dayaqlarından istifadə edin. Vəziyyəti itirsəniz, ştanqı irəli buraxın.',
  },
  goblet_squat: {
    name: 'Qədəh çömbəlməsi',
    instructions: 'Hanteli sinənizin qarşısında tutun. Gövdəni dik saxlayaraq dizlərinizin arasına doğru çömbəlin, sonra qalxın.',
    safetyNotes: 'Dabanlarınızı yerdən qaldırmayın.',
  },
  leg_press: {
    name: 'Ayaq presi',
    instructions: 'Ayaqlar platformada çiyin genişliyində olsun. Beliniz yastıqdan qalxmadan dizlər yaxşıca bükülənə qədər endirin, sonra itələyin.',
    safetyNotes: 'Yuxarı nöqtədə dizləri bərk kilidləməyin; belinizi yastıqdan ayırmayın.',
  },
  hack_squat: {
    name: 'Hakk çömbəlməsi (trenajor)',
    instructions: 'Kürəyiniz yastığa söykənmiş halda rahat dərinliyə qədər çömbəlin, sonra güclə yuxarı qalxın.',
    safetyNotes: 'Trenajordan çıxmazdan əvvəl təhlükəsizlik dəstəklərini kilid vəziyyətinə gətirin.',
  },
  leg_extension: {
    name: 'Ayaqların açılması (trenajor)',
    instructions: 'Ayaqlarınız düzələnə qədər dizləri açın, qısa fasilə verin, sonra yavaşca endirin.',
    safetyNotes: 'Dizinizi trenajorun fırlanma oxu ilə bir xəttə gətirin.',
  },
  bulgarian_split_squat: {
    name: 'Bolqar çömbəlməsi',
    instructions: 'Arxa ayağınız skamyada olmaqla arxa dizi yerə doğru endirin, sonra ön ayaqla itələyərək qalxın.',
    safetyNotes: 'Tarazlığınızı tapmaq üçün əvvəlcə öz çəkinizlə başlayın.',
  },
  walking_lunge: {
    name: 'Yerişlə irəli addım',
    instructions: 'İrəli addım atın və arxa dizi yerə doğru endirin, sonra növbəti təkrar üçün irəli addımlayın.',
    safetyNotes: 'Qarşınızdakı yolun boş olduğuna əmin olun.',
  },
  bodyweight_squat: {
    name: 'Öz çəkisi ilə çömbəlmə',
    instructions: 'Ayaqlar çiyin genişliyində olsun; çanağı ayaqlarınızın arasına endirərək çömbəlin və yenidən qalxın.',
    safetyNotes: 'Tarazlıqda çətinlik olarsa, dayağa tutun.',
  },

  // ---------- Bud arxası ----------
  romanian_deadlift: {
    name: 'Ştanqla Rumın dartışı',
    instructions: 'Dizlər bir qədər bükülü olsun; çanağı geriyə itələyin və bud arxası əzələlərində dartılma hiss edənə qədər ştanqı ayaqlar boyunca endirin, sonra dikəlin.',
    safetyNotes: 'Onurğanı neytral saxlayın; yalnız kürəyinizi bükmədən enə bildiyiniz qədər aşağı enin.',
  },
  db_romanian_deadlift: {
    name: 'Hantellə Rumın dartışı',
    instructions: 'Hantelləri ayaqlarınıza yaxın saxlayaraq dartılma hiss edənə qədər çanaqdan əyilin, sonra dik vəziyyətə qayıdın.',
    safetyNotes: 'Kürəyinizi neytral vəziyyətdə saxlayın.',
  },
  lying_leg_curl: {
    name: 'Uzanaraq ayaq bükmə (trenajor)',
    instructions: 'Yastığı sağrıya doğru bükün, sonra ayaqlar tam açılana qədər yavaşca endirin.',
    safetyNotes: 'Çanağınızı yastığa sıxılı saxlayın.',
  },
  seated_leg_curl: {
    name: 'Oturaraq ayaq bükmə (trenajor)',
    instructions: 'Yastığı aşağı və geriyə doğru bükün, sonra yavaşca qaytarın.',
    safetyNotes: 'Möhkəm oturmaq üçün bud yastığını tənzimləyin.',
  },

  // ---------- Sağrı ----------
  hip_thrust: {
    name: 'Ştanqla çanaq qaldırma',
    instructions: 'Kürəyin yuxarı hissəsi skamyada, ştanq çanağın üzərində olsun. Bədəniniz çiyinlərdən dizlərə qədər düz xətt alana qədər çanağı yuxarı itələyin, sonra endirin.',
    safetyNotes: 'Ştanqa yumşaq yastıq taxın. Yuxarı nöqtədə beli həddindən artıq əyməyin.',
  },
  glute_bridge: {
    name: 'Sağrı körpüsü',
    instructions: 'Arxası üstə uzanın, dizlərinizi bükün; çanağı yuxarı itələyin və sağrı əzələlərini sıxın, sonra endirin.',
    safetyNotes: 'Hərəkəti beldən deyil, çanaqdan edin.',
  },
  cable_kickback: {
    name: 'Kabeldə ayağı geriyə atma',
    instructions: 'Topuq qayışı taxın və gövdəni hərəkətsiz saxlayaraq ayağı geriyə və bir qədər yuxarı atın.',
    safetyNotes: 'Tarazlıq üçün trenajordan tutun.',
  },
  hip_abduction: {
    name: 'Ombaların yana açılması (trenajor)',
    instructions: 'Dizlərinizlə yastıqları çölə doğru itələyin, fasilə verin, sonra yavaşca qaytarın.',
    safetyNotes: 'Nəzarətli tempdə işləyin.',
  },

  // ---------- Baldırlar ----------
  standing_calf_raise: {
    name: 'Ayaq üstə baldır qaldırma',
    instructions: 'Ayaq pəncələriniz pillədə olsun; dartılma üçün dabanları endirin, sonra mümkün qədər yuxarı qalxın.',
    safetyNotes: 'Aşağıda sıçramaq əvəzinə fasilə verin.',
  },
  seated_calf_raise: {
    name: 'Oturaraq baldır qaldırma',
    instructions: 'Dizləriniz yastığın altında olsun; dabanları endirin, sonra bacardığınız qədər yuxarı qaldırın.',
    safetyNotes: 'Aşağı nöqtədəki dartılmanı nəzarətdə saxlayın.',
  },

  // ---------- Gövdə ----------
  plank: {
    name: 'Planka',
    instructions: 'Qolların ön hissələri yerdə, bədən başdan dabanlara qədər düz olsun. Bərabər nəfəs alaraq bu vəziyyətdə qalın. Saniyələri təkrar kimi qeyd edin.',
    safetyNotes: 'Çanağı bərabər səviyyədə saxlaya bilmədikdə dayanın.',
  },
  hanging_knee_raise: {
    name: 'Asılı vəziyyətdə diz qaldırma',
    instructions: 'Turnikdən asılın və çanağı yuxarı bükərək dizlərinizi sinəyə doğru qaldırın, sonra yavaşca endirin.',
    safetyNotes: 'Yellənməyin.',
  },
  cable_crunch: {
    name: 'Kabeldə qarın bükmə',
    instructions: 'Diz çökün, kəndiri başınızın yanında tutun və qabırğalarınızı çanağa doğru bükün, sonra geri qayıdın.',
    safetyNotes: 'Hərəkəti çanaqla deyil, onurğa ilə edin.',
  },
  ab_wheel: {
    name: 'Qarın təkəri ilə yuvarlanma',
    instructions: 'Diz üstə başlayın, gövdə əzələlərini gərgin saxlayaraq irəli yuvarlanın, sonra geri çəkin.',
    safetyNotes: 'Yalnız beliniz aşağı sallanmadan gedə bildiyiniz qədər irəli yuvarlanın.',
  },
  kb_swing: {
    name: 'Kettlebell yelləmə',
    instructions: 'Çanaqdan əyilin və kettlebelli ayaqlarınızın arasından geriyə aparın, sonra çanağı sürətlə irəli itələyərək onu sinə hündürlüyünə qədər yelləyin.',
    safetyNotes: 'Bu, çömbəlmə və ya qol qaldırma deyil, çanaqdan əyilmə hərəkətidir.',
  },

  // ---------- Kardio ----------
  running: {
    name: 'Qaçış',
    instructions: 'Açıq havada və ya qaçış trenajorunda. Dik qaçın, çiyinləri boş saxlayın, ayaqlarınızı ombaların altına yumşaq basın və saxlaya biləcəyiniz tempi qoruyun. Dəqiqələri və bilirsinizsə, məsafəni qeyd edin.',
    safetyNotes: 'Vaxtı və məsafəni tədricən artırın. Bir neçə dəqiqə yüngül qaçış və ya yerişlə isinin.',
  },
  incline_walk: {
    name: 'Maili qaçış trenajorunda yeriş',
    instructions: 'Meyli və cəld yeriş sürətini təyin edin. Dik durun və tutacaqlardan tutmadan qollarınızı təbii şəkildə yelləyin.',
    safetyNotes: 'Tutacaqdan tutmağa ehtiyac duyursunuzsa, meyli və ya sürəti azaldın. Təhlükəsizlik açarını paltarınıza bərkidin.',
  },
  cycling: {
    name: 'Velotrenajor',
    instructions: 'Oturacağı elə tənzimləyin ki, pedal ən aşağı nöqtədə olanda diz bir az bükülü qalsın. Pedalı sabit tempdə rəvan fırladın və müqaviməti səyinizə uyğun tənzimləyin.',
    safetyNotes: 'Çox alçaq oturacaq dizləri yükləyir. Bədənin yuxarı hissəsini boş saxlayın.',
  },
  rowing_machine: {
    name: 'Avarçəkmə trenajoru',
    instructions: 'Əvvəlcə ayaqlarla itələyin, sonra bir az geriyə əyilin və tutacağı aşağı qabırğalara doğru çəkin. Tərs ardıcıllıqla qayıdın: qollar, gövdə, sonra ayaqlar.',
    safetyNotes: 'Belinizi düz saxlayın və hərəkətin əvvəlində kürəyinizi bükməyin. Gücün çoxu ayaqlardan gəlir.',
  },
  elliptical: {
    name: 'Elliptik trenajor',
    instructions: 'Dik durun, pedalları rəvan addımla hərəkət etdirərkən tutacaqları itələyib çəkin. Daha ağır işləmək üçün müqaviməti və ya meyli artırın.',
    safetyNotes: 'Bütün ayaq altını pedallarda, dizləri isə yumşaq saxlayın.',
  },
  stair_climber: {
    name: 'Pilləkən trenajoru',
    instructions: 'Hər pilləyə bütün ayaq altını qoyaraq sabit tempdə addımlayın. Dik durun və tutacaqlardan yalnız tarazlıq üçün istifadə edin.',
    safetyNotes: 'Yavaş başlayın; tutacaqlara söykənmək yükü ayaqlardan alır.',
  },
  jump_rope: {
    name: 'İp atlama',
    instructions: 'İpi biləklərlə fırladın, dirsəkləri bədənə yaxın saxlayın. Ayaq pəncələri üzərində kiçik, sürətli sıçrayışlar edin.',
    safetyNotes: 'Yumşaq səthdə tullanın və baldırları və incikləri qorumaq üçün vaxtı tədricən artırın.',
  },
  swimming: {
    name: 'Üzgüçülük',
    instructions: 'İstənilən üslubda sabit tempdə. Ritmik nəfəs alın, bədəni uzadılmış və suyun səthinə yaxın saxlayın.',
    safetyNotes: 'Təhlükəsiz və nəzarət olunan yerdə üzün, ehtiyac olduqda hovuzun kənarında dincəlin.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesAz: ExerciseTextMap = { ...core, ...exercisesMoreA_az, ...exercisesMoreB_az };
