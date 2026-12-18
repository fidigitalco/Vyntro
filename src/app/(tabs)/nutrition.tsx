import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { BarChart } from '../../components/charts';
import { IconButton, ListRow } from '../../components/common';
import { AppText, Button, Card, ProgressBar, Row, Screen, SectionHeader } from '../../components/ui';
import { mealLabel } from '../../domain/labels';
import type { Food, FoodEntry, Meal } from '../../domain/models';
import { useT } from '../../i18n';
import { addDays, dayLabel, localDay } from '../../lib/dates';
import { effectiveTargets } from '../../domain/nutritionTargets';
import { foodRepository, sumEntries, type DayTotals } from '../../repositories/foodRepository';
import { WaterCard } from '../../components/WaterCard';
import { useProfileStore } from '../../state/profileStore';
import { useUnits } from '../../state/units';
import { energyUnit, toDisplayEnergy } from '../../domain/units';
import { colors, spacing } from '../../theme';

const MEALS: Meal[] = ['breakfast', 'lunch', 'dinner', 'snacks'];
const fmt = (n: number) => (Math.round(n * 10) / 10).toString();
/** An entry's macro: '?' when unknown, never 0. */
const fmtMacro = (n: number | null) => (n === null ? '?' : fmt(n));

export default function Nutrition() {
  const t = useT();
  const db = useSQLiteContext();
  const profile = useProfileStore((s) => s.profile);
  const eu = useUnits().energy;
  const [day, setDay] = useState(localDay());
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [week, setWeek] = useState<DayTotals[]>([]);
  const [foods, setFoods] = useState<Record<string, Food>>({});

  const load = useCallback(async () => {
    const [e, w] = await Promise.all([foodRepository.entriesForDay(db, day), foodRepository.dailyTotals(db, addDays(day, -6), day)]);
    setEntries(e);
    setWeek(w);
    const saved = await foodRepository.foodsByIds(db, e.map((x) => x.foodId).filter((x): x is string => !!x));
    setFoods(Object.fromEntries(saved.map((f) => [f.id, f])));
  }, [db, day]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  if (!profile) return null;
  const totals = sumEntries(entries);
  // Carbs and fat targets follow from the calorie target when not set by hand.
  const targets = effectiveTargets(profile);
  const today = localDay();

  /** What was eaten, in the food's own terms: grams for database foods, else its serving unit. */
  const amountOf = (e: FoodEntry) => {
    const f = e.foodId ? foods[e.foodId] : undefined;
    if (!f) return t('nutrition.servingsAmount', { count: fmt(e.servings) });
    return `${fmt(e.servings * f.servingSize)} ${f.servingUnit === 'g' ? t('common.units.g') : f.servingUnit}`;
  };

  // Tapping an entry shows everything it adds to the day.
  const showEntry = (e: FoodEntry) =>
    Alert.alert(
      e.name,
      t('nutrition.entryDetail', {
        amount: amountOf(e),
        kcal: toDisplayEnergy(e.calories, eu),
        energyUnit: energyUnit(eu),
        p: fmtMacro(e.proteinG),
        c: fmtMacro(e.carbsG),
        f: fmtMacro(e.fatG),
      }),
      [
        { text: t('common.actions.delete'), style: 'destructive', onPress: () => foodRepository.deleteEntry(db, e.id).then(load) },
        { text: t('common.actions.close'), style: 'cancel' },
      ],
    );

  const copyPrevious = async () => {
    const n = await foodRepository.copyDay(db, addDays(day, -1), day).catch(() => 0);
    if (n === 0) Alert.alert(t('nutrition.nothingToCopy'));
    load();
  };

  // A total with an unknown part is a minimum: "45+ g".
  const plus = (m: 'protein' | 'carbs' | 'fat') => (totals.incomplete.includes(m) ? '+' : '');
  const macros: { key: 'carbs' | 'fat'; name: string; value: number; target: number | null; unit: string }[] = [
    { key: 'carbs', name: t('food.macros.carbs'), value: totals.carbsG, target: targets.carbsG, unit: t('common.units.g') },
    { key: 'fat', name: t('food.macros.fat'), value: totals.fatG, target: targets.fatG, unit: t('common.units.g') },
  ];

  const weekBars = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(day, i - 6);
    const dt = week.find((w) => w.day === d);
    return { label: d.slice(8), value: Math.round(dt?.proteinG ?? 0), target: profile.proteinTargetG };
  });
  const daysHit = profile.proteinTargetG ? week.filter((w) => w.proteinG >= profile.proteinTargetG!).length : 0;

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between', marginTop: spacing.sm }}>
        <AppText variant="title" accessibilityRole="header">
          {t('nutrition.title')}
        </AppText>
      </Row>
      <Row style={{ justifyContent: 'space-between', marginTop: spacing.sm }}>
        <IconButton icon="chevron-back" label={t('nutrition.previousDay')} onPress={() => setDay(addDays(day, -1))} />
        <Pressable onPress={() => setDay(today)} accessibilityRole="button" accessibilityLabel={t('nutrition.dayA11y', { day: dayLabel(day) })}>
          <AppText variant="bodyStrong">{dayLabel(day)}</AppText>
        </Pressable>
        <IconButton icon="chevron-forward" label={t('nutrition.nextDay')} onPress={() => setDay(addDays(day, 1))} disabled={day >= today} />
      </Row>

      <SectionHeader title={t('nutrition.dailyGoal')} />
      <Card style={{ gap: spacing.md }}>
        {profile.calorieTarget ? (
          <View style={{ gap: spacing.sm }}>
            <Row style={{ alignItems: 'baseline', gap: spacing.xs, flexWrap: 'wrap' }}>
              <AppText variant="metric" color={totals.calories > profile.calorieTarget ? colors.warning : colors.primary}>
                {toDisplayEnergy(Math.abs(profile.calorieTarget - totals.calories), eu)} {energyUnit(eu)}
              </AppText>
              <AppText color={colors.textSecondary}>
                {totals.calories > profile.calorieTarget
                  ? t('nutrition.kcalOver', { eaten: toDisplayEnergy(totals.calories, eu), target: toDisplayEnergy(profile.calorieTarget, eu), energyUnit: energyUnit(eu) })
                  : t('nutrition.kcalLeft', { eaten: toDisplayEnergy(totals.calories, eu), target: toDisplayEnergy(profile.calorieTarget, eu), energyUnit: energyUnit(eu) })}
              </AppText>
            </Row>
            <ProgressBar value={totals.calories} max={profile.calorieTarget} label={t('nutrition.macroProgress', { label: t('food.macros.calories') })} />
          </View>
        ) : null}
        {profile.proteinTargetG ? (
          <View style={{ gap: spacing.xs }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <AppText variant="label" color={colors.textSecondary}>
                {t('food.macros.protein')}
              </AppText>
              <AppText variant="bodyStrong">
                {Math.round(totals.proteinG)}
                {plus('protein')} / {profile.proteinTargetG} {t('common.units.g')}
              </AppText>
            </Row>
            <ProgressBar value={totals.proteinG} max={profile.proteinTargetG} color={colors.secondary} label={t('nutrition.proteinProgress')} />
          </View>
        ) : null}
        {!profile.calorieTarget && !profile.proteinTargetG ? (
          <AppText color={colors.textSecondary}>{t('nutrition.noProteinTarget')}</AppText>
        ) : null}
      </Card>

      <Button
        label={t('food.simple.addFood')}
        onPress={() => router.push({ pathname: '/food/add', params: { day } })}
        style={{ marginTop: spacing.lg }}
      />
      <Row style={{ gap: spacing.sm, marginTop: spacing.sm, alignItems: 'stretch' }}>
        {entries.length === 0 ? (
          <Button label={t('nutrition.copyPrevious')} variant="secondary" style={{ flex: 1 }} onPress={copyPrevious} />
        ) : null}
        <Button label={t('nutrition.myFoods')} variant="secondary" style={{ flex: 1 }} onPress={() => router.push('/food/foods')} />
      </Row>

      <SectionHeader title={t('nutrition.diary')} />
      <Card>
        {entries.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('food.simple.emptyDay')}</AppText>
        ) : (
          MEALS.filter((meal) => entries.some((e) => e.meal === meal)).map((meal, mi) => {
            const items = entries.filter((e) => e.meal === meal);
            const mt = sumEntries(items);
            return (
              <View key={meal} style={{ marginTop: mi > 0 ? spacing.md : 0 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <AppText variant="label" color={colors.primary}>
                    {mealLabel(meal)}
                  </AppText>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {t('nutrition.mealSummary', { kcal: toDisplayEnergy(mt.calories, eu), energyUnit: energyUnit(eu), protein: fmt(mt.proteinG) })}
                  </AppText>
                </Row>
                {items.map((e) => (
                  <ListRow
                    key={e.id}
                    title={e.name}
                    subtitle={
                      e.calories === 0 && !e.proteinG && !e.carbsG && !e.fatG
                        ? t('food.simple.noNutrition')
                        : t('nutrition.entrySubtitle', {
                            amount: amountOf(e),
                            kcal: toDisplayEnergy(e.calories, eu),
                            energyUnit: energyUnit(eu),
                            p: fmtMacro(e.proteinG),
                            c: fmtMacro(e.carbsG),
                            f: fmtMacro(e.fatG),
                          })
                    }
                    onPress={() => showEntry(e)}
                    right={<View />}
                  />
                ))}
              </View>
            );
          })
        )}
      </Card>

      <SectionHeader title={t('nutrition.totals')} subtitle={t('nutrition.totalsSubtitle')} />
      <Card style={{ gap: spacing.lg }}>
        {macros.map((m) => (
          <View key={m.key} style={{ gap: spacing.sm }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <AppText variant="label" color={colors.textSecondary}>
                {m.name}
              </AppText>
              <AppText variant="bodyStrong">
                {Math.round(m.value)}
                {plus(m.key)}
                {m.target ? ` / ${m.target}` : ''} {m.unit}
              </AppText>
            </Row>
            {m.target ? <ProgressBar value={m.value} max={m.target} color={colors.secondary} label={t('nutrition.macroProgress', { label: m.name })} /> : null}
          </View>
        ))}
        {totals.incomplete.length ? (
          <AppText variant="caption" color={colors.muted}>
            {t('nutrition.incomplete', { macros: totals.incomplete.map((m) => t(`food.macros.${m}`).toLowerCase()).join(', ') })}
          </AppText>
        ) : null}
      </Card>

      <View style={{ marginTop: spacing.md }}>
        <WaterCard key={day} day={day} />
      </View>

      <SectionHeader
        title={t('nutrition.proteinWeek')}
        subtitle={profile.proteinTargetG ? t('nutrition.targetReached', { count: daysHit }) : undefined}
      />
      <Card>
        <BarChart
          bars={weekBars.map((b) => ({
            label: b.label,
            value: b.value,
            color: b.target && b.value >= b.target ? colors.primary : colors.secondary,
          }))}
          accessibilityLabel={t('nutrition.proteinChart')}
        />
      </Card>

    </Screen>
  );
}
