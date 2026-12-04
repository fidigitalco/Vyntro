import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { LineChart } from '../components/charts';
import { IconButton, ProGate, ScreenHeader } from '../components/common';
import { AppText, Button, Card, Chip, Divider, Field, Row, Screen, SectionHeader } from '../components/ui';
import { measurementLabel } from '../domain/labels';
import { canAdd } from '../domain/pro';
import { MEASUREMENT_SITES, type MeasurementSite } from '../domain/models';
import { fromDisplayMeasurement, lengthUnit, measurementUnit, parseDecimal, toDisplayMeasurement } from '../domain/units';
import { errorText, formatDay, useT } from '../i18n';
import { localDay } from '../lib/dates';
import { measurementRange, measurementRepository } from '../repositories/measurementRepository';
import { useProfileStore } from '../state/profileStore';
import { useProStore } from '../state/proStore';
import { colors, spacing } from '../theme';

type DayValues = { day: string; values: Partial<Record<MeasurementSite, number>> };

export default function Measurements() {
  const t = useT();
  const db = useSQLiteContext();
  const units = useProfileStore((s) => s.profile?.unitSystem ?? 'metric');
  const isPro = useProStore((s) => s.isPro);
  const dayLimit = useProStore((s) => s.limits.measurementDays);
  const [days, setDays] = useState<DayValues[]>([]);
  const [form, setForm] = useState<Partial<Record<MeasurementSite, string>>>({});
  const [saving, setSaving] = useState(false);
  const [compare, setCompare] = useState<[string | null, string | null]>([null, null]);
  const [chartSite, setChartSite] = useState<MeasurementSite>('waist');
  const u = lengthUnit(units);

  const load = useCallback(async () => {
    const d = await measurementRepository.byDay(db);
    setDays(d);
    if (d.length >= 2) setCompare([d[d.length - 1].day, d[0].day]);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const rangeOf = (site: MeasurementSite) => measurementRange(site).map((x) => toDisplayMeasurement(site, x, units)) as [number, number];
  const parsed = Object.fromEntries(
    Object.entries(form)
      .filter(([, v]) => v && v.trim())
      .map(([k, v]) => {
        const [min, max] = rangeOf(k as MeasurementSite);
        return [k, parseDecimal(v!, { min, max })];
      }),
  ) as Partial<Record<MeasurementSite, number | null>>;
  const invalid = Object.values(parsed).some((v) => v === null);
  const hasAny = Object.keys(parsed).length > 0;
  // Re-logging today replaces today's values, so it never counts as a new day.
  const loggedToday = days.some((d) => d.day === localDay());
  const atLimit = !loggedToday && !canAdd(days.length, dayLimit);

  const save = async () => {
    if (invalid || !hasAny) return;
    if (atLimit) return router.push('/pro');
    setSaving(true);
    try {
      const values = Object.fromEntries(Object.entries(parsed).map(([k, v]) => [k, fromDisplayMeasurement(k, v!, units)]));
      await measurementRepository.saveDay(db, localDay(), values);
      setForm({});
      await load();
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
    } finally {
      setSaving(false);
    }
  };

  const removeDay = (day: string) =>
    Alert.alert(t('measurements.deleteConfirm', { date: formatDay(day) }), undefined, [
      { text: t('common.actions.cancel'), style: 'cancel' },
      { text: t('common.actions.delete'), style: 'destructive', onPress: async () => { await measurementRepository.removeDay(db, day); load(); } },
    ]);

  const a = days.find((d) => d.day === compare[0]);
  const b = days.find((d) => d.day === compare[1]);
  const chartPoints = [...days]
    .reverse()
    .filter((d) => d.values[chartSite] !== undefined)
    .map((d) => ({ x: Date.parse(d.day), y: toDisplayMeasurement(chartSite, d.values[chartSite]!, units) }));

  return (
    <Screen>
      <ScreenHeader title={t('measurements.title')} subtitle={t('measurements.subtitle')} />

      <Card style={{ gap: spacing.md }}>
        <AppText variant="bodyStrong">{t('measurements.logToday')}</AppText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
          {MEASUREMENT_SITES.map((s) => (
            <Field
              key={s}
              label={measurementLabel(s)}
              value={form[s] ?? ''}
              onChangeText={(v) => setForm({ ...form, [s]: v })}
              keyboardType="decimal-pad"
              suffix={measurementUnit(s, units)}
              error={parsed[s] === null ? rangeOf(s).join('–') : null}
              style={{ width: '46%' }}
            />
          ))}
        </View>
        <AppText variant="caption" color={colors.muted}>
          {t('measurements.fillHint')}
        </AppText>
        <Button label={t('measurements.save')} onPress={save} disabled={invalid || !hasAny || atLimit} loading={saving} />
      </Card>
      {atLimit ? (
        <View style={{ marginTop: spacing.md }}>
          <ProGate title={t('measurements.limitTitle')} description={t('measurements.limitBody', { limit: dayLimit })} />
        </View>
      ) : null}

      <SectionHeader
        title={t('measurements.history')}
        subtitle={
          isPro ? t('measurements.historyCount', { count: days.length }) : t('measurements.freeCount', { count: days.length, limit: dayLimit })
        }
      />
      <Card>
        {days.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('measurements.empty')}</AppText>
        ) : (
          days.map((d, i) => (
            <View key={d.day}>
              {i > 0 ? <Divider /> : null}
              <Row style={{ justifyContent: 'space-between' }}>
                <AppText variant="bodyStrong">{formatDay(d.day)}</AppText>
                <IconButton icon="trash-outline" label={t('measurements.deleteDay', { date: formatDay(d.day) })} color={colors.muted} onPress={() => removeDay(d.day)} />
              </Row>
              <AppText color={colors.textSecondary}>
                {MEASUREMENT_SITES.filter((s) => d.values[s] !== undefined)
                  .map((s) => t('measurements.siteValue', { site: measurementLabel(s), value: toDisplayMeasurement(s, d.values[s]!, units) }))
                  .join(' · ')}
              </AppText>
            </View>
          ))
        )}
      </Card>

      <SectionHeader title={t('measurements.compareTitle')} />
      {!isPro ? (
        <ProGate title={t('measurements.gateTitle')} description={t('measurements.gateDescription')} />
      ) : days.length < 2 ? (
        <Card>
          <AppText color={colors.textSecondary}>{t('measurements.needTwo')}</AppText>
        </Card>
      ) : (
        <View style={{ gap: spacing.md }}>
          <Card style={{ gap: spacing.sm }}>
            {(['from', 'to'] as const).map((which, idx) => (
              <View key={which} style={{ gap: spacing.xs }}>
                <AppText variant="caption" color={colors.textSecondary}>
                  {t(`measurements.${which}`)}
                </AppText>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                  {days.slice(0, 12).map((d) => (
                    <Chip
                      key={d.day}
                      label={formatDay(d.day, { month: 'short', day: 'numeric' })}
                      selected={compare[idx] === d.day}
                      onPress={() => setCompare(idx === 0 ? [d.day, compare[1]] : [compare[0], d.day])}
                    />
                  ))}
                </View>
              </View>
            ))}
            <Divider />
            {a && b
              ? MEASUREMENT_SITES.filter((s) => a.values[s] !== undefined || b.values[s] !== undefined).map((s) => {
                  const va = a.values[s];
                  const vb = b.values[s];
                  const diff = va !== undefined && vb !== undefined ? toDisplayMeasurement(s, vb, units) - toDisplayMeasurement(s, va, units) : null;
                  return (
                    <Row key={s} style={{ justifyContent: 'space-between' }}>
                      <AppText color={colors.textSecondary}>{measurementLabel(s)}</AppText>
                      <AppText>
                        {va !== undefined ? toDisplayMeasurement(s, va, units) : '—'} → {vb !== undefined ? toDisplayMeasurement(s, vb, units) : '—'} {measurementUnit(s, units)}
                        {diff !== null ? `  (${diff > 0 ? '+' : ''}${diff.toFixed(1)})` : ''}
                      </AppText>
                    </Row>
                  );
                })
              : null}
          </Card>
          <Card style={{ gap: spacing.sm }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
              {MEASUREMENT_SITES.map((s) => (
                <Chip key={s} label={measurementLabel(s)} selected={chartSite === s} onPress={() => setChartSite(s)} />
              ))}
            </View>
            <LineChart points={chartPoints} unit={` ${u}`} accessibilityLabel={t('measurements.trend', { site: measurementLabel(chartSite) })} />
          </Card>
        </View>
      )}
    </Screen>
  );
}
