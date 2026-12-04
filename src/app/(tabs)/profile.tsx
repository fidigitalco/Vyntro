import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import * as StoreReview from 'expo-store-review';
import { useCallback, useState, type ReactNode } from 'react';
import { Alert, Linking, Switch, View } from 'react-native';
import { AccountCard, LogoutCard } from '../../components/AccountCard';
import { LanguagePicker } from '../../components/LanguagePicker';
import { ListRow, Pill, Stepper } from '../../components/common';
import { ML_PER_FL_OZ } from '../../components/WaterCard';
import { AppText, Button, Card, Chip, Divider, Row, Screen, SectionHeader, SegmentedControl, tapHaptic } from '../../components/ui';
import { equipmentLabel, experienceLabel, focusSummary, goalLabel } from '../../domain/labels';
import type { UnitSystem } from '../../domain/models';
import { goalUsesPace, ageFromBirthYear } from '../../domain/nutritionTargets';
import { cmToIn, toDisplayWeight, weightUnit } from '../../domain/units';
import { errorText, useT } from '../../i18n';
import type { WeekStart } from '../../lib/dates';
import { waterRepository } from '../../repositories/waterRepository';
import { useAuthStore } from '../../state/authStore';
import { usePrefsStore } from '../../state/prefsStore';
import { useProfileStore } from '../../state/profileStore';
import { useProStore } from '../../state/proStore';
import { useTourStore } from '../../state/tourStore';
import { colors, spacing } from '../../theme';

const CONTACT_EMAIL = 'info@fabo-soft.com';
const REST_OPTIONS: (number | null)[] = [null, 60, 90, 120, 180];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: spacing.xs, gap: spacing.md }}>
      <AppText color={colors.textSecondary}>{label}</AppText>
      <AppText style={{ flexShrink: 1, textAlign: 'right' }}>{value}</AppText>
    </Row>
  );
}

function ToggleRow({ title, hint, value, onChange }: { title: string; hint?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: spacing.xs }}>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        {hint ? (
          <AppText variant="caption" color={colors.textSecondary}>
            {hint}
          </AppText>
        ) : null}
      </View>
      <Switch
        accessibilityLabel={title}
        value={value}
        onValueChange={(v) => {
          tapHaptic();
          onChange(v);
        }}
        trackColor={{ true: colors.secondary, false: colors.divider }}
        thumbColor={value ? colors.primary : colors.muted}
      />
    </Row>
  );
}

function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="label" color={colors.textSecondary}>
        {label}
      </AppText>
      {children}
    </View>
  );
}

export default function ProfileTab() {
  const db = useSQLiteContext();
  const t = useT();
  const { profile, latestWeight, update } = useProfileStore();
  const { isPro, tier, devOverride, setDevOverride } = useProStore();
  const prefs = usePrefsStore();
  // Without an account there is nothing to log out of or delete; "Delete all data" lives in Data & backup.
  const signedIn = useAuthStore((s) => s.status === 'signedIn' && !!s.user);
  const [waterTarget, setWaterTarget] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      waterRepository.target(db).then((v) => alive && setWaterTarget(v)).catch(() => {});
      return () => {
        alive = false;
      };
    }, [db]),
  );

  if (!profile) return null;
  const u = profile.unitSystem;
  const dash = '—';

  const safe = (p: Promise<unknown>) => p.catch((e) => Alert.alert(t('common.status.couldNotSave'), errorText(e, t)));
  const editAt = (step: 'goal' | 'body' | 'focus' | 'targets') => router.push({ pathname: '/onboarding', params: { edit: '1', step } });

  const age = ageFromBirthYear(profile.birthYear);
  const height = profile.heightCm
    ? u === 'metric'
      ? `${Math.round(profile.heightCm)} ${t('common.units.cm')}`
      : `${Math.floor(cmToIn(profile.heightCm) / 12)} ${t('common.units.ft')} ${Math.round(cmToIn(profile.heightCm) % 12)} ${t('common.units.in')}`
    : dash;
  const w = (kg: number | null | undefined) => (kg ? `${toDisplayWeight(kg, u)} ${weightUnit(u)}` : dash);
  const imperialWater = u === 'imperial';
  const waterText = (ml: number) => (imperialWater ? `${Math.round(ml / ML_PER_FL_OZ)} ${t('water.flOz')}` : `${ml} ${t('water.ml')}`);

  const targets = [
    profile.calorieTarget ? `${profile.calorieTarget} ${t('common.units.kcal')}` : null,
    profile.proteinTargetG ? `${t('profile.protein')} ${profile.proteinTargetG} ${t('common.units.g')}` : null,
    profile.carbsTargetG ? `${t('profile.carbs')} ${profile.carbsTargetG} ${t('common.units.g')}` : null,
    profile.fatTargetG ? `${t('profile.fat')} ${profile.fatTargetG} ${t('common.units.g')}` : null,
  ].filter((x): x is string => x !== null);

  const rate = async () => {
    try {
      if (await StoreReview.hasAction()) await StoreReview.requestReview();
    } catch {
      // Not available (e.g. development build); nothing to do.
    }
  };

  return (
    <Screen>
      <AppText variant="title" accessibilityRole="header" style={{ marginTop: spacing.sm }}>
        {t('profile.title')}
      </AppText>

      {/* 1. Header */}
      <Card style={{ marginTop: spacing.md, gap: spacing.md }}>
        <Row style={{ gap: spacing.md }}>
          <View
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              borderWidth: 1,
              borderColor: colors.primary,
              backgroundColor: colors.elevated,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {profile.name ? (
              <AppText variant="heading" color={colors.primary}>
                {profile.name.charAt(0).toUpperCase()}
              </AppText>
            ) : (
              <Ionicons name="person-outline" size={24} color={colors.primary} />
            )}
          </View>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <AppText variant="heading" numberOfLines={1}>
              {profile.name ?? t('profile.noName')}
            </AppText>
            <Row>
              <Pill label={t(`profile.tier.${tier}`)} color={isPro ? colors.primary : colors.textSecondary} />
            </Row>
          </View>
        </Row>
        {!isPro ? <Button label={t('profile.goPro')} onPress={() => router.push('/pro')} /> : null}
        <ListRow icon="analytics-outline" title={t('me.open')} subtitle={t('me.openSubtitle')} onPress={() => router.push('/me')} />
      </Card>

      <AccountCard />

      {/* 2. My body */}
      <SectionHeader title={t('profile.myBody')} />
      <Card>
        <InfoRow label={t('profile.sex')} value={profile.sex ? t(`common.sex.${profile.sex}`) : dash} />
        <InfoRow label={t('profile.age')} value={age ? `${age}` : dash} />
        <InfoRow label={t('profile.height')} value={height} />
        <InfoRow label={t('profile.currentWeight')} value={w(latestWeight?.weightKg)} />
        <InfoRow label={t('profile.targetWeight')} value={w(profile.targetWeightKg)} />
        <Button label={t('profile.editBody')} variant="secondary" onPress={() => editAt('body')} style={{ marginTop: spacing.md }} />
      </Card>

      {/* 3–4. Goal and training */}
      <SectionHeader title={t('profile.goalTraining')} />
      <Card>
        <InfoRow label={t('profile.goal')} value={goalLabel(profile.goal)} />
        {goalUsesPace(profile.goal) ? <InfoRow label={t('profile.pace')} value={t(`onboarding.pace.${profile.goalPace}`)} /> : null}
        <InfoRow label={t('profile.experience')} value={experienceLabel(profile.experience)} />
        <InfoRow label={t('profile.trainingDays')} value={t('profile.perWeek', { count: profile.daysPerWeek })} />
        <InfoRow label={t('profile.equipment')} value={equipmentLabel(profile.equipment)} />
        <InfoRow
          label={t('profile.sessionLength')}
          value={profile.sessionMinutes ? t('onboarding.setup.minutes', { count: profile.sessionMinutes }) : t('onboarding.setup.noLimit')}
        />
        <InfoRow
          label={t('profile.limitations')}
          value={profile.limitations.length ? profile.limitations.map((l) => t(`onboarding.limitations.${l}`)).join(', ') : t('onboarding.limitations.none')}
        />
        <InfoRow label={t('profile.focusAreas')} value={focusSummary(profile.focusAreas)} />
        <Button label={t('profile.editGoal')} variant="secondary" onPress={() => editAt('goal')} style={{ marginTop: spacing.md }} />
      </Card>

      {/* 5. Nutrition targets */}
      <SectionHeader title={t('profile.dailyTargets')} subtitle={t('profile.dailyTargetsSubtitle')} />
      <Card style={{ gap: spacing.md }}>
        {targets.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {targets.map((x) => (
              <Pill key={x} label={x} color={colors.primary} />
            ))}
          </View>
        ) : (
          <AppText color={colors.textSecondary}>{t('profile.noTargets')}</AppText>
        )}
        {waterTarget !== null ? (
          <Stepper
            label={t('water.target')}
            value={waterTarget}
            min={500}
            max={6000}
            step={imperialWater ? Math.round(8 * ML_PER_FL_OZ) : 250}
            format={waterText}
            onChange={(v) => {
              setWaterTarget(v);
              safe(waterRepository.setTarget(db, v));
            }}
          />
        ) : null}
        <Button label={t('profile.editTargets')} variant="secondary" onPress={() => editAt('targets')} />
      </Card>

      {/* 6. Settings */}
      <SectionHeader title={t('profile.settings')} />
      <Card style={{ gap: spacing.lg }}>
        <Labeled label={t('profile.units')}>
          <SegmentedControl<UnitSystem>
            accessibilityLabel={t('profile.units')}
            value={u}
            onChange={(unitSystem) => safe(update(db, { unitSystem }))}
            options={[
              { value: 'metric', label: t('common.unitSystem.metric') },
              { value: 'imperial', label: t('common.unitSystem.imperial') },
            ]}
          />
        </Labeled>
        <Labeled label={t('profile.weekStart')}>
          <SegmentedControl<WeekStart>
            accessibilityLabel={t('profile.weekStart')}
            value={prefs.weekStart}
            onChange={(weekStart) => safe(prefs.update(db, { weekStart }))}
            options={[
              { value: 'mon', label: t('profile.monday') },
              { value: 'sun', label: t('profile.sunday') },
            ]}
          />
        </Labeled>
        <Labeled label={t('profile.defaultRest')}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {REST_OPTIONS.map((r) => (
              <Chip
                key={String(r)}
                label={r === null ? t('profile.restAuto') : t('profile.restSeconds', { count: r })}
                selected={prefs.defaultRestSeconds === r}
                onPress={() => safe(prefs.update(db, { defaultRestSeconds: r }))}
              />
            ))}
          </View>
          <AppText variant="caption" color={colors.muted}>
            {t('profile.defaultRestHint')}
          </AppText>
        </Labeled>
        <Divider />
        <ToggleRow title={t('profile.keepAwake')} hint={t('profile.keepAwakeHint')} value={prefs.keepAwake} onChange={(keepAwake) => safe(prefs.update(db, { keepAwake }))} />
        <ToggleRow title={t('profile.showRpe')} hint={t('profile.showRpeHint')} value={prefs.showRpe} onChange={(showRpe) => safe(prefs.update(db, { showRpe }))} />
        <ToggleRow
          title={t('profile.progression')}
          hint={t('profile.progressionHint')}
          value={profile.progressionEnabled}
          onChange={(progressionEnabled) => safe(update(db, { progressionEnabled }))}
        />
      </Card>
      <Card style={{ marginTop: spacing.md }}>
        <LanguagePicker label={t('profile.language')} row />
        <ListRow icon="notifications-outline" title={t('profile.reminders')} subtitle={t('profile.remindersSubtitle')} onPress={() => router.push('/settings/reminders')} />
        <ListRow icon="heart-outline" title={t('profile.appleHealth')} subtitle={t('profile.appleHealthSubtitle')} onPress={() => router.push('/settings/health')} />
        <ListRow icon="map-outline" title={t('tour.replay')} subtitle={t('tour.replaySubtitle')} onPress={() => useTourStore.getState().start()} />
      </Card>

      {/* 7. Pro: a single banner; plans live on the Pro screen. */}
      <SectionHeader title={t('profile.proSection')} />
      <Card style={{ gap: spacing.sm, borderColor: isPro ? colors.divider : colors.primary }}>
        <AppText variant="bodyStrong">{isPro ? t('profile.proActive') : t('profile.proPitch')}</AppText>
        {isPro ? (
          <AppText variant="caption" color={colors.textSecondary}>
            {t('profile.proThanks')}
          </AppText>
        ) : null}
        <Button label={isPro ? t('profile.managePro') : t('profile.seePro')} variant={isPro ? 'ghost' : 'secondary'} onPress={() => router.push('/pro')} />
      </Card>

      {/* 8. Data */}
      <SectionHeader title={t('profile.data')} />
      <Card>
        <ListRow icon="cloud-upload-outline" title={t('profile.dataBackup')} subtitle={t('profile.dataBackupSubtitle')} onPress={() => router.push('/settings/data')} />
      </Card>

      {__DEV__ ? (
        <>
          <SectionHeader title={t('profile.developer')} subtitle={t('profile.developerSubtitle')} />
          <Card>
            <ToggleRow title={t('profile.simulatePro')} hint={t('profile.simulateProHint')} value={devOverride} onChange={(on) => setDevOverride(db, on)} />
          </Card>
        </>
      ) : null}

      {signedIn ? (
        <>
          <SectionHeader title={t('account.section')} />
          <LogoutCard />
        </>
      ) : null}

      {/* 9. About */}
      <SectionHeader title={t('profile.about')} />
      <Card>
        <ListRow icon="shield-checkmark-outline" title={t('profile.readPrivacy')} onPress={() => router.push('/privacy')} />
        <ListRow
          icon="mail-outline"
          title={t('profile.contact')}
          subtitle={CONTACT_EMAIL}
          onPress={() => Linking.openURL(`mailto:${CONTACT_EMAIL}?subject=Vyntro`).catch(() => {})}
        />
        <ListRow icon="star-outline" title={t('profile.rate')} onPress={rate} />
        <Divider />
        <View style={{ gap: spacing.sm, paddingTop: spacing.sm }}>
          <AppText variant="caption" color={colors.textSecondary}>
            {t('common.disclaimer')}
          </AppText>
          <AppText variant="caption" color={colors.muted}>
            {t('profile.version', { version: Constants.expoConfig?.version ?? '—' })}
          </AppText>
        </View>
      </Card>
    </Screen>
  );
}
