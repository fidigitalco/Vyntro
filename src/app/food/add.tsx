import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, View } from 'react-native';
import { ScreenHeader, Stepper } from '../../components/common';
import { AppText, Button, Card, Chip, Divider, Field, Row, Screen, SegmentedControl } from '../../components/ui';
import { gramsFor, hasQuantity, parseFoodQuantity } from '../../data/foodQuantity';
import { GENERIC_PREFIX, genericFoodById, normalize, searchGenericFoods } from '../../data/foodSearch';
import type { GenericFood } from '../../data/foods';
import { mealLabel } from '../../domain/labels';
import type { Food, Meal } from '../../domain/models';
import { energyUnit, fromDisplayEnergy, parseDecimal, toDisplayEnergy } from '../../domain/units';
import { AppError, errorText, useLang, useT, type Lang } from '../../i18n';
import { localDay } from '../../lib/dates';
import { mealForNow } from '../../lib/meals';
import { foodRepository } from '../../repositories/foodRepository';
import { useUnits } from '../../state/units';
import { api } from '../../services/api/client';
import { addDraftsToDiary, foodAi, pickMealPhoto, scaled, toDrafts, type AiFoodDraft, type PhotoSource } from '../../services/foodAi';
import { colors, radius, spacing } from '../../theme';

const MEALS: Meal[] = ['breakfast', 'lunch', 'dinner', 'snacks'];
const r1 = (n: number) => Math.round(n * 10) / 10;
/** Foods measured per 100 g (database foods) are logged in grams. */
const isPer100g = (f: Food) => f.servingUnit === 'g' && f.servingSize === 100;
/** A saved food with no nutrition at all: unknown, not "0 kcal". */
const isUnknown = (f: Pick<Food, 'calories' | 'proteinG' | 'carbsG' | 'fatG'>) => !f.calories && !f.proteinG && !f.carbsG && !f.fatG;

/** A built-in database food as an unsaved per-100 g Food (saved on first use). */
const genericAsFood = (g: GenericFood, lang: Lang): Food => ({
  id: GENERIC_PREFIX + g.id,
  name: g.names[lang],
  servingSize: 100,
  servingUnit: 'g',
  calories: g.per100g.kcal,
  proteinG: g.per100g.protein,
  carbsG: g.per100g.carbs,
  fatG: g.per100g.fat,
  isFavorite: false,
  lastUsedAt: null,
});

/**
 * One simple flow: type → pick from your foods or the built-in database (or
 * just a name) → choose amount → add. Nutrition is calculated automatically.
 */
export default function AddFood() {
  const db = useSQLiteContext();
  const t = useT();
  const lang = useLang();
  // Calories are stored in kcal; with kJ chosen, they are shown and typed in kJ and converted on save.
  const eu = useUnits().energy;
  const params = useLocalSearchParams<{ meal?: Meal; day?: string; q?: string; pick?: string; food?: string; grams?: string }>();
  const day = params.day ?? localDay();
  const [meal, setMeal] = useState<Meal>(params.meal ?? mealForNow());
  const [query, setQuery] = useState(typeof params.q === 'string' ? params.q : '');
  const [mine, setMine] = useState<Food[]>([]);
  // Opened from a suggestion ("My summary" protein ideas): start with that food and amount preselected.
  const [picked, setPicked] = useState<Food | null>(() => {
    const g = typeof params.pick === 'string' ? genericFoodById(params.pick) : undefined;
    return g ? genericAsFood(g, lang) : null;
  });
  const [creating, setCreating] = useState(false);
  // servings, or grams for per-100 g foods
  const [amount, setAmount] = useState(() => {
    const grams = Number(params.grams);
    return picked && grams > 0 ? Math.min(grams, 5000) : 1;
  });
  const [macro, setMacro] = useState({ kcal: '', p: '', c: '', f: '' });
  // Opened from the barcode scanner: a saved food and the package's serving size.
  const savedFoodId = typeof params.food === 'string' ? params.food : null;
  useEffect(() => {
    if (!savedFoodId) return;
    let alive = true;
    foodRepository.getFood(db, savedFoodId).then((f) => {
      if (!alive || !f) return;
      const grams = Number(params.grams);
      setPicked(f);
      setAmount(isPer100g(f) ? (grams > 0 ? Math.min(grams, 5000) : 100) : 1);
    });
    return () => {
      alive = false;
    };
  }, [db, savedFoodId, params.grams]);
  const [busy, setBusy] = useState(false);
  // AI results from a photo or a typed food; the user reviews them before saving.
  const [ai, setAi] = useState<AiFoodDraft[] | null>(null);
  const [aiBusy, setAiBusy] = useState<PhotoSource | 'text' | null>(null);
  const [aiLeft, setAiLeft] = useState<number | null>(null);
  const runAi = async (kind: PhotoSource | 'text') => {
    if (aiBusy) return;
    try {
      let res: Awaited<ReturnType<typeof foodAi.scanPhoto>>;
      if (kind === 'text') {
        if (!api.available) return;
        setAiBusy('text');
        res = await foodAi.estimateText(db, query, lang);
      } else {
        // Always ask for camera / photos access and open the picker, so the buttons respond as expected.
        const photo = await pickMealPhoto(kind);
        if (!photo) return;
        // Photo analysis runs on the Vyntro server; without it, say so instead of failing silently.
        if (!api.available) {
          Alert.alert(t('food.ai.offlineTitle'), t('food.ai.offlineBody'));
          return;
        }
        setAiBusy(kind);
        res = await foodAi.scanPhoto(db, photo, lang);
      }
      setPicked(null);
      setCreating(false);
      setAi(toDrafts(res.items));
      if (typeof res.remaining === 'number') setAiLeft(res.remaining);
    } catch (e) {
      const err = errorText(e, t);
      if (e instanceof AppError && e.key === 'errors.aiLimit') {
        Alert.alert(t('food.ai.limitTitle'), err, [
          { text: t('common.actions.cancel'), style: 'cancel' },
          { text: t('food.ai.seePro'), onPress: () => router.push('/pro') },
        ]);
      } else if (e instanceof AppError && e.key === 'errors.aiSignIn') {
        Alert.alert(t('food.ai.title'), err, [
          { text: t('common.actions.cancel'), style: 'cancel' },
          { text: t('account.signIn'), onPress: () => router.push({ pathname: '/auth', params: { mode: 'signIn' } }) },
        ]);
      } else {
        Alert.alert(t('food.ai.title'), err);
      }
    } finally {
      setAiBusy(null);
    }
  };

  const updateDraft = (key: string, patch: Partial<AiFoodDraft>) => setAi((list) => list?.map((d) => (d.key === key ? { ...d, ...patch } : d)) ?? null);

  const addAi = async () => {
    if (!ai) return;
    setBusy(true);
    try {
      const n = await addDraftsToDiary(db, ai, day, meal);
      if (n === 0) return;
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.back();
    } catch (e) {
      Alert.alert(t('food.add.couldNotAdd'), errorText(e, t));
    } finally {
      setBusy(false);
    }
  };

  // "3 yumurta" → search "yumurta", amount 3 pieces (worked out offline).
  const typed = useMemo(() => parseFoodQuantity(query), [query]);
  const searchName = typed.name;
  const load = useCallback(async () => {
    if (searchName.trim()) setMine(await foodRepository.searchFoods(db, searchName));
    else {
      const [fav, recent] = await Promise.all([foodRepository.favoriteFoods(db), foodRepository.recentFoods(db)]);
      setMine([...fav, ...recent.filter((r) => !fav.some((f) => f.id === r.id))]);
    }
  }, [db, searchName]);

  const pickedId = picked?.id ?? null;
  useFocusEffect(
    useCallback(() => {
      load();
      // Back from editing the picked food (e.g. after entering its nutrition): use the new values.
      if (pickedId && !genericFoodById(pickedId)) {
        foodRepository.getFood(db, pickedId).then((f) => {
          if (f) setPicked(f);
        });
      }
    }, [load, db, pickedId]),
  );

  const generic = searchName.trim() ? searchGenericFoods(searchName, lang) : [];
  // Database foods already saved in "my foods" are shown once, in the database section.
  const mineShown = query.trim() ? mine.filter((f) => !(f.id.startsWith(GENERIC_PREFIX) && generic.some((g) => GENERIC_PREFIX + g.id === f.id))) : mine;
  const q = normalize(searchName);
  const exact = q !== '' && (mine.some((f) => normalize(f.name) === q) || generic.some((g) => normalize(g.names[lang]) === q));

  const pickFood = (f: Food) => {
    setPicked(f);
    setCreating(false);
    const g = genericFoodById(f.id);
    if (isPer100g(f)) setAmount((g ? gramsFor(g, typed) : typed.grams) ?? g?.portions[0]?.grams ?? 100);
    else setAmount(typed.count ? Math.min(Math.max(typed.count, 0.5), 20) : 1);
  };

  const pickGeneric = async (g: GenericFood) => {
    try {
      const f = await foodRepository.upsertGeneric(db, GENERIC_PREFIX + g.id, g.names[lang], {
        calories: g.per100g.kcal,
        proteinG: g.per100g.protein,
        carbsG: g.per100g.carbs,
        fatG: g.per100g.fat,
      });
      pickFood(f);
    } catch (e) {
      Alert.alert(t('food.add.couldNotAdd'), errorText(e, t));
    }
  };

  const startCreate = () => {
    setPicked(null);
    setCreating(true);
    setAmount(typed.count ? Math.min(Math.max(typed.count, 0.5), 20) : 1);
  };

  const m = {
    kcal: macro.kcal ? parseDecimal(macro.kcal, { min: 0, max: toDisplayEnergy(5000, eu) }) : 0,
    p: macro.p ? parseDecimal(macro.p, { min: 0, max: 500 }) : 0,
    c: macro.c ? parseDecimal(macro.c, { min: 0, max: 500 }) : 0,
    f: macro.f ? parseDecimal(macro.f, { min: 0, max: 500 }) : 0,
  };
  // Calories, or at least one macro, must be known: an unknown food is never saved as 0 kcal.
  const nutritionKnown = macro.kcal.trim() !== '' || [macro.p, macro.c, macro.f].some((v) => v.trim() !== '');
  const createValid = creating && searchName.trim().length > 0 && nutritionKnown && Object.values(m).every((v) => v !== null);
  const servings = picked && isPer100g(picked) ? amount / 100 : amount;
  // Calories left empty but macros entered: 4 kcal per g of protein and carbs, 9 per g of fat.
  const kcalFromMacros = !macro.kcal.trim() && ((m.p ?? 0) > 0 || (m.c ?? 0) > 0 || (m.f ?? 0) > 0) ? Math.round(4 * (m.p ?? 0) + 4 * (m.c ?? 0) + 9 * (m.f ?? 0)) : null;
  const newKcal = kcalFromMacros ?? (m.kcal !== null ? fromDisplayEnergy(m.kcal, eu) : 0);
  const per = picked ?? (creating ? { calories: newKcal, proteinG: m.p ?? 0 } : null);
  const pickedGeneric = picked ? genericFoodById(picked.id) : undefined;

  const pickedUnknown = picked !== null && !pickedGeneric && isUnknown(picked);

  const add = async () => {
    if (pickedUnknown) return;
    setBusy(true);
    try {
      let food = picked;
      if (creating) {
        if (!createValid) return;
        food = await foodRepository.createFood(db, {
          name: searchName.trim(),
          servingSize: 1,
          servingUnit: 'serving',
          calories: newKcal,
          proteinG: m.p!,
          carbsG: m.c!,
          fatG: m.f!,
        });
      }
      if (!food) return;
      const g = genericFoodById(food.id);
      if (g) food = await foodRepository.upsertGeneric(db, food.id, food.name, genericAsFood(g, lang));
      await foodRepository.addEntry(db, { day, meal, foodId: food.id, name: food.name, servings, perServing: food });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.back();
    } catch (e) {
      Alert.alert(t('food.add.couldNotAdd'), errorText(e, t));
    } finally {
      setBusy(false);
    }
  };

  // Back goes one step at a time: close the AI results or the chosen food first, then leave the screen.
  const goBack = () => {
    if (ai) return setAi(null);
    if (picked || creating) {
      setPicked(null);
      setCreating(false);
      return;
    }
    if (router.canGoBack()) router.back();
    else router.replace('/nutrition');
  };

  const editFood = (f: Food) => router.push({ pathname: '/food/edit', params: { id: f.id } });
  const summaryOf = (kcal: number, protein: number) => t('food.simple.summary', { kcal: toDisplayEnergy(kcal, eu), energyUnit: energyUnit(eu), protein: r1(protein) });

  return (
    <Screen>
      <ScreenHeader title={t('food.simple.addFood')} onBack={goBack} />

      <SegmentedControl<Meal>
        accessibilityLabel={t('food.simple.meal')}
        value={meal}
        onChange={setMeal}
        options={MEALS.map((x) => ({ value: x, label: mealLabel(x) }))}
      />

      {/* Three ways to fill nutrition automatically: barcode, a photo of the meal, or a photo from the library. */}
      <Row style={{ marginTop: spacing.md, gap: spacing.sm }}>
        <ScanButton icon="barcode-outline" label={t('food.barcode.short')} onPress={() => router.push({ pathname: '/food/scan', params: { meal, day } })} />
        <ScanButton icon="camera-outline" label={t('food.ai.camera')} onPress={() => runAi('camera')} busy={aiBusy === 'camera'} disabled={aiBusy !== null} />
        <ScanButton icon="images-outline" label={t('food.ai.library')} onPress={() => runAi('library')} busy={aiBusy === 'library'} disabled={aiBusy !== null} />
      </Row>

      {ai ? (
        <Card style={{ marginTop: spacing.md, gap: spacing.md, borderColor: colors.primary }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <AppText variant="bodyStrong">{t('food.ai.resultsTitle')}</AppText>
            <Pressable onPress={() => setAi(null)} accessibilityRole="button" accessibilityLabel={t('common.actions.close')} hitSlop={8}>
              <Ionicons name="close" size={22} color={colors.textSecondary} />
            </Pressable>
          </Row>
          {ai.length === 0 ? (
            <AppText color={colors.textSecondary}>{t('food.ai.nothingFound')}</AppText>
          ) : (
            ai.map((d) => {
              const v = scaled(d);
              return (
                <View key={d.key} style={{ gap: spacing.sm }}>
                  <Pressable
                    onPress={() => updateDraft(d.key, { selected: !d.selected })}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: d.selected }}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}
                  >
                    <Ionicons name={d.selected ? 'checkbox' : 'square-outline'} size={24} color={d.selected ? colors.primary : colors.muted} />
                    <View style={{ flex: 1, gap: 2 }}>
                      <AppText variant="bodyStrong">{d.name}</AppText>
                      <AppText variant="caption" color={colors.textSecondary}>
                        {summaryOf(v.calories, v.proteinG)}
                      </AppText>
                    </View>
                  </Pressable>
                  {d.selected ? (
                    <Stepper
                      label={t('food.simple.grams')}
                      value={d.amountG}
                      min={5}
                      max={3000}
                      step={10}
                      format={(x) => `${x} ${t('common.units.g')}`}
                      onChange={(amountG) => updateDraft(d.key, { amountG })}
                    />
                  ) : null}
                  <Divider />
                </View>
              );
            })
          )}
          <AppText variant="caption" color={colors.muted}>
            {aiLeft !== null ? `${t('food.ai.estimateNote')} ${t('food.ai.left', { count: aiLeft })}` : t('food.ai.estimateNote')}
          </AppText>
          {ai.length > 0 ? (
            <Button
              label={t('food.ai.addSelected', { count: ai.filter((d) => d.selected).length })}
              onPress={addAi}
              loading={busy}
              disabled={!ai.some((d) => d.selected)}
            />
          ) : null}
        </Card>
      ) : null}

      <View style={{ marginTop: spacing.md }}>
        <Field
          label={t('food.add.search')}
          placeholder={t('food.simple.searchPlaceholder')}
          value={query}
          onChangeText={(v) => {
            setQuery(v);
            setCreating(false);
          }}
          autoCorrect={false}
          returnKeyType="search"
        />
      </View>

      <Card style={{ marginTop: spacing.md, paddingVertical: spacing.sm }}>
        {query.trim() && !exact && api.available ? (
          <Pressable
            onPress={() => runAi('text')}
            disabled={aiBusy !== null}
            accessibilityRole="button"
            style={({ pressed }) => [styles.row, { backgroundColor: pressed ? colors.elevated : 'transparent' }]}
          >
            <Ionicons name="sparkles-outline" size={22} color={colors.primary} />
            <AppText variant="bodyStrong" color={colors.primary} style={{ flex: 1 }}>
              {aiBusy === 'text' ? t('food.ai.working') : t('food.ai.estimate', { name: query.trim() })}
            </AppText>
          </Pressable>
        ) : null}
        {query.trim() && !exact ? (
          <Pressable
            onPress={startCreate}
            accessibilityRole="button"
            style={({ pressed }) => [styles.row, { backgroundColor: creating ? colors.primaryTint : pressed ? colors.elevated : 'transparent' }]}
          >
            <Ionicons name="create-outline" size={22} color={colors.primary} />
            <AppText variant="bodyStrong" color={colors.primary} style={{ flex: 1 }}>
              {t('food.simple.createNew', { name: searchName.trim() })}
            </AppText>
          </Pressable>
        ) : null}

        {!query.trim() && mine.length === 0 ? (
          <AppText color={colors.textSecondary} style={{ padding: spacing.sm }}>
            {t('food.simple.emptyFoods')}
          </AppText>
        ) : null}

        {mineShown.length > 0 && query.trim() ? (
          <SectionLabel text={t('food.simple.sectionMine')} />
        ) : null}
        {mineShown.map((f) => (
          <FoodRow key={f.id} title={f.name} subtitle={isUnknown(f) ? t('food.simple.unknownNutrition') : summaryOf(f.calories, f.proteinG)} favorite={f.isFavorite} selected={picked?.id === f.id} onPress={() => pickFood(f)} onLongPress={() => editFood(f)} />
        ))}

        {generic.length > 0 ? <SectionLabel text={t('food.simple.sectionDb')} /> : null}
        {generic.map((g) => (
          <FoodRow
            key={g.id}
            title={g.names[lang]}
            subtitle={(() => {
              const grams = hasQuantity(typed) ? gramsFor(g, typed) : null;
              return grams
                ? `${grams} ${t('common.units.g')} · ${summaryOf((g.per100g.kcal * grams) / 100, (g.per100g.protein * grams) / 100)}`
                : `${summaryOf(g.per100g.kcal, g.per100g.protein)} · 100 ${t('common.units.g')}`;
            })()}
            selected={picked?.id === GENERIC_PREFIX + g.id}
            onPress={() => pickGeneric(g)}
          />
        ))}

        {mineShown.length > 0 ? (
          <AppText variant="caption" color={colors.muted} style={{ padding: spacing.sm }}>
            {t('food.simple.editHint')}
          </AppText>
        ) : null}
      </Card>

      {creating ? (
        <Card style={{ marginTop: spacing.md, gap: spacing.md, borderColor: colors.primary }}>
          <AppText variant="bodyStrong">{t('food.simple.newFoodTitle', { name: searchName.trim() })}</AppText>
          <AppText variant="caption" color={nutritionKnown ? colors.textSecondary : colors.warning}>
            {t('food.simple.unknownHint')}
          </AppText>
          {kcalFromMacros !== null ? (
            <AppText variant="caption" color={colors.primary}>
              {t('food.simple.kcalFromMacros', { kcal: toDisplayEnergy(kcalFromMacros, eu), energyUnit: energyUnit(eu) })}
            </AppText>
          ) : null}
          <Row>
            <Field label={t('food.macros.calories')} value={macro.kcal} onChangeText={(v) => setMacro({ ...macro, kcal: v })} keyboardType="decimal-pad" suffix={energyUnit(eu)} style={{ flex: 1 }} error={m.kcal === null ? t('food.invalid') : null} />
            <Field label={t('food.macros.protein')} value={macro.p} onChangeText={(v) => setMacro({ ...macro, p: v })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={m.p === null ? t('food.invalid') : null} />
          </Row>
          <Row>
            <Field label={t('food.macros.carbs')} value={macro.c} onChangeText={(v) => setMacro({ ...macro, c: v })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={m.c === null ? t('food.invalid') : null} />
            <Field label={t('food.macros.fat')} value={macro.f} onChangeText={(v) => setMacro({ ...macro, f: v })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={m.f === null ? t('food.invalid') : null} />
          </Row>
        </Card>
      ) : null}

      {picked || creating ? (
        <Card style={{ marginTop: spacing.md, gap: spacing.md }}>
          {picked && isPer100g(picked) ? (
            <>
              {pickedGeneric ? (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                  {pickedGeneric.portions.map((p) => (
                    <Chip
                      key={p.key}
                      label={t('food.simple.portionChip', { portion: t(`common.portions.${p.key}`), grams: p.grams })}
                      selected={amount === p.grams}
                      onPress={() => setAmount(p.grams)}
                    />
                  ))}
                </View>
              ) : null}
              <Stepper label={t('food.simple.grams')} value={amount} min={5} max={2000} step={10} format={(v) => `${v} ${t('common.units.g')}`} onChange={setAmount} />
              {(() => {
                // "150 g = 3 piece": show the count when the grams are whole portions.
                const p = pickedGeneric?.portions.find((x) => amount % x.grams === 0 && amount / x.grams > 1);
                return p ? (
                  <AppText variant="caption" color={colors.textSecondary} style={{ textAlign: 'center' }}>
                    {t('food.simple.portionCount', { count: amount / p.grams, portion: t(`common.portions.${p.key}`) })}
                  </AppText>
                ) : null;
              })()}
            </>
          ) : (
            <Stepper
              label={t('food.simple.amount')}
              value={amount}
              min={0.5}
              max={20}
              step={0.5}
              format={(v) => t('food.simple.servings', { count: v })}
              onChange={setAmount}
            />
          )}
          {pickedUnknown ? (
            <>
              <Divider />
              <AppText color={colors.warning} style={{ textAlign: 'center' }}>
                {t('food.simple.unknownPicked')}
              </AppText>
              <Button label={t('food.simple.enterValues')} variant="secondary" onPress={() => editFood(picked!)} />
            </>
          ) : per ? (
            <>
              <Divider />
              <AppText variant="bodyStrong" style={{ textAlign: 'center' }}>
                {summaryOf(per.calories * servings, per.proteinG * servings)}
              </AppText>
              {pickedGeneric ? (
                <AppText variant="caption" color={colors.muted} style={{ textAlign: 'center' }}>
                  {t('food.simple.approx')}
                </AppText>
              ) : null}
            </>
          ) : null}
          <Button label={t('food.simple.addToDiary')} onPress={() => add()} loading={busy} disabled={creating ? !createValid : !picked || pickedUnknown} />
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = {
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },
};

function ScanButton({
  icon,
  label,
  onPress,
  busy,
  disabled,
}: {
  icon: 'barcode-outline' | 'camera-outline' | 'images-outline';
  label: string;
  onPress: () => void;
  busy?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled, busy: !!busy }}
      style={({ pressed }) => ({
        flex: 1,
        alignItems: 'center',
        gap: spacing.xs,
        paddingVertical: spacing.md,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: pressed ? colors.elevated : colors.surface,
        opacity: disabled && !busy ? 0.5 : 1,
      })}
    >
      {busy ? <ActivityIndicator color={colors.primary} /> : <Ionicons name={icon} size={26} color={colors.primary} />}
      <AppText variant="caption" numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.8} style={{ textAlign: 'center', paddingHorizontal: spacing.xs }}>
        {label}
      </AppText>
    </Pressable>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <AppText variant="label" color={colors.textSecondary} style={{ paddingHorizontal: spacing.sm, paddingTop: spacing.sm }}>
      {text}
    </AppText>
  );
}

function FoodRow({
  title,
  subtitle,
  favorite,
  selected,
  onPress,
  onLongPress,
}: {
  title: string;
  subtitle: string;
  favorite?: boolean;
  selected: boolean;
  onPress: () => void;
  onLongPress?: () => void;
}) {
  const t = useT();
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${title}. ${subtitle}`}
      accessibilityHint={onLongPress ? t('food.simple.editHint') : undefined}
      style={({ pressed }) => [styles.row, { backgroundColor: selected ? colors.primaryTint : pressed ? colors.elevated : 'transparent' }]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong" color={selected ? colors.primary : colors.text}>
          {favorite ? '★ ' : ''}
          {title}
        </AppText>
        <AppText variant="caption" color={colors.textSecondary}>
          {subtitle}
        </AppText>
      </View>
      <Ionicons name={selected ? 'checkmark-circle' : 'add-circle-outline'} size={24} color={selected ? colors.primary : colors.muted} />
    </Pressable>
  );
}
