import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Linking, Platform, Switch, View } from 'react-native';
import { ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Chip, Row, Screen, SectionHeader, tapHaptic } from '../../components/ui';
import { weekdayShort } from '../../domain/labels';
import { useLang, useT } from '../../i18n';
import { SETTINGS_KEYS, settingsRepository } from '../../repositories/settingsRepository';
import { DEFAULT_REMINDERS, requestPermission, type ReminderSettings } from '../../services/notifications';
import { getReminderSettings, refreshReminders } from '../../services/reminders';
import { colors, spacing } from '../../theme';

const pad = (n: number) => String(n).padStart(2, '0');
const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6];

export default function Reminders() {
  const t = useT();
  const lang = useLang();
  const db = useSQLiteContext();
  const [s, setS] = useState<ReminderSettings>(DEFAULT_REMINDERS);

  useEffect(() => {
    getReminderSettings(db).then(setS);
  }, [db]);

  const save = async (next: ReminderSettings) => {
    // Ask for notification permission only when a reminder is switched on, never just for opening this screen.
    const keys: (keyof ReminderSettings)[] = ['workout', 'weighIn', 'nutrition'];
    const turningOn = keys.some((k) => next[k].enabled && !s[k].enabled);
    if (turningOn && !(await requestPermission())) {
      Alert.alert(t('reminders.permission.title'), t('reminders.permission.message'), [
        { text: t('common.actions.notNow'), style: 'cancel' },
        {
          text: t('common.actions.openSettings'),
          onPress: () => Linking.openSettings(),
        },
      ]);
      return;
    }
    setS(next);
    await settingsRepository.set(db, SETTINGS_KEYS.reminders, next);
    await refreshReminders(db);
  };

  const toggle = (key: keyof ReminderSettings, enabled: boolean) => {
    tapHaptic();
    save({ ...s, [key]: { ...s[key], enabled } });
  };

  // The system time picker (compact wheel on iPhone, clock dialog on Android).
  const time = (key: keyof ReminderSettings) => {
    const value = new Date(2000, 0, 1, s[key].hour, s[key].minute);
    const set = (d?: Date) => {
      if (d) save({ ...s, [key]: { ...s[key], hour: d.getHours(), minute: d.getMinutes() } });
    };
    return (
      <Row style={{ justifyContent: 'space-between' }}>
        <AppText variant="label" color={colors.textSecondary}>
          {t('reminders.time')}
        </AppText>
        {Platform.OS === 'ios' ? (
          <DateTimePicker
            value={value}
            mode="time"
            display="compact"
            themeVariant="dark"
            accentColor={colors.primary}
            locale={lang}
            onChange={(e, d) => {
              if (e.type === 'set') set(d);
            }}
          />
        ) : (
          <Button
            label={`${pad(s[key].hour)}:${pad(s[key].minute)}`}
            variant="secondary"
            onPress={() =>
              DateTimePickerAndroid.open({
                value,
                mode: 'time',
                is24Hour: true,
                onChange: (e, d) => {
                  if (e.type === 'set') set(d);
                },
              })
            }
          />
        )}
      </Row>
    );
  };

  return (
    <Screen>
      <ScreenHeader title={t('reminders.title')} subtitle={t('reminders.subtitle')} />

      <SectionHeader title={t('reminders.workouts.section')} />
      <Card style={{ gap: spacing.md }}>
        <Toggle
          value={s.workout.enabled}
          onChange={(v) => toggle('workout', v)}
          title={t('reminders.workouts.title')}
          desc={t('reminders.workouts.description')}
        />
        {s.workout.enabled ? time('workout') : null}
      </Card>

      <SectionHeader title={t('reminders.weighIn.section')} />
      <Card style={{ gap: spacing.md }}>
        <Toggle
          value={s.weighIn.enabled}
          onChange={(v) => toggle('weighIn', v)}
          title={t('reminders.weighIn.title')}
          desc={t('reminders.weighIn.description')}
        />
        {s.weighIn.enabled ? (
          <>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: spacing.xs,
              }}
            >
              <Chip
                label={t('reminders.weighIn.daily')}
                selected={s.weighIn.weekday === null}
                onPress={() => save({ ...s, weighIn: { ...s.weighIn, weekday: null } })}
              />
              {WEEKDAYS.map((i) => (
                <Chip
                  key={i}
                  label={weekdayShort(i)}
                  selected={s.weighIn.weekday === i}
                  onPress={() => save({ ...s, weighIn: { ...s.weighIn, weekday: i } })}
                />
              ))}
            </View>
            {time('weighIn')}
          </>
        ) : null}
      </Card>

      <SectionHeader title={t('reminders.nutrition.section')} />
      <Card style={{ gap: spacing.md }}>
        <Toggle
          value={s.nutrition.enabled}
          onChange={(v) => toggle('nutrition', v)}
          title={t('reminders.nutrition.title')}
          desc={t('reminders.nutrition.description')}
        />
        {s.nutrition.enabled ? time('nutrition') : null}
      </Card>

      <AppText variant="caption" color={colors.muted} style={{ marginTop: spacing.lg }}>
        {t('reminders.footer')}
      </AppText>
    </Screen>
  );
}

function Toggle({ title, desc, value, onChange }: { title: string; desc: string; value: boolean; onChange: (v: boolean) => void }) {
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
        onValueChange={onChange}
        trackColor={{ true: colors.secondary, false: colors.divider }}
        thumbColor={value ? colors.primary : colors.muted}
      />
    </Row>
  );
}
