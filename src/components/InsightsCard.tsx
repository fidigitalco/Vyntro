import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';
import type { Insight, InsightTone } from '../domain/insights';
import { muscleLabel } from '../domain/labels';
import type { MuscleGroup } from '../domain/models';
import { formatSignedWeight, type WeightUnit } from '../domain/units';
import { exerciseName } from '../i18n/exercises';
import { useT, type TFunction } from '../i18n';
import { isBuiltInExercise } from '../services/insightsData';
import { colors, spacing } from '../theme';
import type { IconName } from './common';
import { AppText, Button, Card } from './ui';

const TONE: Record<InsightTone, { icon: IconName; color: string }> = {
  positive: { icon: 'trending-up', color: colors.primary },
  neutral: { icon: 'information-circle-outline', color: colors.muted },
  attention: { icon: 'alert-circle-outline', color: colors.warning },
};

/** Renders an insight's text, localising muscle/exercise names and weight units. */
export function insightText(i: Insight, t: TFunction, units: WeightUnit): string {
  const p = { ...(i.params ?? {}) };
  if (typeof p.muscle === 'string') p.muscle = muscleLabel(p.muscle as MuscleGroup);
  if (typeof p.exerciseId === 'string' && typeof p.exercise === 'string') {
    p.exercise = exerciseName({ id: p.exerciseId, name: p.exercise, instructions: '', safetyNotes: '', isCustom: !isBuiltInExercise(p.exerciseId) });
  }
  if (typeof p.kg === 'number') {
    p.change = formatSignedWeight(p.kg, units);
  }
  return t(i.key, p);
}

export function InsightRow({ insight, units }: { insight: Insight; units: WeightUnit }) {
  const t = useT();
  const tone = TONE[insight.tone];
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' }}>
      <Ionicons name={tone.icon} size={20} color={tone.color} style={{ marginTop: 1 }} />
      <AppText style={{ flex: 1 }}>{insightText(insight, t, units)}</AppText>
    </View>
  );
}

/** Home-screen card with the most relevant insights and a link to the weekly report. */
export function InsightsCard({ insights, units, max = 3 }: { insights: Insight[]; units: WeightUnit; max?: number }) {
  const t = useT();
  return (
    <Card style={{ gap: spacing.md }}>
      {insights.length === 0 ? (
        <AppText color={colors.textSecondary}>{t('insights.empty')}</AppText>
      ) : (
        insights.slice(0, max).map((i) => <InsightRow key={i.id} insight={i} units={units} />)
      )}
      <AppText variant="caption" color={colors.muted}>
        {t('insights.subtitle')}
      </AppText>
      <Button label={t('insights.openReport')} variant="secondary" onPress={() => router.push('/report')} />
    </Card>
  );
}
