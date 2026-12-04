import type { Translation } from '../../en';

export const volume: Translation['volume'] = {
  title: 'Məşq balansı',
  subtitle: 'Əzələ qrupları üzrə həftəlik ağır setlər',
  thisWeek: 'Bu həftə',
  lastWeek: 'Keçən həftə',
  weekOf: '{{date}} həftəsi',
  previousWeek: 'Əvvəlki həftə',
  nextWeek: 'Növbəti həftə',
  pastWeeksPro: 'Keçmiş həftələr Pro funksiyasıdır.',
  empty: 'Bu həftə tamamlanmış işçi set qeyd olunmayıb.',
  levels: { none: 'Qeyd yoxdur', low: 'Aşağı', moderate: 'Orta', high: 'Yüksək' },
  rowA11y: {
    one: '{{muscle}}: {{count}} set, {{level}}, {{frequency}} dəfə işlənib. Ətraflı məlumat üçün toxunun.',
    other: '{{muscle}}: {{count}} set, {{level}}, {{frequency}} dəfə işlənib. Ətraflı məlumat üçün toxunun.',
  },
  rowValue: { one: '1 set · {{frequency}}× · {{level}}', other: '{{count}} set · {{frequency}}× · {{level}}' },
  focusMark: '{{muscle}} ★',
  noContributions: 'Bu həftə bu əzələ üçün hərəkət qeyd olunmayıb.',
  contributionPrimary: { one: '{{name}}: 1 set', other: '{{name}}: {{count}} set' },
  contributionSecondary: {
    one: '{{name}}: {{count}} qismən set (ikinci dərəcəli)',
    other: '{{name}}: {{count}} qismən set (ikinci dərəcəli)',
  },
  breakdownPro: 'Hərəkətlər üzrə bölgü Pro-ya daxildir.',
  band: 'Kölgəli zolaq: {{low}}–{{high}} set',
  focusPill: '★ fokus sahəsi',
  lowNote:
    'Bu həftə {{muscles}} üçün daha az birbaşa set qeyd etmisiniz. Bu, qəsdən ola bilər — məqsədlərinizdən və planınızdan asılıdır.',
  lowNoteOthers:
    'Bu həftə {{muscles}} və digər əzələlər üçün daha az birbaşa set qeyd etmisiniz. Bu, qəsdən ola bilər — məqsədlərinizdən və planınızdan asılıdır.',
  howCounted: 'Necə hesablanır',
  rules: {
    hardSet: '• Ağır set — tamamlanmış, isinmə olmayan işçi setdir.',
    primary: '• Hər set hərəkətin əsas əzələsinə tam hesablanır.',
    secondaryCredit: '• İkinci dərəcəli əzələlərə hər set üçün {{credit}} set hesablanır.',
    secondaryNone: '• İkiqat hesablamanın qarşısını almaq üçün ikinci dərəcəli əzələlər standart olaraq hesablanmır.',
    frequency: '• “×” əzələnin neçə məşqdə birbaşa işləndiyini göstərir.',
  },
  bandsNote:
    'Aşağı/orta/yüksək zolaqlar ümumi tövsiyədir, sübut olunmuş optimal həcm deyil. Effektiv həcm insana, hərəkət seçiminə, səyə, təcrübəyə və bərpaya görə dəyişir.',
  guidanceRanges: 'Tövsiyə aralıqları',
  guidanceSummary:
    'Aşağı: {{low}} setdən az · Yüksək: {{high}} setdən çox · İkinci dərəcəli əzələ payı: {{credit}}',
  adjust: 'Aralıqları tənzimlə',
  gateTitle: 'Fərdi tövsiyə aralıqları',
  gateDescription: 'Öz aşağı/yüksək aralıqlarınızı təyin edin və ikinci dərəcəli əzələləri hesablayın.',
  lowBelow: 'Aşağı — bundan az',
  highAbove: 'Yüksək — bundan çox',
  secondaryCredit: 'İkinci dərəcəli əzələ payı',
  creditNone: 'Yoxdur',
  creditHalf: 'Yarım set',
};
