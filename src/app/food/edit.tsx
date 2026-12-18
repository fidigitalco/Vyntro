import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { ScreenHeader } from '../../components/common';
import { AppText, Button, Chip, Field, Row, Screen } from '../../components/ui';
import { energyUnit, fromDisplayEnergy, parseDecimal, toDisplayEnergy } from '../../domain/units';
import { errorText, useT } from '../../i18n';
import { foodRepository } from '../../repositories/foodRepository';
import { useUnits } from '../../state/units';
import { colors, spacing } from '../../theme';

/** Create or edit a custom food (values per serving). */
export default function EditFood() {
  const t = useT();
  const db = useSQLiteContext();
  const { id } = useLocalSearchParams<{ id?: string }>();
  // Calories are stored in kcal; with kJ chosen, the field is shown and typed in kJ and converted on save.
  const eu = useUnits().energy;
  const [f, setF] = useState({ name: '', size: '100', unit: 'g', kcal: '', p: '', c: '', fat: '' });
  const [fav, setFav] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    foodRepository.getFood(db, id).then((food) => {
      if (!food) return;
      // A food saved without nutrition shows empty fields, not "0".
      const unknown = !food.calories && !food.proteinG && !food.carbsG && !food.fatG;
      const num = (n: number) => (unknown ? '' : String(n));
      setF({
        name: food.name,
        size: String(food.servingSize),
        unit: food.servingUnit,
        kcal: num(eu === 'kcal' ? food.calories : toDisplayEnergy(food.calories, eu)),
        p: num(food.proteinG),
        c: num(food.carbsG),
        fat: num(food.fatG),
      });
      setFav(food.isFavorite);
    });
    // Loaded once per food; a unit change while editing is not expected.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, id]);

  // Calories left empty but macros given: 4 kcal per g of protein and carbs, 9 per g of fat.
  const macrosGiven = [f.p, f.c, f.fat].some((x) => x.trim() !== '');
  const v = {
    size: parseDecimal(f.size, { min: 0.01, max: 5000 }),
    kcal: f.kcal.trim() ? parseDecimal(f.kcal, { min: 0, max: toDisplayEnergy(5000, eu) }) : 0,
    p: parseDecimal(f.p || '0', { min: 0, max: 500 }),
    c: parseDecimal(f.c || '0', { min: 0, max: 500 }),
    fat: parseDecimal(f.fat || '0', { min: 0, max: 500 }),
  };
  const macroKcal = (v.p ?? 0) * 4 + (v.c ?? 0) * 4 + (v.fat ?? 0) * 9;
  // Unknown nutrition is never saved as 0: calories or at least one macro must be entered.
  const nutritionKnown = f.kcal.trim() !== '' || macrosGiven;
  const typedKcal = v.kcal !== null ? fromDisplayEnergy(v.kcal, eu) : null;
  const kcal = f.kcal.trim() ? typedKcal : Math.round(macroKcal);
  const valid = f.name.trim().length > 0 && f.unit.trim().length > 0 && nutritionKnown && Object.values(v).every((x) => x !== null);
  const mismatch = typedKcal !== null && typedKcal > 0 && Math.abs(macroKcal - typedKcal) / typedKcal > 0.25;

  const save = async (thenLog = false) => {
    if (!valid) return;
    setBusy(true);
    const input = {
      name: f.name,
      servingSize: v.size!,
      servingUnit: f.unit,
      calories: kcal!,
      proteinG: v.p!,
      carbsG: v.c!,
      fatG: v.fat!,
      isFavorite: fav,
    };
    try {
      if (id) {
        await foodRepository.updateFood(db, id, input);
        router.back();
      } else {
        const created = await foodRepository.createFood(db, input);
        // Straight to the diary: pick the amount and the meal.
        if (thenLog) router.replace({ pathname: '/food/add', params: { food: created.id } });
        else router.back();
      }
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
      setBusy(false);
    }
  };

  const remove = () =>
    Alert.alert(t('food.edit.deleteTitle'), t('food.edit.deleteBody'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('common.actions.delete'),
        style: 'destructive',
        onPress: async () => {
          await foodRepository.deleteFood(db, id!);
          router.back();
        },
      },
    ]);

  return (
    <Screen>
      <ScreenHeader title={id ? t('food.edit.titleEdit') : t('food.edit.titleNew')} />
      <View style={{ gap: spacing.md }}>
        <Field label={t('food.name')} value={f.name} onChangeText={(x) => setF({ ...f, name: x })} maxLength={80} placeholder={t('food.edit.namePlaceholder')} />
        <Row>
          <Field label={t('food.edit.servingSize')} value={f.size} onChangeText={(x) => setF({ ...f, size: x })} keyboardType="decimal-pad" style={{ flex: 1 }} error={v.size === null ? t('food.invalid') : null} />
          <Field label={t('food.edit.unit')} value={f.unit} onChangeText={(x) => setF({ ...f, unit: x })} maxLength={20} style={{ flex: 1 }} placeholder={t('food.edit.unitPlaceholder')} />
        </Row>
        <AppText variant="caption" color={colors.textSecondary}>
          {t('food.edit.perServing')}
        </AppText>
        <Row>
          <Field label={t('food.macros.calories')} value={f.kcal} onChangeText={(x) => setF({ ...f, kcal: x })} keyboardType="decimal-pad" suffix={energyUnit(eu)} style={{ flex: 1 }} error={v.kcal === null ? t('food.invalid') : null} />
          <Field label={t('food.macros.protein')} value={f.p} onChangeText={(x) => setF({ ...f, p: x })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={v.p === null ? t('food.invalid') : null} />
        </Row>
        <Row>
          <Field label={t('food.macros.carbs')} value={f.c} onChangeText={(x) => setF({ ...f, c: x })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={v.c === null ? t('food.invalid') : null} />
          <Field label={t('food.macros.fat')} value={f.fat} onChangeText={(x) => setF({ ...f, fat: x })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={v.fat === null ? t('food.invalid') : null} />
        </Row>
        {mismatch ? (
          <AppText variant="caption" color={colors.warning}>
            {t('food.edit.mismatch', { kcal: toDisplayEnergy(macroKcal, eu), energyUnit: energyUnit(eu) })}
          </AppText>
        ) : null}
        <Chip label={fav ? t('food.edit.favorite') : t('food.edit.addToFavorites')} selected={fav} onPress={() => setFav(!fav)} />
        {!nutritionKnown ? (
          <AppText variant="caption" color={colors.warning}>
            {t('food.edit.needNutrition')}
          </AppText>
        ) : !f.kcal.trim() ? (
          <AppText variant="caption" color={colors.primary}>
            {t('food.simple.kcalFromMacros', { kcal: toDisplayEnergy(macroKcal, eu), energyUnit: energyUnit(eu) })}
          </AppText>
        ) : null}
        {id ? (
          <Button label={t('food.edit.save')} onPress={() => save()} disabled={!valid} loading={busy} />
        ) : (
          <>
            <Button label={t('food.edit.saveAndLog')} onPress={() => save(true)} disabled={!valid} loading={busy} />
            <Button label={t('food.edit.saveOnly')} variant="secondary" onPress={() => save()} disabled={!valid || busy} />
          </>
        )}
        {id ? <Button label={t('food.edit.delete')} variant="danger" onPress={remove} /> : null}
      </View>
    </Screen>
  );
}
