import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Linking, Switch, View } from 'react-native';
import { ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Divider, Row, Screen, SectionHeader, tapHaptic } from '../../components/ui';
import { DEFAULT_HEALTH_SETTINGS, type HealthSettings } from '../../domain/healthSync';
import { errorText, formatDateTime, useT } from '../../i18n';
import { health } from '../../services/health';
import { getHealthSettings, importWeights, setHealthSettings } from '../../services/healthSync';
import { useProfileStore } from '../../state/profileStore';
import { colors, spacing } from '../../theme';

export default function HealthSettingsScreen() {
  const t = useT();
  const db = useSQLiteContext();
  const reloadProfile = useProfileStore((s) => s.load);
  const [s, setS] = useState<HealthSettings>(DEFAULT_HEALTH_SETTINGS);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getHealthSettings(db).then(setS);
  }, [db]);

  const save = async (next: HealthSettings) => {
    setS(next);
    await setHealthSettings(db, next);
  };

  const enable = async (on: boolean) => {
    tapHaptic();
    if (!on) return save({ ...s, enabled: false });
    setBusy(true);
    try {
      await health.requestAccess();
      const next = { ...s, enabled: true };
      await save(next);
      const n = await importWeights(db, { full: true });
      if (n > 0) await reloadProfile(db);
      Alert.alert(
        t('health.alerts.connectedTitle'),
        `${n > 0 ? t('health.alerts.importedDays', { count: n }) : ''}${t('health.alerts.manageAccess')}`,
      );
    } catch (e) {
      Alert.alert(t('health.alerts.couldNotConnect'), errorText(e, t));
    } finally {
      setBusy(false);
    }
  };

  const importNow = async () => {
    setBusy(true);
    try {
      const n = await importWeights(db, { full: true });
      if (n > 0) await reloadProfile(db);
      setS(await getHealthSettings(db));
      Alert.alert(
        t('health.alerts.importFinished'),
        n > 0 ? t('health.alerts.importedNewDays', { count: n }) : t('health.alerts.noNewWeighIns'),
      );
    } catch (e) {
      Alert.alert(t('health.alerts.importFailed'), errorText(e, t));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <ScreenHeader title={health.platformName} subtitle={t('health.subtitle')} />

      {!health.available ? (
        <Card>
          <AppText color={colors.textSecondary}>{health.unavailableReason ? t(health.unavailableReason) : null}</AppText>
        </Card>
      ) : (
        <>
          <Card style={{ gap: spacing.md }}>
            <ToggleRow
              title={t('health.connect', { platform: health.platformName })}
              desc={t('health.connectDescription')}
              value={s.enabled}
              onChange={enable}
              disabled={busy}
            />
          </Card>

          {s.enabled ? (
            <>
              <SectionHeader title={t('health.whatToSync')} />
              <Card style={{ gap: spacing.md }}>
                <ToggleRow
                  title={t('health.saveWorkouts.title')}
                  desc={t('health.saveWorkouts.description')}
                  value={s.writeWorkouts}
                  onChange={(v) => save({ ...s, writeWorkouts: v })}
                />
                <Divider />
                <ToggleRow
                  title={t('health.saveWeight.title')}
                  desc={t('health.saveWeight.description')}
                  value={s.writeWeight}
                  onChange={(v) => save({ ...s, writeWeight: v })}
                />
                <Divider />
                <ToggleRow
                  title={t('health.readWeight.title')}
                  desc={t('health.readWeight.description')}
                  value={s.readWeight}
                  onChange={(v) => save({ ...s, readWeight: v })}
                />
              </Card>

              {s.readWeight ? (
                <Card style={{ gap: spacing.sm, marginTop: spacing.md }}>
                  <Button label={t('health.importNow')} variant="secondary" onPress={importNow} loading={busy} />
                  <AppText variant="caption" color={colors.muted}>
                    {s.lastImportAt
                      ? t('health.lastImport', {
                          date: formatDateTime(s.lastImportAt, {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          }),
                        })
                      : t('health.notImported')}{' '}
                    {t('health.checkedOnOpen')}
                  </AppText>
                </Card>
              ) : null}
            </>
          ) : null}

          <SectionHeader title={t('health.privacySection')} />
          <Card style={{ gap: spacing.sm }}>
            <AppText variant="caption" color={colors.textSecondary}>
              {t('health.privacyText')}
            </AppText>
            <Button
              label={t('health.openHealthSettings')}
              variant="ghost"
              onPress={() => Linking.openURL('x-apple-health://').catch(() => {})}
            />
          </Card>
        </>
      )}
    </Screen>
  );
}

function ToggleRow({
  title,
  desc,
  value,
  onChange,
  disabled,
}: {
  title: string;
  desc: string;
  value: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <Row style={{ justifyContent: 'space-between' }}>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="caption" color={colors.textSecondary}>
          {desc}
        </AppText>
      </View>
      <Switch
        accessibilityLabel={title}
        value={value}
        disabled={disabled}
        onValueChange={onChange}
        trackColor={{ true: colors.secondary, false: colors.divider }}
        thumbColor={value ? colors.primary : colors.muted}
      />
    </Row>
  );
}
