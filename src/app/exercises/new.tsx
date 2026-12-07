import { router, useLocalSearchParams } from 'expo-router';
import { usePrefsStore } from '../../state/prefsStore';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { Alert, View } from 'react-native';
import { ScreenHeader } from '../../components/common';
import { AppText, Button, Chip, Field, Screen, SegmentedControl } from '../../components/ui';
import { defaultTargets } from '../../domain/defaults';
import { EXERCISE_EQUIPMENT, exerciseEquipmentLabel, loadTypeShortLabel, mechanicLabel, muscleLabel } from '../../domain/labels';
import { MUSCLE_GROUPS, type ExerciseEquipment, type ExerciseLoadType, type Mechanic, type MuscleGroup } from '../../domain/models';
import { fromDisplayWeight, parseDecimal, weightUnit } from '../../domain/units';
import { exerciseRepository } from '../../repositories/exerciseRepository';
import { dayProgramRepository } from '../../repositories/dayProgramRepository';
import { planRepository } from '../../repositories/planRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { useProfileStore } from '../../state/profileStore';
import { colors, spacing } from '../../theme';
import { errorText, useT } from '../../i18n';

const LOAD_TYPES: ExerciseLoadType[] = ['weighted', 'bodyweight', 'assisted', 'cardio'];

export default function NewExercise() {
  const db = useSQLiteContext();
  const t = useT();
  const params = useLocalSearchParams<{ pickFor?: 'plan' | 'workout' | 'program'; targetId?: string; name?: string; muscle?: string }>();
  const { pickFor, targetId } = params;
  const units = useProfileStore((s) => s.profile?.unitSystem ?? 'metric');
  // Opened from the picker's search: the typed name and the selected category are filled in.
  const [name, setName] = useState(typeof params.name === 'string' ? params.name : '');
  const [primary, setPrimary] = useState<MuscleGroup | null>(
    (MUSCLE_GROUPS as readonly string[]).includes(params.muscle ?? '') ? (params.muscle as MuscleGroup) : null,
  );
  const [secondary, setSecondary] = useState<MuscleGroup[]>([]);
  const [equipment, setEquipment] = useState<ExerciseEquipment>('machine');
  const [loadType, setLoadType] = useState<ExerciseLoadType>('weighted');
  const [mechanic, setMechanic] = useState<Mechanic>('isolation');
  const [incText, setIncText] = useState(units === 'metric' ? '2.5' : '5');
  const [saving, setSaving] = useState(false);

  const inc = parseDecimal(incText, { min: 0.1, max: units === 'metric' ? 20 : 45 });
  const valid = name.trim().length >= 2 && primary !== null && inc !== null;

  const save = async () => {
    if (!valid || !primary || inc === null) return;
    setSaving(true);
    try {
      const e = await exerciseRepository.createCustom(db, {
        name,
        primaryMuscle: primary,
        secondaryMuscles: secondary,
        equipment,
        loadType,
        mechanic,
        weightIncrementKg: Math.round(fromDisplayWeight(inc, units) * 100) / 100,
      });
      if (pickFor && targetId) {
        if (pickFor === 'plan') await planRepository.addExercise(db, targetId, e.id, defaultTargets(e, usePrefsStore.getState().defaultRestSeconds));
        else if (pickFor === 'program') await dayProgramRepository.addExercise(db, targetId, e.id, defaultTargets(e, usePrefsStore.getState().defaultRestSeconds), t('program.defaultName'));
        else await workoutRepository.addExercise(db, targetId, e.id, defaultTargets(e, usePrefsStore.getState().defaultRestSeconds));
        router.dismiss(2);
      } else {
        router.back();
      }
    } catch (err) {
      Alert.alert(t('common.status.couldNotSave'), errorText(err, t));
      setSaving(false);
    }
  };

  return (
    <Screen>
      <ScreenHeader title={t('exercises.create.title')} />
      <View style={{ gap: spacing.lg }}>
        <Field
          label={t('exercises.create.name')}
          value={name}
          onChangeText={setName}
          maxLength={60}
          placeholder={t('exercises.create.namePlaceholder')}
        />

        <View style={{ gap: spacing.xs }}>
          <AppText variant="label" color={colors.textSecondary}>
            {t('exercises.create.primary')}
          </AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {MUSCLE_GROUPS.map((m) => (
              <Chip
                key={m}
                label={muscleLabel(m)}
                selected={primary === m}
                onPress={() => {
                  setPrimary(m);
                  setSecondary(secondary.filter((x) => x !== m));
                }}
              />
            ))}
          </View>
        </View>

        <View style={{ gap: spacing.xs }}>
          <AppText variant="label" color={colors.textSecondary}>
            {t('exercises.create.secondary')}
          </AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {MUSCLE_GROUPS.filter((m) => m !== primary).map((m) => (
              <Chip
                key={m}
                label={muscleLabel(m)}
                selected={secondary.includes(m)}
                onPress={() => setSecondary(secondary.includes(m) ? secondary.filter((x) => x !== m) : [...secondary, m])}
              />
            ))}
          </View>
        </View>

        <View style={{ gap: spacing.xs }}>
          <AppText variant="label" color={colors.textSecondary}>
            {t('exercises.create.equipment')}
          </AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {EXERCISE_EQUIPMENT.map((e) => (
              <Chip key={e} label={exerciseEquipmentLabel(e)} selected={equipment === e} onPress={() => setEquipment(e)} />
            ))}
          </View>
        </View>

        <View style={{ gap: spacing.xs }}>
          <AppText variant="label" color={colors.textSecondary}>
            {t('exercises.create.load')}
          </AppText>
          {/* Four kinds (cardio = minutes + distance): chips wrap where long labels wouldn't fit a segmented bar. */}
          <View accessibilityLabel={t('exercises.create.loadType')} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {LOAD_TYPES.map((l) => (
              <Chip key={l} label={loadTypeShortLabel(l)} selected={loadType === l} onPress={() => setLoadType(l)} />
            ))}
          </View>
        </View>

        <SegmentedControl<Mechanic>
          accessibilityLabel={t('exercises.create.movementType')}
          value={mechanic}
          onChange={setMechanic}
          options={[
            { value: 'compound', label: mechanicLabel('compound') },
            { value: 'isolation', label: mechanicLabel('isolation') },
          ]}
        />

        <Field
          label={t('exercises.create.increment')}
          value={incText}
          onChangeText={setIncText}
          keyboardType="decimal-pad"
          suffix={weightUnit(units)}
          error={incText && inc === null ? t('exercises.create.incrementError') : null}
          hint={t('exercises.create.incrementHint')}
        />

        <Button label={t('exercises.create.save')} onPress={save} disabled={!valid} loading={saving} />
      </View>
    </Screen>
  );
}
