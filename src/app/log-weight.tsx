import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { Alert, View } from 'react-native';
import { ScreenHeader } from '../components/common';
import { AppText, Button, Field, Screen } from '../components/ui';
import { fromDisplayWeight, parseDecimal, toDisplayWeight, weightUnit } from '../domain/units';
import { MAX_BODY_WEIGHT_KG, MIN_BODY_WEIGHT_KG } from '../repositories/bodyWeightRepository';
import { useProfileStore } from '../state/profileStore';
import { useUnits } from '../state/units';
import { errorText, useT } from '../i18n';
import { colors, spacing } from '../theme';

export default function LogWeight() {
  const db = useSQLiteContext();
  const t = useT();
  const { latestWeight, logWeight } = useProfileStore();
  const units = useUnits().weight;
  const [text, setText] = useState(latestWeight ? String(toDisplayWeight(latestWeight.weightKg, units)) : '');
  const [saving, setSaving] = useState(false);

  const min = toDisplayWeight(MIN_BODY_WEIGHT_KG, units);
  const max = toDisplayWeight(MAX_BODY_WEIGHT_KG, units);
  const value = parseDecimal(text, { min, max });
  const error = text && value === null ? t('logWeight.errorRange', { min, max, unit: weightUnit(units) }) : null;

  const submit = async () => {
    if (value === null) return;
    setSaving(true);
    try {
      await logWeight(db, Math.round(fromDisplayWeight(value, units) * 100) / 100);
      router.back();
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
      setSaving(false);
    }
  };

  return (
    <Screen>
      <ScreenHeader title={t('layout.logWeightTitle')} />
      <View style={{ gap: spacing.lg }}>
        <Field
          label={t('logWeight.todaysWeight')}
          value={text}
          onChangeText={setText}
          keyboardType="decimal-pad"
          suffix={weightUnit(units)}
          error={error}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={submit}
        />
        <AppText variant="caption" color={colors.muted}>
          {t('logWeight.note')}
        </AppText>
        <Button label={t('common.actions.save')} onPress={submit} disabled={value === null} loading={saving} />
      </View>
    </Screen>
  );
}
