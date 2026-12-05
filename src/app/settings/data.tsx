import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { ActionSheetIOS, Alert, Platform, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ListRow, ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Divider, Row, Screen, SectionHeader } from '../../components/ui';
import { errorText, formatDateTime, useT } from '../../i18n';
import { clearDeviceData } from '../../lib/resetDevice';
import { backupSummary, type BackupFile, bodyWeightCsv, nutritionCsv, restoreBackup, workoutsCsv } from '../../services/backupCore';
import { exportBackup, exportCsv, pickBackup } from '../../services/backupFiles';
import { DriveCanceled } from '../../services/googleDrive';
import { googleBackup, type GoogleBackupSettings } from '../../services/googleBackup';
import { ICLOUD_KEEP, icloudBackup, type BackupFrequency, type ICloudBackupSettings } from '../../services/icloudBackup';
import { useProfileStore } from '../../state/profileStore';
import { colors, spacing } from '../../theme';

/** An async task (declared as a call signature to keep `=> Promise<…>` out of the raw-text scan). */
interface Job<T> {
  (): Promise<T>;
}

const FREQUENCIES: BackupFrequency[] = ['off', 'daily', 'weekly', 'monthly'];

/** A compact dropdown row: "Automatic backup · Weekly ⌄". Tapping opens the choices. */
function FrequencySelect({
  value,
  onChange,
  accessibilityLabel,
}: {
  value: BackupFrequency;
  onChange: (f: BackupFrequency) => void;
  accessibilityLabel: string;
}) {
  const t = useT();
  const label = (f: BackupFrequency) => t(`data.icloud.${f}`);
  const open = () => {
    const title = t('data.icloud.frequency');
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        { title, options: [...FREQUENCIES.map(label), t('common.actions.cancel')], cancelButtonIndex: FREQUENCIES.length },
        (i) => {
          if (i < FREQUENCIES.length) onChange(FREQUENCIES[i]);
        },
      );
    } else {
      Alert.alert(title, undefined, [
        ...FREQUENCIES.map((f) => ({ text: label(f), onPress: () => onChange(f) })),
        { text: t('common.actions.cancel'), style: 'cancel' as const },
      ]);
    }
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${accessibilityLabel}: ${label(value)}`}
      onPress={open}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
    >
      <Row style={{ justifyContent: 'space-between', gap: spacing.md, minHeight: 44 }}>
        <AppText>{t('data.icloud.frequency')}</AppText>
        <Row style={{ gap: spacing.xs }}>
          <AppText color={colors.primary}>{label(value)}</AppText>
          <Ionicons name="chevron-down" size={18} color={colors.primary} />
        </Row>
      </Row>
    </Pressable>
  );
}

export default function DataSettings() {
  const t = useT();
  const db = useSQLiteContext();
  const reloadProfile = useProfileStore((s) => s.load);
  const [busy, setBusy] = useState<string | null>(null);
  const [cloud, setCloud] = useState<ICloudBackupSettings | null>(null);
  const cloudOk = icloudBackup.supported && icloudBackup.available();
  const [gdrive, setGdrive] = useState<GoogleBackupSettings | null>(null);
  // null: not connected; '' when connected but the email is unknown.
  const [gEmail, setGEmail] = useState<string | null>(null);

  useEffect(() => {
    if (icloudBackup.supported) icloudBackup.getSettings(db).then(setCloud).catch(() => {});
    if (googleBackup.supported) {
      googleBackup.getSettings(db).then(setGdrive).catch(() => {});
      googleBackup.connectedEmail().then(setGEmail).catch(() => {});
    }
  }, [db]);

  const connectGoogle = () =>
    run('gconnect', async () => {
      try {
        setGEmail((await googleBackup.connect()) ?? '');
      } catch (e) {
        if (e instanceof DriveCanceled) return;
        throw e;
      }
    });

  const disconnectGoogle = () =>
    Alert.alert(t('data.gdrive.disconnectConfirm.title'), t('data.gdrive.disconnectConfirm.message'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('data.gdrive.disconnect'),
        style: 'destructive',
        onPress: () =>
          run('gdisconnect', async () => {
            await googleBackup.disconnect(db);
            setGEmail(null);
            setGdrive(await googleBackup.getSettings(db));
          }),
      },
    ]);

  const setGoogleFrequency = (f: BackupFrequency) =>
    run('gfrequency', async () => {
      const next = await googleBackup.setFrequency(db, f);
      setGdrive(next);
      if (f !== 'off' && !next.lastAt) {
        await googleBackup.backupNow(db);
        setGdrive(await googleBackup.getSettings(db));
      }
    });

  const backupToGoogle = () =>
    run('gdrive', async () => {
      await googleBackup.backupNow(db);
      setGdrive(await googleBackup.getSettings(db));
      Alert.alert(t('data.gdrive.done'));
    });

  const restoreFromGoogle = () =>
    run('grestore', async () => {
      const backup = await googleBackup.latest();
      if (!backup) {
        Alert.alert(t('data.gdrive.noBackup'));
        return;
      }
      confirmRestore(backup);
    });

  const setFrequency = (f: BackupFrequency) =>
    run('frequency', async () => {
      const next = await icloudBackup.setFrequency(db, f);
      setCloud(next);
      // Turning it on makes the first backup right away.
      if (f !== 'off' && !next.lastAt) {
        await icloudBackup.backupNow(db);
        setCloud(await icloudBackup.getSettings(db));
      }
    });

  const backupToCloud = () =>
    run('icloud', async () => {
      await icloudBackup.backupNow(db);
      setCloud(await icloudBackup.getSettings(db));
      Alert.alert(t('data.icloud.done'));
    });

  const run = async (key: string, fn: Job<void>) => {
    setBusy(key);
    try {
      await fn();
    } catch (e) {
      Alert.alert(t('common.status.somethingWentWrong'), errorText(e, t));
    } finally {
      setBusy(null);
    }
  };

  const restore = () =>
    run('restore', async () => {
      const backup = await pickBackup();
      if (backup) confirmRestore(backup);
    });

  const confirmRestore = (backup: BackupFile) => {
      const s = backupSummary(backup);
      Alert.alert(
        t('data.restoreConfirm.title'),
        t('data.restoreConfirm.message', {
          date: formatDateTime(s.exportedAt, {
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
          workouts: s.workouts,
          plans: s.plans,
          weighIns: s.weighIns,
          foodEntries: s.foodEntries,
        }),
        [
          { text: t('common.actions.cancel'), style: 'cancel' },
          {
            text: t('data.restoreConfirm.confirm'),
            style: 'destructive',
            onPress: () =>
              run('restore', async () => {
                await restoreBackup(db, backup);
                await reloadProfile(db);
                Alert.alert(t('data.restored.title'), t('data.restored.message'), [
                  {
                    text: t('common.actions.ok'),
                    onPress: () => router.replace('/'),
                  },
                ]);
              }),
          },
        ],
      );
  };

  const wipe = () =>
    Alert.alert(t('data.wipeConfirm.title'), t('data.wipeConfirm.message'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('data.wipeConfirm.confirm'),
        style: 'destructive',
        onPress: () =>
          run('wipe', async () => {
            await clearDeviceData(db);
            router.replace('/');
          }),
      },
    ]);

  // Free for everyone: your own data should always be exportable.
  const csv = (name: string, fn: Job<string>) => run(name, async () => exportCsv(name, await fn()));

  return (
    <Screen>
      <ScreenHeader title={t('data.title')} />

      <Card style={{ gap: spacing.sm }}>
        <AppText color={colors.textSecondary}>{t('data.intro')}</AppText>
      </Card>

      <SectionHeader title={t('data.backup.section')} />
      <Card style={{ gap: spacing.md }}>
        <Button label={t('data.backup.export')} onPress={() => run('export', () => exportBackup(db))} loading={busy === 'export'} />
        <Button label={t('data.backup.restore')} variant="secondary" onPress={restore} loading={busy === 'restore'} />
        <AppText variant="caption" color={colors.muted}>
          {t('data.backup.note')}
        </AppText>
      </Card>

      {icloudBackup.supported && cloud ? (
        <>
          <SectionHeader title={t('data.icloud.section')} />
          <Card style={{ gap: spacing.md }}>
            {cloudOk ? (
              <>
                <FrequencySelect value={cloud.frequency} onChange={setFrequency} accessibilityLabel={t('data.icloud.frequency')} />
                <AppText variant="caption" color={colors.textSecondary}>
                  {cloud.lastAt
                    ? t('data.icloud.lastBackup', { date: formatDateTime(cloud.lastAt, { dateStyle: 'medium', timeStyle: 'short' }) })
                    : t('data.icloud.never')}
                </AppText>
                <Button label={t('data.icloud.backupNow')} variant="secondary" onPress={backupToCloud} loading={busy === 'icloud'} />
                <AppText variant="caption" color={colors.muted}>
                  {t('data.icloud.note', { count: ICLOUD_KEEP })}
                </AppText>
              </>
            ) : (
              <AppText color={colors.textSecondary}>{t('data.icloud.unavailable')}</AppText>
            )}
          </Card>
        </>
      ) : null}

      {googleBackup.supported && gdrive ? (
        <>
          <SectionHeader title={t('data.gdrive.section')} />
          <Card style={{ gap: spacing.md }}>
            {gEmail === null ? (
              <>
                <AppText color={colors.textSecondary}>{t('data.gdrive.intro')}</AppText>
                <Button label={t('data.gdrive.connect')} onPress={connectGoogle} loading={busy === 'gconnect'} />
              </>
            ) : (
              <>
                <AppText variant="caption" color={colors.textSecondary}>
                  {gEmail ? t('data.gdrive.connectedAs', { email: gEmail }) : t('data.gdrive.connected')}
                </AppText>
                <FrequencySelect value={gdrive.frequency} onChange={setGoogleFrequency} accessibilityLabel={t('data.gdrive.section')} />
                <AppText variant="caption" color={colors.textSecondary}>
                  {gdrive.lastAt
                    ? t('data.icloud.lastBackup', { date: formatDateTime(gdrive.lastAt, { dateStyle: 'medium', timeStyle: 'short' }) })
                    : t('data.icloud.never')}
                </AppText>
                <Button label={t('data.gdrive.backupNow')} variant="secondary" onPress={backupToGoogle} loading={busy === 'gdrive'} />
                <Button label={t('data.gdrive.restore')} variant="secondary" onPress={restoreFromGoogle} loading={busy === 'grestore'} />
                <Button label={t('data.gdrive.disconnect')} variant="ghost" onPress={disconnectGoogle} loading={busy === 'gdisconnect'} />
                <AppText variant="caption" color={colors.muted}>
                  {t('data.gdrive.note', { count: ICLOUD_KEEP })}
                </AppText>
              </>
            )}
          </Card>
        </>
      ) : null}

      <SectionHeader title={t('data.csv.section')} />
      <Card>
        <ListRow
          title={t('data.csv.workouts')}
          subtitle={t('data.csv.workoutsSubtitle')}
          onPress={() => csv('workouts', () => workoutsCsv(db))}
        />
        <Divider />
        <ListRow
          title={t('data.csv.bodyWeight')}
          onPress={() => csv('body-weight', () => bodyWeightCsv(db))}
        />
        <Divider />
        <ListRow
          title={t('data.csv.foodDiary')}
          onPress={() => csv('nutrition', () => nutritionCsv(db))}
        />
      </Card>

      <SectionHeader title={t('data.danger.section')} />
      <Card>
        <Button label={t('data.danger.deleteAll')} variant="danger" onPress={wipe} loading={busy === 'wipe'} />
      </Card>
    </Screen>
  );
}
