import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { ScreenHeader } from '../../components/common';
import { AppText, Button, Chip, Field, Row, Screen } from '../../components/ui';
import { parseDecimal } from '../../domain/units';
import { errorText, useT } from '../../i18n';
import { foodRepository } from '../../repositories/foodRepository';
import { colors, spacing } from '../../theme';

/** Create or edit a custom food (values per serving). */
export default function EditFood() {
  const t = useT();
  const db = useSQLiteContext();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [f, setF] = useState({ name: '', size: '100', unit: 'g', kcal: '', p: '', c: '', fat: '' });
  const [fav, setFav] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    foodRepository.getFood(db, id).then((food) => {
      if (!food) return;
      setF({
        name: food.name,
        size: String(food.servingSize),
        unit: food.servingUnit,
        kcal: String(food.calories),
        p: String(food.proteinG),
        c: String(food.carbsG),
        fat: String(food.fatG),
      });
      setFav(food.isFavorite);
    });
  }, [db, id]);

  const v = {
    size: parseDecimal(f.size, { min: 0.01, max: 5000 }),
    kcal: parseDecimal(f.kcal || '0', { min: 0, max: 5000 }),
    p: parseDecimal(f.p || '0', { min: 0, max: 500 }),
    c: parseDecimal(f.c || '0', { min: 0, max: 500 }),
    fat: parseDecimal(f.fat || '0', { min: 0, max: 500 }),
  };
  const valid = f.name.trim().length > 0 && f.unit.trim().length > 0 && Object.values(v).every((x) => x !== null);
  const macroKcal = (v.p ?? 0) * 4 + (v.c ?? 0) * 4 + (v.fat ?? 0) * 9;
  const mismatch = v.kcal !== null && v.kcal > 0 && Math.abs(macroKcal - v.kcal) / v.kcal > 0.25;

  const save = async () => {
    if (!valid) return;
    setBusy(true);
    const input = {
      name: f.name,
      servingSize: v.size!,
      servingUnit: f.unit,
      calories: v.kcal!,
      proteinG: v.p!,
      carbsG: v.c!,
      fatG: v.fat!,
      isFavorite: fav,
    };
    try {
      if (id) await foodRepository.updateFood(db, id, input);
      else await foodRepository.createFood(db, input);
      router.back();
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
          <Field label={t('food.macros.calories')} value={f.kcal} onChangeText={(x) => setF({ ...f, kcal: x })} keyboardType="decimal-pad" suffix={t('common.units.kcal')} style={{ flex: 1 }} error={v.kcal === null ? t('food.invalid') : null} />
          <Field label={t('food.macros.protein')} value={f.p} onChangeText={(x) => setF({ ...f, p: x })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={v.p === null ? t('food.invalid') : null} />
        </Row>
        <Row>
          <Field label={t('food.macros.carbs')} value={f.c} onChangeText={(x) => setF({ ...f, c: x })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={v.c === null ? t('food.invalid') : null} />
          <Field label={t('food.macros.fat')} value={f.fat} onChangeText={(x) => setF({ ...f, fat: x })} keyboardType="decimal-pad" suffix={t('common.units.g')} style={{ flex: 1 }} error={v.fat === null ? t('food.invalid') : null} />
        </Row>
        {mismatch ? (
          <AppText variant="caption" color={colors.warning}>
            {t('food.edit.mismatch', { kcal: Math.round(macroKcal) })}
          </AppText>
        ) : null}
        <Chip label={fav ? t('food.edit.favorite') : t('food.edit.addToFavorites')} selected={fav} onPress={() => setFav(!fav)} />
        <Button label={t('food.edit.save')} onPress={save} disabled={!valid} loading={busy} />
        {id ? <Button label={t('food.edit.delete')} variant="danger" onPress={remove} /> : null}
      </View>
    </Screen>
  );
}
