import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, Share, View } from 'react-native';
import { ScreenHeader, type IconName } from '../components/common';
import { AppText, Button, Card, Field, ProgressBar, Row, Screen, SectionHeader } from '../components/ui';
import { ML_PER_FL_OZ } from '../components/WaterCard';
import { proteinIdeas, type GuideTip, type GuideTone } from '../domain/dailyGuide';
import { equipmentLabel, experienceLabel, focusSummary, goalLabel } from '../domain/labels';
import { goalUsesPace } from '../domain/nutritionTargets';
import { formatLength, formatSignedWeight, formatWeight } from '../domain/units';
import { formatDate, formatDay, useLang, useT, type TFunction } from '../i18n';
import { summaryText } from '../lib/summaryText';
import { api } from '../services/api/client';
import { buildUserSnapshot, coachSummaryFrom, type UserSnapshot } from '../services/userSnapshot';
import { GENERIC_PREFIX } from '../data/foodSearch';
import { usageRepository } from '../repositories/usageRepository';
import { useProfileStore } from '../state/profileStore';
import { useProStore } from '../state/proStore';
import { colors, radius, spacing } from '../theme';

const TONE: Record<GuideTone, { icon: IconName; color: string }> = {
  positive: { icon: 'checkmark-circle-outline', color: colors.primary },
  neutral: { icon: 'information-circle-outline', color: colors.muted },
  attention: { icon: 'alert-circle-outline', color: colors.warning },
};

type EditStep = 'goal' | 'body' | 'experience' | 'setup' | 'focus' | 'targets';

/** Opens the profile editor on just the screen that changes this value. */
const editAt = (step: EditStep) => router.push({ pathname: '/onboarding', params: { edit: '1', step } });

/** One fact about you. With `edit`, tapping it opens the editor for exactly that value. */
function Info({ label, value, edit }: { label: string; value: string; edit?: EditStep }) {
  const t = useT();
  const row = (
    <Row style={{ justifyContent: 'space-between', paddingVertical: spacing.xs, gap: spacing.md }}>
      <AppText color={colors.textSecondary}>{label}</AppText>
      <Row style={{ flexShrink: 1, gap: spacing.xs }}>
        <AppText style={{ flexShrink: 1, textAlign: 'right' }}>{value}</AppText>
        {edit ? <Ionicons name="chevron-forward" size={16} color={colors.muted} /> : null}
      </Row>
    </Row>
  );
  if (!edit) return row;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={t('me.tapToEdit')}
      onPress={() => editAt(edit)}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
    >
      {row}
    </Pressable>
  );
}

function Macro({ label, value, target, unit, color }: { label: string; value: number; target: number | null; unit: string; color: string }) {
  const t = useT();
  const v = Math.round(value);
  return (
    <View style={{ gap: spacing.xs }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <AppText variant="label" color={colors.textSecondary}>
          {label}
        </AppText>
        <AppText variant="bodyStrong">
          {target ? t('me.ofTarget', { value: v, target, unit }) : t('me.noTarget', { value: v, unit })}
        </AppText>
      </Row>
      {target ? <ProgressBar value={value} max={target} color={color} label={t('nutrition.macroProgress', { label })} /> : null}
    </View>
  );
}

function tipText(tip: GuideTip, t: TFunction, imperial: boolean): string {
  if (tip.key === 'waterLeft') {
    const ml = tip.params?.ml ?? 0;
    return t('me.guide.waterLeft', {
      amount: imperial ? Math.round(ml / ML_PER_FL_OZ) : ml,
      unit: imperial ? t('water.flOz') : t('water.ml'),
    });
  }
  return t(`me.guide.${tip.key}`, tip.params);
}

export default function MySummary() {
  const db = useSQLiteContext();
  const t = useT();
  const lang = useLang();
  const profile = useProfileStore((s) => s.profile);
  const [s, setS] = useState<UserSnapshot | null>(null);
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState<{ text: string; suggestions: string[] } | null>(null);
  const [aiError, setAiError] = useState(false);
  const aiLimit = useProStore((x) => x.limits.aiCoachPerMonth);
  const isPro = useProStore((x) => x.isPro);
  const [aiLeft, setAiLeft] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      if (profile) buildUserSnapshot(db, profile).then((x) => alive && setS(x)).catch(() => {});
      usageRepository.left(db, 'aiCoach', aiLimit).then((n) => alive && setAiLeft(n)).catch(() => {});
      return () => {
        alive = false;
      };
    }, [db, profile, aiLimit]),
  );

  if (!profile) return null;
  const u = profile.unitSystem;
  const imperial = u === 'imperial';
  const g = t('common.units.g');
  const kcal = t('common.units.kcal');
  const dash = '—';

  const ask = async () => {
    if (!s || !question.trim()) return;
    if (aiLeft === 0) return router.push('/pro');
    setAsking(true);
    setAiError(false);
    try {
      const res = await api.coach({ summary: coachSummaryFrom(s), question: question.trim().slice(0, 500), lang });
      setAnswer({ text: res.answer, suggestions: res.suggestions ?? [] });
      const used = await usageRepository.record(db, 'aiCoach');
      setAiLeft(Math.max(0, aiLimit - used));
    } catch {
      setAiError(true);
    } finally {
      setAsking(false);
    }
  };

  const share = () => {
    if (s) Share.share({ message: summaryText(s, u) }).catch(() => {});
  };

  const p = s?.person;
  const tr = s?.training;
  const intake = s?.today.intake;
  const targets = s?.today.targets;
  const proteinLeft = targets?.proteinG && intake ? targets.proteinG - intake.proteinG : 0;
  const ideas = proteinIdeas(proteinLeft);
  const name = profile.name;

  return (
    <Screen>
      <ScreenHeader title={t('me.title')} subtitle={t('me.subtitle')} />

      {/* Identity */}
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: colors.elevated,
            borderWidth: 1,
            borderColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {name ? (
            <AppText variant="heading" color={colors.primary}>
              {name.charAt(0).toUpperCase()}
            </AppText>
          ) : (
            <Ionicons name="person-outline" size={26} color={colors.primary} />
          )}
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="heading">{name ?? t('me.noName')}</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {goalLabel(profile.goal)} · {experienceLabel(profile.experience)}
          </AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('me.editProfile')}
          hitSlop={12}
          onPress={() => editAt('body')}
        >
          <Ionicons name="create-outline" size={24} color={colors.textSecondary} />
        </Pressable>
      </Card>

      {!s ? (
        <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} accessibilityLabel={t('common.status.loading')} />
      ) : (
        <>
          {/* Today's food */}
          <SectionHeader title={t('me.todayFood')} subtitle={t('me.todayFoodSubtitle')} />
          <Card style={{ gap: spacing.md }}>
            <Macro label={t('me.calories')} value={intake!.calories} target={targets!.calories} unit={kcal} color={colors.secondary} />
            <Macro label={t('me.protein')} value={intake!.proteinG} target={targets!.proteinG} unit={g} color={colors.primary} />
            <Macro label={t('me.carbs')} value={intake!.carbsG} target={targets!.carbsG} unit={g} color={colors.warning} />
            <Macro label={t('me.fat')} value={intake!.fatG} target={targets!.fatG} unit={g} color={colors.textSecondary} />
            <Macro
              label={t('me.water')}
              value={imperial ? s.today.waterMl / ML_PER_FL_OZ : s.today.waterMl}
              target={imperial ? Math.round(s.today.waterTargetMl / ML_PER_FL_OZ) : s.today.waterTargetMl}
              unit={imperial ? t('water.flOz') : t('water.ml')}
              color={colors.water}
            />
            <AppText variant="caption" color={colors.textSecondary}>
              {t('me.entries', { count: intake!.entries })}
            </AppText>
            <Row style={{ gap: spacing.sm }}>
              <Button label={t('me.addFood')} onPress={() => router.push('/food/add')} style={{ flex: 1 }} />
              <Button label={t('me.openDiary')} variant="secondary" onPress={() => router.push('/nutrition')} style={{ flex: 1 }} />
            </Row>
          </Card>

          {/* Personal tips */}
          <SectionHeader title={t('me.guide.title')} subtitle={t('me.guide.subtitle')} />
          <Card style={{ gap: spacing.md }}>
            {s.guide.map((tip) => (
              <View key={tip.key} style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' }}>
                <Ionicons name={TONE[tip.tone].icon} size={20} color={TONE[tip.tone].color} style={{ marginTop: 1 }} />
                <AppText style={{ flex: 1 }}>{tipText(tip, t, imperial)}</AppText>
              </View>
            ))}
            {ideas.length ? (
              <View style={{ gap: spacing.sm, marginTop: spacing.xs }}>
                <AppText variant="label" color={colors.textSecondary}>
                  {t('me.guide.ideasTitle')}
                </AppText>
                {ideas.map((idea) => {
                  const food = idea.food.names[lang];
                  return (
                    <Pressable
                      key={idea.food.id}
                      accessibilityRole="button"
                      accessibilityLabel={t('me.guide.ideaA11y', { food })}
                      onPress={() => router.push({ pathname: '/food/add', params: { q: food, pick: GENERIC_PREFIX + idea.food.id, grams: String(idea.grams) } })}
                      style={({ pressed }) => ({
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: spacing.sm,
                        padding: spacing.md,
                        borderRadius: radius.md,
                        borderWidth: 1,
                        borderColor: colors.divider,
                        opacity: pressed ? 0.7 : 1,
                      })}
                    >
                      <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
                      <AppText style={{ flex: 1 }}>
                        {t('me.guide.idea', { food, grams: idea.grams, protein: idea.proteinG, kcal: idea.calories })}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            ) : null}
          </Card>

          {/* AI coach */}
          <SectionHeader title={api.available ? t('me.ai.title') : t('me.ai.soonTitle')} subtitle={api.available ? t('me.ai.subtitle') : undefined} />
          <Card style={{ gap: spacing.md }}>
            {api.available ? (
              <>
                <Field
                  label={t('me.ai.title')}
                  value={question}
                  onChangeText={setQuestion}
                  placeholder={t('me.ai.placeholder')}
                  multiline
                  maxLength={500}
                />
                {aiLeft !== null ? (
                  <AppText variant="caption" color={aiLeft === 0 ? colors.warning : colors.textSecondary}>
                    {t('me.ai.left', { count: aiLeft, limit: aiLimit })}
                  </AppText>
                ) : null}
                {aiLeft === 0 ? (
                  <Button label={isPro ? t('me.ai.limitReached') : t('me.ai.upgrade')} variant="secondary" onPress={() => router.push('/pro')} disabled={isPro} />
                ) : (
                  <Button label={asking ? t('me.ai.asking') : t('me.ai.ask')} onPress={ask} disabled={asking || !question.trim()} />
                )}
                {aiError ? <AppText color={colors.error}>{t('me.ai.error')}</AppText> : null}
                {answer ? (
                  <View style={{ gap: spacing.sm }}>
                    <AppText>{answer.text}</AppText>
                    {answer.suggestions.map((x, i) => (
                      <AppText key={i} color={colors.textSecondary}>
                        • {x}
                      </AppText>
                    ))}
                  </View>
                ) : null}
                <AppText variant="caption" color={colors.muted}>
                  {t('me.ai.disclaimer')}
                </AppText>
              </>
            ) : (
              <AppText color={colors.textSecondary}>{t('me.ai.soonBody')}</AppText>
            )}
          </Card>

          {/* About */}
          <SectionHeader title={t('me.about')} />
          <Card>
            <Info label={t('me.name')} value={name ?? dash} edit="body" />
            <Info label={t('me.age')} value={p!.age !== null ? String(p!.age) : dash} edit="body" />
            <Info label={t('me.sex')} value={p!.sex ? t(`common.sex.${p!.sex}`) : dash} edit="body" />
            <Info label={t('me.height')} value={p!.heightCm ? formatLength(p!.heightCm, u) : dash} edit="body" />
            <Info
              label={t('me.weight')}
              value={p!.weightKg && p!.weightOn ? t('me.weightOn', { weight: formatWeight(p!.weightKg, u), date: formatDay(p!.weightOn) }) : dash}
              edit="body"
            />
            <Info label={t('me.targetWeight')} value={p!.targetWeightKg ? formatWeight(p!.targetWeightKg, u) : dash} edit="body" />
            <Info label={t('me.weightChange30d')} value={p!.weightChange30dKg !== null ? formatSignedWeight(p!.weightChange30dKg, u) : dash} />
          </Card>

          {/* Training */}
          <SectionHeader title={t('me.training')} />
          <Card>
            <Info label={t('me.goal')} value={goalLabel(profile.goal)} edit="goal" />
            {goalUsesPace(profile.goal) ? <Info label={t('profile.pace')} value={t(`onboarding.pace.${profile.goalPace}`)} edit="goal" /> : null}
            <Info label={t('me.level')} value={experienceLabel(profile.experience)} edit="experience" />
            <Info
              label={t('profile.limitations')}
              value={profile.limitations.length ? profile.limitations.map((l) => t(`onboarding.limitations.${l}`)).join(', ') : t('onboarding.limitations.none')}
              edit="experience"
            />
            <Info label={t('profile.trainingDays')} value={t('profile.perWeek', { count: profile.daysPerWeek })} edit="setup" />
            <Info label={t('me.equipment')} value={equipmentLabel(profile.equipment)} edit="setup" />
            <Info
              label={t('profile.sessionLength')}
              value={profile.sessionMinutes ? t('onboarding.setup.minutes', { count: profile.sessionMinutes }) : t('onboarding.setup.noLimit')}
              edit="setup"
            />
            <Info label={t('me.focus')} value={focusSummary(profile.focusAreas)} edit="focus" />
            <Info label={t('me.plan')} value={tr!.planName ?? dash} />
            <Info label={t('me.thisWeek')} value={t('me.thisWeekValue', { done: tr!.workoutsThisWeek, target: tr!.daysPerWeek })} />
            <Info label={t('me.last4Weeks')} value={t('me.workoutsCount', { count: tr!.workoutsLast4Weeks })} />
            <Info
              label={t('me.lastWorkout')}
              value={
                tr!.lastWorkout
                  ? t('me.lastWorkoutValue', {
                      name: tr!.lastWorkout.name,
                      date: formatDate(tr!.lastWorkout.startedAt, { month: 'short', day: 'numeric' }),
                    })
                  : t('me.none')
              }
            />
          </Card>

          {/* Last 7 days */}
          <SectionHeader title={t('me.last7')} />
          <Card style={{ gap: spacing.xs }}>
            {s.last7.daysLogged ? (
              <>
                <AppText variant="bodyStrong">
                  {t('me.last7Value', { kcal: s.last7.avgCalories ?? 0, p: s.last7.avgProteinG ?? 0, c: s.last7.avgCarbsG ?? 0, f: s.last7.avgFatG ?? 0 })}
                </AppText>
                <AppText variant="caption" color={colors.textSecondary}>
                  {t('me.last7Days', { count: s.last7.daysLogged })}
                </AppText>
              </>
            ) : (
              <AppText color={colors.textSecondary}>{t('me.last7Empty')}</AppText>
            )}
          </Card>

          <Button label={t('me.share')} variant="secondary" onPress={share} style={{ marginTop: spacing.lg }} />
          <AppText variant="caption" color={colors.muted} style={{ textAlign: 'center', marginTop: spacing.xs }}>
            {t('me.shareHint')}
          </AppText>
        </>
      )}
    </Screen>
  );
}
