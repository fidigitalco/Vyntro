import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';
import { HBarRow } from '../components/charts';
import { IconButton, Pill, ProGate, ScreenHeader, Stepper } from '../components/common';
import { AppText, Button, Card, Divider, Row, Screen, SectionHeader, SegmentedControl } from '../components/ui';
import { EXERCISE_SEED } from '../data/exercises';
import { muscleLabel } from '../domain/labels';
import type { MuscleGroup } from '../domain/models';
import { DEFAULT_VOLUME_GUIDANCE, weeklyVolume, type MuscleVolume, type VolumeGuidance, type VolumeLevel } from '../domain/volume';
import { formatDate, useT, type TFunction } from '../i18n';
import { exerciseName } from '../i18n/exercises';
import { startOfWeek } from '../lib/dates';
import { SETTINGS_KEYS, settingsRepository } from '../repositories/settingsRepository';
import { workoutRepository } from '../repositories/workoutRepository';
import { useProfileStore } from '../state/profileStore';
import { useProStore } from '../state/proStore';
import { colors, spacing } from '../theme';

const SEED_IDS = new Set(EXERCISE_SEED.map((e) => e.id));
/** Contribution rows carry the stored (English) name; built-ins are shown in the current language. */
const localName = (id: string, name: string) =>
  exerciseName({ id, name, instructions: '', safetyNotes: '', isCustom: !SEED_IDS.has(id) });
const LEVEL_COLOR: Record<VolumeLevel, string> = { none: colors.muted, low: colors.warning, moderate: colors.secondary, high: colors.primary };

function weekLabel(offset: number, t: TFunction) {
  if (offset === 0) return t('volume.thisWeek');
  if (offset === -1) return t('volume.lastWeek');
  const s = startOfWeek();
  s.setDate(s.getDate() + offset * 7);
  return t('volume.weekOf', { date: formatDate(s, { month: 'short', day: 'numeric' }) });
}

export default function Volume() {
  const t = useT();
  const db = useSQLiteContext();
  const isPro = useProStore((s) => s.isPro);
  const focus = useProfileStore((s) => s.profile?.focusAreas ?? []);
  const [offset, setOffset] = useState(0);
  const [data, setData] = useState<MuscleVolume[]>([]);
  const [guidance, setGuidance] = useState<VolumeGuidance>(DEFAULT_VOLUME_GUIDANCE);
  const [secondary, setSecondary] = useState(0);
  const [open, setOpen] = useState<MuscleGroup | null>(null);
  const [editing, setEditing] = useState(false);

  const load = useCallback(async () => {
    const g = await settingsRepository.get(db, SETTINGS_KEYS.volumeGuidance, DEFAULT_VOLUME_GUIDANCE);
    const f = await settingsRepository.get(db, SETTINGS_KEYS.secondaryFactor, 0);
    setGuidance(g);
    setSecondary(f);
    const start = startOfWeek();
    start.setDate(start.getDate() + offset * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);
    const sets = await workoutRepository.volumeSets(db, start.toISOString(), end.toISOString());
    setData(weeklyVolume(sets, { guidance: g, secondaryFactor: f }));
  }, [db, offset]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const saveSettings = async (g: VolumeGuidance, f: number) => {
    await settingsRepository.set(db, SETTINGS_KEYS.volumeGuidance, g);
    await settingsRepository.set(db, SETTINGS_KEYS.secondaryFactor, f);
    setEditing(false);
    load();
  };

  const max = Math.max(guidance.highAbove + 4, ...data.map((d) => d.sets));
  const totalSets = data.reduce((n, d) => n + d.sets, 0);
  const lows = data.filter((d) => d.level === 'none' || d.level === 'low');

  return (
    <Screen>
      <ScreenHeader title={t('volume.title')} subtitle={t('volume.subtitle')} />

      <Row style={{ justifyContent: 'space-between' }}>
        <IconButton icon="chevron-back" label={t('volume.previousWeek')} onPress={() => setOffset(offset - 1)} disabled={!isPro} />
        <AppText variant="bodyStrong">{weekLabel(offset, t)}</AppText>
        <IconButton icon="chevron-forward" label={t('volume.nextWeek')} onPress={() => setOffset(offset + 1)} disabled={offset >= 0} />
      </Row>
      {!isPro ? (
        <AppText variant="caption" color={colors.muted} style={{ textAlign: 'center' }}>
          {t('volume.pastWeeksPro')}
        </AppText>
      ) : null}

      <Card style={{ gap: spacing.md, marginTop: spacing.md }}>
        {totalSets === 0 ? (
          <AppText color={colors.textSecondary}>{t('volume.empty')}</AppText>
        ) : (
          data.map((m) => (
            <Pressable
              key={m.muscle}
              onPress={() => setOpen(open === m.muscle ? null : m.muscle)}
              accessibilityRole="button"
              accessibilityLabel={t('volume.rowA11y', {
                muscle: muscleLabel(m.muscle),
                count: m.sets,
                level: t(`volume.levels.${m.level}`),
                frequency: m.frequency,
              })}
              style={{ gap: spacing.xs }}
            >
              <HBarRow
                label={focus.includes(m.muscle) ? t('volume.focusMark', { muscle: muscleLabel(m.muscle) }) : muscleLabel(m.muscle)}
                value={m.sets}
                max={max}
                valueLabel={t('volume.rowValue', { count: m.sets, frequency: m.frequency, level: t(`volume.levels.${m.level}`) })}
                color={LEVEL_COLOR[m.level]}
                band={[guidance.lowBelow, guidance.highAbove]}
              />
              {open === m.muscle ? (
                isPro ? (
                  <View style={{ paddingLeft: spacing.sm, gap: 2 }}>
                    {m.contributions.length === 0 ? (
                      <AppText variant="caption" color={colors.muted}>
                        {t('volume.noContributions')}
                      </AppText>
                    ) : (
                      m.contributions.map((c) => (
                        <AppText key={`${c.exerciseId}${c.role}`} variant="caption" color={colors.textSecondary}>
                          {t(c.role === 'secondary' ? 'volume.contributionSecondary' : 'volume.contributionPrimary', {
                            name: localName(c.exerciseId, c.exerciseName),
                            count: c.sets,
                          })}
                        </AppText>
                      ))
                    )}
                  </View>
                ) : (
                  <AppText variant="caption" color={colors.muted} style={{ paddingLeft: spacing.sm }}>
                    {t('volume.breakdownPro')}
                  </AppText>
                )
              ) : null}
            </Pressable>
          ))
        )}
        {totalSets > 0 ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            <Pill label={t('volume.band', { low: guidance.lowBelow, high: guidance.highAbove })} />
            {focus.length ? <Pill label={t('volume.focusPill')} color={colors.primary} /> : null}
          </View>
        ) : null}
      </Card>

      {totalSets > 0 && lows.length > 0 && offset === 0 ? (
        <Card style={{ marginTop: spacing.md }}>
          <AppText variant="caption" color={colors.textSecondary}>
            {t(lows.length > 3 ? 'volume.lowNoteOthers' : 'volume.lowNote', {
              muscles: lows
                .slice(0, 3)
                .map((l) => muscleLabel(l.muscle).toLocaleLowerCase())
                .join(', '),
            })}
          </AppText>
        </Card>
      ) : null}

      <SectionHeader title={t('volume.howCounted')} />
      <Card style={{ gap: spacing.sm }}>
        <AppText variant="caption" color={colors.textSecondary}>
          {[
            t('volume.rules.hardSet'),
            t('volume.rules.primary'),
            secondary > 0 ? t('volume.rules.secondaryCredit', { credit: secondary }) : t('volume.rules.secondaryNone'),
            t('volume.rules.frequency'),
          ].join('\n')}
        </AppText>
        <AppText variant="caption" color={colors.muted}>
          {t('volume.bandsNote')}
        </AppText>
      </Card>

      <SectionHeader title={t('volume.guidanceRanges')} />
      {isPro ? (
        editing ? (
          <GuidanceEditor initial={guidance} initialSecondary={secondary} onSave={saveSettings} onCancel={() => setEditing(false)} />
        ) : (
          <Card style={{ gap: spacing.sm }}>
            <AppText color={colors.textSecondary}>
              {t('volume.guidanceSummary', { low: guidance.lowBelow, high: guidance.highAbove, credit: secondary })}
            </AppText>
            <Button label={t('volume.adjust')} variant="secondary" onPress={() => setEditing(true)} />
          </Card>
        )
      ) : (
        <ProGate title={t('volume.gateTitle')} description={t('volume.gateDescription')} />
      )}
    </Screen>
  );
}

function GuidanceEditor({
  initial,
  initialSecondary,
  onSave,
  onCancel,
}: {
  initial: VolumeGuidance;
  initialSecondary: number;
  onSave: (g: VolumeGuidance, f: number) => void;
  onCancel: () => void;
}) {
  const t = useT();
  const [g, setG] = useState(initial);
  const [f, setF] = useState(initialSecondary);
  return (
    <Card style={{ gap: spacing.md }}>
      <Row>
        <Stepper label={t('volume.lowBelow')} value={g.lowBelow} min={1} max={g.highAbove - 1} onChange={(v) => setG({ ...g, lowBelow: v })} />
        <Stepper label={t('volume.highAbove')} value={g.highAbove} min={g.lowBelow + 1} max={40} onChange={(v) => setG({ ...g, highAbove: v })} />
      </Row>
      <AppText variant="caption" color={colors.textSecondary}>
        {t('volume.secondaryCredit')}
      </AppText>
      <SegmentedControl<string>
        accessibilityLabel={t('volume.secondaryCredit')}
        value={String(f)}
        onChange={(v) => setF(Number(v))}
        options={[
          { value: '0', label: t('volume.creditNone') },
          { value: '0.5', label: t('volume.creditHalf') },
        ]}
      />
      <Divider />
      <Row style={{ gap: spacing.sm }}>
        <Button label={t('common.actions.reset')} variant="ghost" onPress={() => { setG(DEFAULT_VOLUME_GUIDANCE); setF(0); }} style={{ flex: 1 }} />
        <Button label={t('common.actions.cancel')} variant="secondary" onPress={onCancel} style={{ flex: 1 }} />
        <Button label={t('common.actions.save')} onPress={() => onSave(g, f)} style={{ flex: 1 }} />
      </Row>
    </Card>
  );
}
