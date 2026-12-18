import { useSQLiteContext } from 'expo-sqlite';
import type { ReactNode } from 'react';
import { Alert, View } from 'react-native';
import { ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Row, Screen, SectionHeader, SegmentedControl } from '../../components/ui';
import type { UnitSystem } from '../../domain/models';
import { distanceUnit, energyUnit, presetOf, UNIT_PRESETS, unitsSummary, waterUnit, weightUnit, type Units } from '../../domain/units';
import { errorText, useT } from '../../i18n';
import { applyUnitPreset, setUnit, useUnits } from '../../state/units';
import { colors, spacing } from '../../theme';

/** Settings → Units: a Metric/Imperial preset, or a unit per metric. Stored values never change, only how they are shown. */
export default function UnitsSettings() {
  const t = useT();
  const db = useSQLiteContext();
  const units = useUnits();
  const preset = presetOf(units);

  const safe = (p: Promise<unknown>) => p.catch((e) => Alert.alert(t('common.status.couldNotSave'), errorText(e, t)));
  const change = <K extends keyof Units>(metric: K) => (value: Units[K]) => safe(setUnit(db, metric, value));

  const presetButton = (system: UnitSystem) => (
    <View style={{ flex: 1, gap: spacing.xs }}>
      <Button
        label={t(`profile.unitsSettings.${system}`)}
        variant={preset === system ? 'primary' : 'secondary'}
        onPress={() => safe(applyUnitPreset(db, system))}
      />
      <AppText variant="caption" color={colors.muted} style={{ textAlign: 'center' }}>
        {unitsSummary(UNIT_PRESETS[system])}
      </AppText>
    </View>
  );

  const row = (label: string, control: ReactNode, hint?: string) => (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="label" color={colors.textSecondary}>
        {label}
      </AppText>
      {control}
      {hint ? (
        <AppText variant="caption" color={colors.muted}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );

  return (
    <Screen>
      <ScreenHeader title={t('profile.units')} subtitle={t('profile.unitsSettings.subtitle')} />

      <SectionHeader title={t('profile.unitsSettings.presets')} />
      <Card>
        <Row style={{ gap: spacing.md, alignItems: 'flex-start' }}>
          {presetButton('metric')}
          {presetButton('imperial')}
        </Row>
      </Card>

      <Card style={{ marginTop: spacing.md, gap: spacing.lg }}>
        {row(
          t('profile.unitsSettings.weight'),
          <SegmentedControl<Units['weight']>
            accessibilityLabel={t('profile.unitsSettings.weight')}
            value={units.weight}
            onChange={change('weight')}
            options={[
              { value: 'kg', label: weightUnit('kg') },
              { value: 'lb', label: weightUnit('lb') },
            ]}
          />,
        )}
        {row(
          t('profile.unitsSettings.length'),
          <SegmentedControl<Units['length']>
            accessibilityLabel={t('profile.unitsSettings.length')}
            value={units.length}
            onChange={change('length')}
            options={[
              { value: 'cm', label: t('common.units.cm') },
              { value: 'in', label: t('profile.unitsSettings.ftIn') },
            ]}
          />,
        )}
        {row(
          t('profile.unitsSettings.distance'),
          <SegmentedControl<Units['distance']>
            accessibilityLabel={t('profile.unitsSettings.distance')}
            value={units.distance}
            onChange={change('distance')}
            options={[
              { value: 'km', label: distanceUnit('km') },
              { value: 'mi', label: distanceUnit('mi') },
            ]}
          />,
        )}
        {row(
          t('profile.unitsSettings.water'),
          <SegmentedControl<Units['water']>
            accessibilityLabel={t('profile.unitsSettings.water')}
            value={units.water}
            onChange={change('water')}
            options={[
              { value: 'ml', label: waterUnit('ml') },
              { value: 'l', label: waterUnit('l') },
              { value: 'floz', label: waterUnit('floz') },
            ]}
          />,
        )}
        {row(
          t('profile.unitsSettings.energy'),
          <SegmentedControl<Units['energy']>
            accessibilityLabel={t('profile.unitsSettings.energy')}
            value={units.energy}
            onChange={change('energy')}
            options={[
              { value: 'kcal', label: energyUnit('kcal') },
              { value: 'kj', label: energyUnit('kj') },
            ]}
          />,
          t('profile.unitsSettings.energyHint'),
        )}
      </Card>
    </Screen>
  );
}
