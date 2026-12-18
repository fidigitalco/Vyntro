import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppText,
  Button,
  Card,
  Chip,
  Field,
  OptionCard,
  ProgressBar,
  Screen,
  SegmentedControl,
} from '../components/ui';
import {
  equipmentDescription,
  equipmentLabel,
  EXPERIENCES,
  experienceDescription,
  experienceLabel,
  GOALS,
  goalDescription,
  goalLabel,
  muscleLabel,
  PROFILE_EQUIPMENT,
} from '../domain/labels';
import {
  FOCUS_AREAS,
  GOAL_PACES,
  LIMITATIONS,
  SESSION_MINUTES,
  type Equipment,
  type Experience,
  type FocusArea,
  type Goal,
  type GoalPace,
  type Limitation,
  type Sex,
  type UnitSystem,
} from '../domain/models';
import { ageFromBirthYear, estimateTargets, goalUsesPace, weeksToTarget } from '../domain/nutritionTargets';
import {
  cmToIn,
  energyUnit,
  fromDisplayEnergy,
  fromDisplayWater,
  fromDisplayWeight,
  inToCm,
  parseDecimal,
  round,
  toDisplayEnergy,
  toDisplayWeight,
  UNIT_PRESETS,
  waterNumber,
  waterTargetRange,
  waterUnit,
  weightUnit,
  type Units,
} from '../domain/units';
import { MAX_BODY_WEIGHT_KG, MIN_BODY_WEIGHT_KG } from '../repositories/bodyWeightRepository';
import { recommendedWaterMl, waterRepository } from '../repositories/waterRepository';
import { MAX_NAME_LENGTH } from '../repositories/profileRepository';
import { usePrefsStore } from '../state/prefsStore';
import { useProfileStore } from '../state/profileStore';
import { useUnits } from '../state/units';
import { colors, spacing } from '../theme';
import { nowIso } from '../lib/dates';
import { errorText, useT } from '../i18n';

type Step = 'welcome' | 'goal' | 'experience' | 'setup' | 'body' | 'focus' | 'targets';

const numText = (n: number | null | undefined) => (n === null || n === undefined ? '' : String(n));

export default function Onboarding() {
  const db = useSQLiteContext();
  const t = useT();
  const { edit, step: startStep } = useLocalSearchParams<{ edit?: string; step?: Step }>();
  const isEdit = edit === '1';
  const { profile, latestWeight, save } = useProfileStore();
  // New users: 5 short steps (goal → body → experience → days & equipment → targets).
  // Focus muscles are optional and set later from Profile (edit mode).
  // Editing one thing (opened from a row in "My summary"): show only that step. A new goal also
  // recalculates the targets (and its pace lives there), so the goal is followed by targets.
  const EDIT_ONLY: Partial<Record<Step, Step[]>> = {
    goal: ['goal', 'targets'],
    body: ['body'],
    experience: ['experience'],
    setup: ['setup'],
    focus: ['focus'],
    targets: ['targets'],
  };
  const steps: Step[] = isEdit
    ? ((startStep && EDIT_ONLY[startStep]) ?? ['goal', 'body', 'experience', 'setup', 'focus', 'targets'])
    : ['goal', 'body', 'experience', 'setup', 'targets'];

  // Profile can open a specific section ("My body", "Nutrition targets").
  const [stepIndex, setStepIndex] = useState(0);
  const step = steps[stepIndex];
  const [saving, setSaving] = useState(false);

  // ----- form state (prefilled from the existing profile in edit mode) -----
  const p = isEdit ? profile : null;
  const [goal, setGoal] = useState<Goal | null>(p?.goal ?? null);
  const [experience, setExperience] = useState<Experience | null>(p?.experience ?? null);
  const [days, setDays] = useState<number>(p?.daysPerWeek ?? 3);
  const [equipment, setEquipment] = useState<Equipment | null>(p?.equipment ?? null);
  const [units, setUnits] = useState<UnitSystem>(p?.unitSystem ?? 'metric');
  // Metric/Imperial here is the preset. Until it is switched, editing keeps the per-metric units from Settings → Units.
  const savedUnits = useUnits();
  const [unitsTouched, setUnitsTouched] = useState(false);
  const uu: Units = isEdit && !unitsTouched ? savedUnits : UNIT_PRESETS[units];
  const [nameText, setNameText] = useState(p?.name ?? '');
  const [ageText, setAgeText] = useState(numText(ageFromBirthYear(p?.birthYear ?? null)));
  const [heightCmText, setHeightCmText] = useState(p?.heightCm ? String(round(p.heightCm, 0)) : '');
  const [heightFtText, setHeightFtText] = useState(p?.heightCm ? String(Math.floor(cmToIn(p.heightCm) / 12)) : '');
  const [heightInText, setHeightInText] = useState(p?.heightCm ? String(Math.round(cmToIn(p.heightCm) % 12)) : '');
  const initialWeight = isEdit && latestWeight ? String(toDisplayWeight(latestWeight.weightKg, uu.weight)) : '';
  const [weightText, setWeightText] = useState(initialWeight);
  const [targetWeightText, setTargetWeightText] = useState(
    p?.targetWeightKg ? String(toDisplayWeight(p.targetWeightKg, uu.weight)) : '',
  );
  const [sex, setSex] = useState<Sex | 'skip'>(p ? (p.sex ?? 'skip') : 'skip');
  const [focus, setFocus] = useState<FocusArea[]>(p?.focusAreas ?? []);
  const [limitations, setLimitations] = useState<Limitation[]>(p?.limitations ?? []);
  const toggleLimitation = (l: Limitation) => setLimitations((cur) => (cur.includes(l) ? cur.filter((x) => x !== l) : [...cur, l]));
  const [sessionMinutes, setSessionMinutes] = useState<number | null>(p?.sessionMinutes ?? null);
  const [pace, setPace] = useState<GoalPace>(p?.goalPace ?? 'moderate');
  // Explicit choice required: 'all' (no priority) or 'custom' (≥1 group). Empty list is stored for 'all'.
  const [focusMode, setFocusMode] = useState<'unset' | 'all' | 'custom'>(
    p ? (p.focusAreas.length ? 'custom' : 'all') : 'unset',
  );
  const toggleFocus = (a: FocusArea) => {
    const nextFocus = focus.includes(a) ? focus.filter((x) => x !== a) : [...focus, a];
    setFocus(nextFocus);
    setFocusMode(nextFocus.length ? 'custom' : 'unset');
  };
  const chooseAllFocus = () => {
    setFocus([]);
    setFocusMode('all');
  };
  // Calories are stored in kcal; with kJ chosen, the target is shown and typed in kJ and converted on save.
  const energyText = (kcal: number | null | undefined, eu = uu.energy) => numText(kcal === null || kcal === undefined ? kcal : toDisplayEnergy(kcal, eu));
  const [calText, setCalText] = useState(energyText(p?.calorieTarget));
  const [proteinText, setProteinText] = useState(numText(p?.proteinTargetG));
  // Daily water: empty = follow the recommendation for your body weight.
  const [waterText, setWaterText] = useState('');
  useEffect(() => {
    if (!isEdit) return;
    waterRepository
      .hasCustomTarget(db)
      .then(async (custom) => {
        if (!custom) return;
        const ml = await waterRepository.target(db);
        setWaterText(waterNumber(ml, uu.water));
      })
      .catch(() => {});
    // Only on open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [carbsText, setCarbsText] = useState(numText(p?.carbsTargetG));
  const [fatText, setFatText] = useState(numText(p?.fatTargetG));
  // A changed goal gets fresh targets; otherwise the saved ones are kept.
  const [targetsTouched, setTargetsTouched] = useState(isEdit && startStep !== 'goal');

  // ----- parsing + validation for the body step -----
  const body = useMemo(() => {
    const errors: Record<string, string> = {};
    const age = ageText ? parseDecimal(ageText, { min: 13, max: 100 }) : null;
    if (ageText && (age === null || !Number.isInteger(age))) errors.age = t('onboarding.body.errorAge');

    let heightCm: number | null = null;
    if (uu.length === 'cm') {
      if (heightCmText) {
        heightCm = parseDecimal(heightCmText, { min: 100, max: 250 });
        if (heightCm === null) errors.height = t('onboarding.body.errorHeightCm');
      }
    } else if (heightFtText || heightInText) {
      const ft = parseDecimal(heightFtText || '0', { min: 3, max: 8 });
      const inch = parseDecimal(heightInText || '0', { min: 0, max: 11.9 });
      if (ft === null || inch === null) errors.height = t('onboarding.body.errorHeightFtIn');
      else heightCm = inToCm(ft * 12 + inch);
    }

    const wMin = toDisplayWeight(MIN_BODY_WEIGHT_KG, uu.weight);
    const wMax = toDisplayWeight(MAX_BODY_WEIGHT_KG, uu.weight);
    let weightKg: number | null = null;
    if (weightText) {
      const w = parseDecimal(weightText, { min: wMin, max: wMax });
      if (w === null) errors.weight = t('onboarding.body.errorWeight', { min: wMin, max: wMax, unit: weightUnit(uu.weight) });
      else weightKg = fromDisplayWeight(w, uu.weight);
    }
    let targetWeightKg: number | null = null;
    if (targetWeightText) {
      const w = parseDecimal(targetWeightText, { min: wMin, max: wMax });
      if (w === null) errors.targetWeight = t('onboarding.body.errorWeight', { min: wMin, max: wMax, unit: weightUnit(uu.weight) });
      else targetWeightKg = fromDisplayWeight(w, uu.weight);
    }
    return { errors, age: age !== null ? Math.round(age) : null, heightCm, weightKg, targetWeightKg };
  }, [ageText, heightCmText, heightFtText, heightInText, weightText, targetWeightText, uu.length, uu.weight, t]);

  const estimateFor = (forPace: GoalPace) =>
    estimateTargets({
      goal: goal ?? 'maintain',
      daysPerWeek: days,
      weightKg: body.weightKg,
      heightCm: body.heightCm,
      age: body.age,
      sex: sex === 'skip' ? null : sex,
      pace: forPace,
    });
  const estimate = estimateFor(pace);

  const applyEstimate = (e = estimate) => {
    setCalText(energyText(e.calories));
    setProteinText(numText(e.proteinG));
    setCarbsText(numText(e.carbsG));
    setFatText(numText(e.fatG));
  };

  // A new pace changes the calorie target right away.
  const choosePace = (next: GoalPace) => {
    setPace(next);
    const e = estimateFor(next);
    if (e.calories !== null) {
      setCalText(energyText(e.calories));
      setCarbsText(numText(e.carbsG));
      setFatText(numText(e.fatG));
    }
  };
  const currentWeightKg = body.weightKg ?? latestWeight?.weightKg ?? null;
  const weeks = weeksToTarget(currentWeightKg, body.targetWeightKg, estimate.breakdown.weeklyKg);
  const weeklyText =
    estimate.breakdown.weeklyKg !== null
      ? `${toDisplayWeight(Math.abs(estimate.breakdown.weeklyKg), uu.weight)} ${weightUnit(uu.weight)}`
      : null;

  const targets = useMemo(() => {
    const errors: Record<string, string> = {};
    const parse = (text: string, key: string, max: number) => {
      if (!text) return null;
      const v = parseDecimal(text, { min: 0, max });
      if (v === null) errors[key] = t('onboarding.targets.errorNumber', { max });
      return v === null ? null : Math.round(v);
    };
    return {
      calories: parse(calText, 'calories', toDisplayEnergy(10000, uu.energy)),
      protein: parse(proteinText, 'protein', 500),
      carbs: parse(carbsText, 'carbs', 1500),
      fat: parse(fatText, 'fat', 500),
      errors,
    };
  }, [calText, proteinText, carbsText, fatText, uu.energy, t]);
  const calorieTargetKcal = targets.calories === null ? null : Math.round(fromDisplayEnergy(targets.calories, uu.energy));

  // Water target typed in ml (fl oz for imperial); null = recommended.
  const waterRecommended = recommendedWaterMl(body.weightKg ?? latestWeight?.weightKg ?? null, sex === 'skip' ? null : sex);
  const waterTyped = parseDecimal(waterText, waterTargetRange(uu.water));
  const waterMl = waterText.trim() && waterTyped !== null ? fromDisplayWater(waterTyped, uu.water) : null;
  const waterError = waterText.trim() !== '' && waterTyped === null;
  const waterShow = (ml: number) => `${waterNumber(ml, uu.water)} ${waterUnit(uu.water)}`;

  const canContinue = (() => {
    switch (step) {
      case 'goal':
        return goal !== null;
      case 'experience':
        return experience !== null;
      case 'setup':
        return equipment !== null;
      case 'body':
        // The app is personal: a name is required.
        return Object.keys(body.errors).length === 0 && nameText.trim().length > 0;
      case 'focus':
        return focusMode !== 'unset';
      case 'targets':
        return Object.keys(targets.errors).length === 0 && !waterError;
      default:
        return true;
    }
  })();

  const switchUnits = (next: UnitSystem) => {
    if (next === units && unitsTouched) return;
    const to = UNIT_PRESETS[next];
    // Convert anything already typed so the user doesn't have to re-enter it.
    const convertW = (text: string) => {
      const v = parseDecimal(text);
      return v === null ? text : String(toDisplayWeight(fromDisplayWeight(v, uu.weight), to.weight));
    };
    const cal = parseDecimal(calText);
    if (cal !== null) setCalText(energyText(fromDisplayEnergy(cal, uu.energy), to.energy));
    const water = parseDecimal(waterText);
    if (water !== null) setWaterText(waterNumber(fromDisplayWater(water, uu.water), to.water));
    setWeightText(convertW(weightText));
    setTargetWeightText(convertW(targetWeightText));
    if (body.heightCm) {
      const totalIn = cmToIn(body.heightCm);
      setHeightCmText(String(Math.round(body.heightCm)));
      setHeightFtText(String(Math.floor(totalIn / 12)));
      setHeightInText(String(Math.round(totalIn % 12)));
    }
    setUnits(next);
    setUnitsTouched(true);
  };

  const next = async () => {
    // Fill in calculated targets on the way to the targets step (until the user edits them).
    if (steps[stepIndex + 1] === 'targets' && !targetsTouched) applyEstimate();
    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
      return;
    }
    // Final step → persist.
    if (!goal || !experience || !equipment) return;
    setSaving(true);
    try {
      const weightChanged = !isEdit || weightText !== initialWeight;
      await save(
        db,
        {
          name: nameText.trim() || null,
          goal,
          experience,
          daysPerWeek: days,
          equipment,
          unitSystem: units,
          birthYear: body.age ? new Date().getFullYear() - body.age : null,
          heightCm: body.heightCm ? round(body.heightCm, 1) : null,
          sex: sex === 'skip' ? null : sex,
          targetWeightKg: body.targetWeightKg ? round(body.targetWeightKg, 2) : null,
          focusAreas: focus,
          limitations,
          sessionMinutes,
          goalPace: pace,
          calorieTarget: calorieTargetKcal,
          proteinTargetG: targets.protein,
          carbsTargetG: targets.carbs,
          fatTargetG: targets.fat,
          progressionEnabled: profile?.progressionEnabled ?? true,
          onboardingCompletedAt: profile?.onboardingCompletedAt ?? nowIso(),
        },
        weightChanged && body.weightKg ? round(body.weightKg, 2) : null,
      );
      // Choosing Metric/Imperial here sets every per-metric unit to that preset.
      if (!isEdit || unitsTouched) await usePrefsStore.getState().update(db, { units: { ...UNIT_PRESETS[units] } });
      if (waterMl !== null) await waterRepository.setTarget(db, waterMl);
      else await waterRepository.clearTarget(db);
      if (isEdit) router.back();
      else router.replace('/today');
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
    } finally {
      setSaving(false);
    }
  };

  const back = () => {
    if (stepIndex > 0) setStepIndex(stepIndex - 1);
    else if (isEdit) router.back();
  };

  const showBack = stepIndex > 0 || isEdit;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {step !== 'welcome' ? (
          <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.sm, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 44 }}>
              {showBack ? (
                <Pressable
                  onPress={back}
                  accessibilityRole="button"
                  accessibilityLabel={stepIndex === 0 ? t('common.actions.close') : t('common.actions.back')}
                  hitSlop={12}
                  style={{ width: 44, height: 44, justifyContent: 'center' }}
                >
                  <Ionicons name={stepIndex === 0 ? 'close' : 'chevron-back'} size={26} color={colors.text} />
                </Pressable>
              ) : null}
              {steps.length > 1 ? (
                <AppText variant="label" color={colors.textSecondary} style={{ marginLeft: 'auto' }}>
                  {t(isEdit ? 'onboarding.stepOfEdit' : 'onboarding.stepOf', { current: stepIndex + 1, total: steps.length })}
                </AppText>
              ) : null}
            </View>
            {steps.length > 1 ? <ProgressBar value={stepIndex + 1} max={steps.length} label={t('onboarding.progressLabel')} /> : null}
          </View>
        ) : null}

        <Screen edges={[]} keyboardAware={false} contentStyle={{ paddingTop: spacing.xl, gap: spacing.md, flexGrow: 1 }}>

          {step === 'goal' && (
            <>
              <StepTitle title={t('onboarding.goal.title')} subtitle={t('onboarding.goal.subtitle')} />
              {GOALS.map((g) => (
                <OptionCard key={g} title={goalLabel(g)} description={goalDescription(g)} selected={goal === g} onPress={() => setGoal(g)} />
              ))}
            </>
          )}

          {step === 'experience' && (
            <>
              <StepTitle title={t('onboarding.experience.title')} subtitle={t('onboarding.experience.subtitle')} />
              {EXPERIENCES.map((x) => (
                <OptionCard
                  key={x}
                  title={experienceLabel(x)}
                  description={experienceDescription(x)}
                  selected={experience === x}
                  onPress={() => setExperience(x)}
                />
              ))}
              <AppText variant="label" color={colors.textSecondary} style={{ marginTop: spacing.md }}>
                {t('onboarding.limitations.title')}
              </AppText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
                <Chip label={t('onboarding.limitations.none')} selected={limitations.length === 0} onPress={() => setLimitations([])} />
                {LIMITATIONS.map((l) => (
                  <Chip key={l} label={t(`onboarding.limitations.${l}`)} selected={limitations.includes(l)} onPress={() => toggleLimitation(l)} />
                ))}
              </View>
              <AppText variant="caption" color={colors.muted}>
                {limitations.length ? t('onboarding.limitations.chosen') : t('onboarding.limitations.hint')}
              </AppText>
            </>
          )}

          {step === 'setup' && (
            <>
              <StepTitle title={t('onboarding.setup.title')} />
              <AppText variant="label" color={colors.textSecondary}>
                {t('onboarding.setup.daysPerWeek')}
              </AppText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }} accessibilityRole="radiogroup">
                {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                  <Chip key={d} label={`${d}`} selected={days === d} onPress={() => setDays(d)} />
                ))}
              </View>
              {days >= 6 ? (
                <AppText variant="caption" color={colors.warning}>
                  {t('onboarding.setup.highFrequencyWarning')}
                </AppText>
              ) : null}
              <AppText variant="label" color={colors.textSecondary} style={{ marginTop: spacing.md }}>
                {t('onboarding.setup.sessionLength')}
              </AppText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }} accessibilityRole="radiogroup">
                {SESSION_MINUTES.map((m) => (
                  <Chip key={m} label={t('onboarding.setup.minutes', { count: m })} selected={sessionMinutes === m} onPress={() => setSessionMinutes(m)} />
                ))}
                <Chip label={t('onboarding.setup.noLimit')} selected={sessionMinutes === null} onPress={() => setSessionMinutes(null)} />
              </View>
              <AppText variant="caption" color={colors.muted}>
                {t('onboarding.setup.sessionHint')}
              </AppText>
              <AppText variant="label" color={colors.textSecondary} style={{ marginTop: spacing.md }}>
                {t('onboarding.setup.equipment')}
              </AppText>
              {PROFILE_EQUIPMENT.map((q) => (
                <OptionCard
                  key={q}
                  title={equipmentLabel(q)}
                  description={equipmentDescription(q)}
                  selected={equipment === q}
                  onPress={() => setEquipment(q)}
                />
              ))}
            </>
          )}

          {step === 'body' && (
            <>
              <StepTitle
                title={t('onboarding.body.title')}
                subtitle={t('onboarding.body.subtitle')}
              />
              <Field
                label={t('onboarding.body.name')}
                value={nameText}
                onChangeText={setNameText}
                placeholder={t('onboarding.body.namePlaceholder')}
                autoCapitalize="words"
                autoComplete="given-name"
                textContentType="givenName"
                maxLength={MAX_NAME_LENGTH}
                hint={nameText.trim() ? undefined : t('onboarding.body.errorName')}
              />
              {/* Units sit right above the fields they change, so switching visibly updates them. */}
              <View style={{ gap: spacing.xs }}>
                <AppText variant="label" color={colors.textSecondary}>
                  {t('onboarding.setup.units')}
                </AppText>
                <SegmentedControl
                  accessibilityLabel={t('onboarding.setup.units')}
                  value={units}
                  onChange={switchUnits}
                  options={[
                    { value: 'metric', label: t('common.unitSystem.metric') },
                    { value: 'imperial', label: t('common.unitSystem.imperial') },
                  ]}
                />
                <AppText variant="caption" color={colors.muted}>
                  {t('onboarding.body.unitsHint')}
                </AppText>
              </View>
              <Field
                label={t('onboarding.body.age')}
                value={ageText}
                onChangeText={setAgeText}
                keyboardType="number-pad"
                suffix={t('common.units.years')}
                error={body.errors.age}
                hint={t('onboarding.body.whyCalories')}
              />
              {uu.length === 'cm' ? (
                <Field
                  label={t('onboarding.body.height')}
                  value={heightCmText}
                  onChangeText={setHeightCmText}
                  keyboardType="decimal-pad"
                  suffix={t('common.units.cm')}
                  error={body.errors.height}
                  hint={t('onboarding.body.whyCalories')}
                />
              ) : (
                <View style={{ gap: spacing.xs }}>
                  <View style={{ flexDirection: 'row', gap: spacing.md }}>
                    <Field
                      label={t('onboarding.body.height')}
                      value={heightFtText}
                      onChangeText={setHeightFtText}
                      keyboardType="number-pad"
                      suffix={t('common.units.ft')}
                      style={{ flex: 1 }}
                    />
                    <Field
                      label=" "
                      accessibilityLabel={t('onboarding.body.heightInches')}
                      value={heightInText}
                      onChangeText={setHeightInText}
                      keyboardType="decimal-pad"
                      suffix={t('common.units.in')}
                      style={{ flex: 1 }}
                    />
                  </View>
                  {body.errors.height ? (
                    <AppText variant="caption" color={colors.error}>
                      {body.errors.height}
                    </AppText>
                  ) : null}
                </View>
              )}
              <Field
                label={t('onboarding.body.currentWeight')}
                value={weightText}
                onChangeText={setWeightText}
                keyboardType="decimal-pad"
                suffix={weightUnit(uu.weight)}
                error={body.errors.weight}
                hint={isEdit ? t('onboarding.body.weightHint') : t('onboarding.body.whyWeight')}
              />
              <Field
                label={t('onboarding.body.targetWeight')}
                value={targetWeightText}
                onChangeText={setTargetWeightText}
                keyboardType="decimal-pad"
                suffix={weightUnit(uu.weight)}
                error={body.errors.targetWeight}
                hint={t('onboarding.body.whyTarget')}
              />
              <AppText variant="label" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
                {t('onboarding.body.sexLabel')}
              </AppText>
              <SegmentedControl
                accessibilityLabel={t('onboarding.body.sexA11y')}
                value={sex}
                onChange={setSex}
                options={[
                  { value: 'female', label: t('common.sex.female') },
                  { value: 'male', label: t('common.sex.male') },
                  { value: 'skip', label: t('common.sex.skip') },
                ]}
              />
              <AppText variant="caption" color={colors.muted}>
                {t('onboarding.body.sexNote')}
              </AppText>
            </>
          )}

          {step === 'focus' && (
            <>
              <StepTitle
                title={t('onboarding.focus.title')}
                subtitle={t('onboarding.focus.subtitle')}
              />
              <OptionCard
                title={t('common.allMuscleGroups')}
                description={t('onboarding.focus.allDescription')}
                selected={focusMode === 'all'}
                onPress={chooseAllFocus}
              />
              <AppText variant="label" color={colors.textSecondary} style={{ marginTop: spacing.md }}>
                {t('onboarding.focus.orChoose')}
              </AppText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
                {FOCUS_AREAS.map((a) => (
                  <Chip key={a} label={muscleLabel(a)} selected={focus.includes(a)} onPress={() => toggleFocus(a)} />
                ))}
              </View>
              {focusMode === 'custom' ? (
                <AppText variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
                  {t('onboarding.focus.prioritising', { count: focus.length })}
                </AppText>
              ) : focusMode === 'unset' ? (
                <AppText variant="caption" color={colors.muted} style={{ marginTop: spacing.sm }}>
                  {t('onboarding.focus.makeChoice')}
                </AppText>
              ) : null}
            </>
          )}

          {step === 'targets' && (
            <>
              <StepTitle title={t('onboarding.targets.title')} subtitle={t('onboarding.targets.subtitle')} />
              {goal && goalUsesPace(goal) ? (
                <Card style={{ gap: spacing.sm }}>
                  <AppText variant="label">{t(goal === 'lose_fat' ? 'onboarding.pace.titleLose' : 'onboarding.pace.titleGain')}</AppText>
                  <SegmentedControl<GoalPace>
                    accessibilityLabel={t(goal === 'lose_fat' ? 'onboarding.pace.titleLose' : 'onboarding.pace.titleGain')}
                    value={pace}
                    onChange={choosePace}
                    options={GOAL_PACES.map((v) => ({ value: v, label: t(`onboarding.pace.${v}`) }))}
                  />
                  {weeklyText ? (
                    <AppText variant="caption" color={colors.textSecondary}>
                      {t(goal === 'lose_fat' ? 'onboarding.pace.perWeekLose' : 'onboarding.pace.perWeekGain', { amount: weeklyText })}
                      {weeks ? ` ${t('onboarding.pace.eta', { count: weeks })}` : ''}
                    </AppText>
                  ) : (
                    <AppText variant="caption" color={colors.muted}>
                      {t('onboarding.pace.needBody')}
                    </AppText>
                  )}
                  {estimate.breakdown.limitedByFloor ? (
                    <AppText variant="caption" color={colors.warning}>
                      {t('onboarding.pace.floor')}
                    </AppText>
                  ) : pace === 'fast' ? (
                    <AppText variant="caption" color={colors.muted}>
                      {t(goal === 'lose_fat' ? 'onboarding.pace.fastLose' : 'onboarding.pace.fastGain')}
                    </AppText>
                  ) : null}
                </Card>
              ) : null}
              {estimate.calories === null ? (
                <Card>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {estimate.proteinG
                      ? t('onboarding.targets.needAgeHeight')
                      : t('onboarding.targets.needAll')}
                  </AppText>
                </Card>
              ) : estimate.usedSexNeutralFormula ? (
                <AppText variant="caption" color={colors.muted}>
                  {t('onboarding.targets.sexNeutral')}
                </AppText>
              ) : null}
              <Field label={t('onboarding.targets.protein')} value={proteinText} onChangeText={(v) => { setTargetsTouched(true); setProteinText(v); }} keyboardType="number-pad" suffix={t('common.units.g')} error={targets.errors.protein} />
              <Field label={t('onboarding.targets.calories')} value={calText} onChangeText={(v) => { setTargetsTouched(true); setCalText(v); }} keyboardType="number-pad" suffix={energyUnit(uu.energy)} error={targets.errors.calories} hint={t('onboarding.targets.caloriesHint')} />
              <View style={{ flexDirection: 'row', gap: spacing.md }}>
                <Field label={t('onboarding.targets.carbs')} value={carbsText} onChangeText={(v) => { setTargetsTouched(true); setCarbsText(v); }} keyboardType="number-pad" suffix={t('common.units.g')} error={targets.errors.carbs} style={{ flex: 1 }} />
                <Field label={t('onboarding.targets.fat')} value={fatText} onChangeText={(v) => { setTargetsTouched(true); setFatText(v); }} keyboardType="number-pad" suffix={t('common.units.g')} error={targets.errors.fat} style={{ flex: 1 }} />
              </View>
              <Field
                label={t('water.target')}
                value={waterText}
                onChangeText={setWaterText}
                keyboardType={uu.water === 'l' ? 'decimal-pad' : 'number-pad'}
                placeholder={waterNumber(waterRecommended, uu.water)}
                suffix={waterUnit(uu.water)}
                error={waterError ? t('errors.waterTarget') : null}
                hint={t('water.recommendedHint', { amount: waterShow(waterRecommended) })}
              />
              {isEdit &&
              estimate.proteinG !== null &&
              (targets.protein !== estimate.proteinG || (estimate.calories !== null && targets.calories !== toDisplayEnergy(estimate.calories, uu.energy))) ? (
                <AppText variant="caption" color={colors.warning}>
                  {t('onboarding.targets.differ', {
                    protein: estimate.proteinG,
                    calories:
                      estimate.calories !== null ? t('onboarding.targets.differCalories', { calories: toDisplayEnergy(estimate.calories, uu.energy), energyUnit: energyUnit(uu.energy) }) : '',
                  })}
                </AppText>
              ) : null}
              {estimate.proteinG !== null && body.weightKg ? (
                <Card style={{ gap: spacing.xs }}>
                  <AppText variant="label">{t('onboarding.targets.howCalculated')}</AppText>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {t('onboarding.targets.proteinCalc', {
                      perKg: estimate.breakdown.proteinPerKg,
                      weight: round(body.weightKg, 1),
                      protein: estimate.proteinG,
                    })}
                  </AppText>
                  {estimate.calories !== null && estimate.breakdown.bmr !== null ? (
                    <>
                      <AppText variant="caption" color={colors.textSecondary}>
                        {t('onboarding.targets.caloriesCalc', {
                          bmr: toDisplayEnergy(estimate.breakdown.bmr, uu.energy),
                          activity: estimate.breakdown.activityFactor ?? '',
                          days,
                          tdee: estimate.breakdown.tdee !== null ? toDisplayEnergy(estimate.breakdown.tdee, uu.energy) : '',
                          goal: estimate.breakdown.goalDelta
                            ? `${estimate.breakdown.goalDelta > 0 ? '+' : '−'}${toDisplayEnergy(Math.abs(estimate.breakdown.goalDelta), uu.energy)}`
                            : '±0',
                          calories: toDisplayEnergy(estimate.calories, uu.energy),
                          energyUnit: energyUnit(uu.energy),
                        })}
                      </AppText>
                      <AppText variant="caption" color={colors.textSecondary}>
                        {t('onboarding.targets.fatCarbs', { fat: estimate.fatG ?? '', carbs: estimate.carbsG ?? '' })}
                      </AppText>
                    </>
                  ) : null}
                  <Button label={t('onboarding.targets.useEstimate')} variant="ghost" onPress={() => applyEstimate()} />
                </Card>
              ) : null}
              <AppText variant="caption" color={colors.muted}>
                {t('common.disclaimer')}
              </AppText>
            </>
          )}
        </Screen>

        <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.md, paddingTop: spacing.sm }}>
          <Button
            label={
              step === 'welcome'
                ? t('onboarding.getStarted')
                : stepIndex === steps.length - 1
                  ? isEdit
                    ? t('common.actions.saveChanges')
                    : t('common.actions.finish')
                  : t('common.actions.continue')
            }
            onPress={next}
            disabled={!canContinue}
            loading={saving}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function StepTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={{ gap: spacing.xs, marginBottom: spacing.sm }}>
      <AppText variant="title" accessibilityRole="header">
        {title}
      </AppText>
      {subtitle ? <AppText color={colors.textSecondary}>{subtitle}</AppText> : null}
    </View>
  );
}

