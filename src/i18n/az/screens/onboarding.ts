import type { Translation } from '../../en';

export const onboarding: Translation['onboarding'] = {
  progressLabel: 'Başlanğıc ayarlarının gedişatı',
  stepOf: 'Addım {{current}} / {{total}}',
  stepOfEdit: 'Profili redaktə et · Addım {{current}} / {{total}}',
  getStarted: 'Başlayaq',
  language: 'Dil',
  welcome: {
    brand: 'VYNTRO',
    headline: 'Məqsədlə məşq edin.\nReal irəliləyişi izləyin.',
    pointTargets: 'Öz tarixçənizə əsaslanan, aydın izahlı növbəti məşq hədəfləri.',
    pointMuscles: 'Hər həftə hansı əzələ qruplarının kifayət qədər işləndiyini görün.',
    pointPrivacy: 'Məşq və qida qeydləriniz bu cihazda qalır.',
    takesMinute: 'Təxminən bir dəqiqə çəkir. Hər şeyi sonradan dəyişmək olar.',
  },
  goal: {
    title: 'Əsas məqsədiniz nədir?',
    subtitle: 'Bu, ilkin hədəflərinizi müəyyən edir. İstənilən vaxt dəyişə bilərsiniz.',
  },
  experience: {
    title: 'Təcrübəniz nə qədərdir?',
    subtitle: 'Uyğun başlanğıc planları və təkrar aralıqlarını seçmək üçün istifadə olunur.',
  },
  setup: {
    title: 'Məşq şəraitiniz',
    daysPerWeek: 'Həftədə məşq günləri',
    highFrequencyWarning:
      'Həftədə 6–7 gün məşq edəndə plana yüngül günlər daxil etmək daha yaxşıdır. Planınız hər gün bütün əzələləri ağır yükləməməlidir.',
    equipment: 'Mövcud avadanlıq',
    units: 'Ölçü vahidləri',
  },
  body: {
    whyCalories: "Kalori hədəfini hesablamaq üçün.",
    whyWeight: "Kalori və protein hədəfini hesablamaq üçün.",
    whyTarget: "Hədəfə doğru irəliləyişi göstərmək üçün.",
    title: 'Haqqınızda',
    name: 'Ad (istəyə görə)',
    unitsHint: 'Çəki və boy tətbiqin hər yerində bu vahidlərlə yazılır və göstərilir.',
    namePlaceholder: 'Sizə necə müraciət edək?',
    subtitle:
      'Hamısı istəyə görədir. Yalnız ilkin kalori və zülal hədəflərini təxmin etmək üçün istifadə olunur və yalnız bu cihazda saxlanılır.',
    age: 'Yaş',
    height: 'Boy',
    heightInches: 'Boy, düym',
    currentWeight: 'Hazırkı çəki',
    weightHint: 'Bunu dəyişdikdə bu gün üçün bədən çəkisi qeydi yaradılır.',
    targetWeight: 'Hədəf çəki (istəyə görə)',
    sexLabel: 'Kalori düsturu üçün cins (istəyə görə)',
    sexA11y: 'Kalori düsturu üçün cins',
    sexNote:
      'İstifadə etdiyimiz kalori düsturu (Mifflin–St Jeor) cinsə görə bir qədər fərqlənir. Keçsəniz, orta qiymətə əsaslanan təxmindən istifadə edirik.',
    errorAge: '13 ilə 100 arasında tam ədəd daxil edin.',
    errorHeightCm: '100 ilə 250 sm arasında boy daxil edin.',
    errorHeightFtIn: 'Fut (3–8) və düym (0–11) daxil edin.',
    errorWeight: '{{min}} ilə {{max}} {{unit}} arasında çəki daxil edin.',
  },
  focus: {
    title: 'Hansı əzələlərə diqqət yetirmək istəyirsiniz?',
    subtitle:
      'Hər şeyi bərabər məşq etmək üçün “Bütün əzələ qrupları”nı seçin və ya üstünlük vermək istədiyiniz konkret qrupları seçin.',
    allDescription: 'Balanslı — heç bir qrupa üstünlük verilmir.',
    orChoose: 'Və ya konkret qrupları seçin',
    prioritising: {
      one: '{{count}} qrupa üstünlük verilir. Digər qruplar da məşq edilir — bu qruplar həftəlik balansınızda vurğulanır.',
      other: '{{count}} qrupa üstünlük verilir. Digər qruplar da məşq edilir — bu qruplar həftəlik balansınızda vurğulanır.',
    },
    makeChoice: 'Davam etmək üçün seçim edin.',
  },
  targets: {
    title: 'Gündəlik qidalanma hədəfləri',
    subtitle: 'İlkin təxminlər — istənilən birini dəyişin və ya silin.',
    needAgeHeight: 'Kalori təxmini almaq üçün yaşınızı və boyunuzu əlavə edin və ya öz hədəfinizi daxil edin.',
    needAll:
      'Təxminlər üçün çəkinizi, yaşınızı və boyunuzu əlavə edin və ya öz hədəflərinizi daxil edin. Hədəflər istəyə görədir.',
    sexNeutral: 'Kalori təxmini cinsdən asılı olmayan orta qiymətdən istifadə edir.',
    protein: 'Zülal',
    calories: 'Gündəlik qəbul ediləcək kalori (istəyə görə)',
    caloriesHint: 'Hər gün nə qədər yeməli olduğunuz — məşqdə yandırılan kalori deyil.',
    carbs: 'Karbohidratlar',
    fat: 'Yağlar',
    errorNumber: 'Ən çoxu {{max}} olan ədəd daxil edin.',
    differ:
      'Hədəfləriniz hazırkı məlumatlarınıza görə hesablanmış təxmindən fərqlənir (zülal {{protein}} q{{calories}}). Onları yeniləmək üçün “Təxmini dəyərlərdən istifadə et” düyməsinə toxunun və ya öz rəqəmlərinizi saxlayın.',
    differCalories: ', {{calories}} kkal',
    howCalculated: 'Təxmin necə hesablanır',
    proteinCalc: 'Zülal: hər kq üçün {{perKg}} q × {{weight}} kq bədən çəkisi ≈ {{protein}} q',
    caloriesCalc:
      'Kalori: istirahət halında tələbat {{bmr}} kkal × aktivlik {{activity}} (həftədə {{days}} məşq günü) × məqsəd {{goal}} ≈ {{calories}} kkal',
    fatCarbs: 'Yağlar ≈ kalorinin 25%-i ({{fat}} q); qalanını karbohidratlar təşkil edir ({{carbs}} q).',
    useEstimate: 'Təxmini dəyərlərdən istifadə et',
  },
};
