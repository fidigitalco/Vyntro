# Translations (i18n)

Languages: **en** (source of truth), **ru**, **az**, **tr**, **es**, **pt** (Brazil), **fr**, **it**, **de**, **pl**, **uk**, **id**, **zh** (Simplified), **ja**, **ko**, **hi**. Adding one: a folder like `az/`, `exercises/<code>.ts`, `src/data/foodNames/<code>.ts`, `locales/ios/<code>.json`, `src/data/privacy/<code>.json`, then wire it in `src/i18n/index.ts` (incl. `pluralCategory`).

## Rules
- **No user-visible English in components.** Every string a user can see or hear (text, button labels,
  placeholders, hints, alerts, `accessibilityLabel`/`accessibilityHint`, chart labels, empty states) comes from
  a translation key. `src/__tests__/i18n/noRawText.test.ts` fails on hard-coded text.
- English lives in `src/i18n/en/` (`common.ts`, `errors.ts`, `domain.ts`, `templates.ts`, `pro.ts`, and one file per
  screen group in `screens/`). Other locales must have **exactly the same keys** — TypeScript enforces this.
- Keep English wording **exactly** as it was when moving text into keys (UI tests match on it).

## Usage
```tsx
import { useT, formatDate, errorText } from '../i18n';
const t = useT();                                  // inside components (re-renders on language change)
t('workout.finish')
t('workout.setsDone', { count: 3 })                // plural key: { one, other } in en; ru adds few/many
t('plans.restLabel', { seconds: 90 })              // interpolation: "Rest {{seconds}}s"
Alert.alert(t('common.status.couldNotSave'), errorText(e, t));   // translates AppError keys
formatDate(date, { month: 'short', day: 'numeric' })              // never toLocaleDateString(undefined…)
```
Outside components use `translate(key)` from `src/i18n`.

- Plurals: `{ one: '{{count}} set', other: '{{count}} sets' }`. Provide every form `pluralCategory` returns for the language: ru/uk/pl `one/few/many/other`; en, de, es, it, fr, pt, hi `one/other`;
  az, tr, id, zh, ja, ko set `one` and `other` (identical — nouns don't inflect after numbers).
- Shared words (Cancel, Delete, units, weekdays, muscles, meals, goals…) are in `common` — reuse them.
- Labels for enums: `src/domain/labels.ts` (`muscleLabel`, `weekdayShort`, `mealLabel`, …).
- Exercise names/instructions: `exerciseText(e)` / `exerciseName(e)` from `src/i18n/exercises`.
- Units: `weightUnit(u)`, `lengthUnit(u)`; `t('common.units.kcal')`, `t('common.units.g')`.
- Domain results carry keys (e.g. `suggestion.reasonKey` + `reasonParams`); render with `t(...)`.

## Terminology
Established gym terms may stay as-is where that's what users say (RPE, 1RM, PR, Push/Pull/Legs, Pro, kcal).
Everything else is translated.
