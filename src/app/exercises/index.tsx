import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { usePrefsStore } from '../../state/prefsStore';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useMemo, useState } from 'react';
import { Alert, ScrollView, SectionList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ListRow, ScreenHeader } from '../../components/common';
import { ExerciseMotion } from '../../components/ExerciseMotion';
import { AppText, Button, Chip, Field } from '../../components/ui';
import { exerciseEquipmentLabel, isHomeExercise, mechanicLabel, muscleLabel } from '../../domain/labels';
import { MUSCLE_GROUPS, type Exercise, type MuscleGroup } from '../../domain/models';
import { exerciseRepository } from '../../repositories/exerciseRepository';
import { isCardio } from '../../domain/cardio';
import { defaultTargets } from '../../domain/defaults';
import { dayProgramRepository } from '../../repositories/dayProgramRepository';
import { planRepository } from '../../repositories/planRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { colors, spacing } from '../../theme';
import { errorText, useLang, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';

export default function ExerciseLibrary() {
  const db = useSQLiteContext();
  const t = useT();
  const lang = useLang();
  const { pickFor, targetId } = useLocalSearchParams<{ pickFor?: 'plan' | 'workout' | 'program'; targetId?: string }>();
  const picking = !!pickFor && !!targetId;
  const [search, setSearch] = useState('');
  const [muscle, setMuscle] = useState<MuscleGroup | null>(null);
  const [cardioOnly, setCardioOnly] = useState(false);
  // Home: only what you can do with no gear or light home gear (bands, dumbbells, a bar…). Combines with the other filters.
  const [homeOnly, setHomeOnly] = useState(false);
  const [all, setAll] = useState<Exercise[]>([]);
  const [adding, setAdding] = useState(false);
  // Picking mode: tap to select several, then add them all at once (in tap order).
  const [selected, setSelected] = useState<Exercise[]>([]);

  const load = useCallback(async () => {
    setAll(await exerciseRepository.list(db, { muscle }));
  }, [db, muscle]);

  // Search by the localised name or the English name; sort by the localised name.
  const items = useMemo(() => {
    const q = search.trim().toLocaleLowerCase();
    return all
      .map((e) => ({ e, label: exerciseName(e, lang) }))
      .filter(({ e }) => !cardioOnly || isCardio(e))
      .filter(({ e }) => !homeOnly || isHomeExercise(e))
      .filter(({ e, label }) => !q || label.toLocaleLowerCase().includes(q) || e.name.toLocaleLowerCase().includes(q))
      .sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }))
      .map(({ e }) => e);
  }, [all, search, lang, cardioOnly, homeOnly]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  // Grouped by muscle (category), in the usual order; custom exercises land in their own group.
  const sections = useMemo(
    () =>
      [
        // Cardio first, as its own group; lifts are grouped by muscle.
        { key: 'cardio', title: t('exercises.library.cardio'), data: items.filter(isCardio) },
        ...(cardioOnly
          ? []
          : MUSCLE_GROUPS.map((m) => ({ key: m, title: muscleLabel(m), data: items.filter((e) => !isCardio(e) && e.primaryMuscle === m) }))),
      ].filter((s) => s.data.length > 0),
    [items, cardioOnly, t],
  );
  const typed = search.trim();
  const exactMatch = !!typed && all.some((e) => [exerciseName(e, lang), e.name].some((n) => n.toLocaleLowerCase() === typed.toLocaleLowerCase()));
  const createNew = (name = '') =>
    router.push({
      pathname: '/exercises/new',
      params: { ...(pickFor && targetId ? { pickFor, targetId } : {}), ...(name ? { name } : {}), ...(muscle ? { muscle } : {}) },
    });

  const choose = (e: Exercise) => {
    if (!picking) return router.push({ pathname: '/exercises/[id]', params: { id: e.id } });
    setSelected((cur) => (cur.some((x) => x.id === e.id) ? cur.filter((x) => x.id !== e.id) : [...cur, e]));
  };

  const addSelected = async () => {
    if (adding || !selected.length) return;
    setAdding(true);
    try {
      for (const e of selected) {
        if (pickFor === 'plan') await planRepository.addExercise(db, targetId!, e.id, defaultTargets(e, usePrefsStore.getState().defaultRestSeconds));
        else if (pickFor === 'program') await dayProgramRepository.addExercise(db, targetId!, e.id, defaultTargets(e, usePrefsStore.getState().defaultRestSeconds), t('program.defaultName'));
        else await workoutRepository.addExercise(db, targetId!, e.id, defaultTargets(e, usePrefsStore.getState().defaultRestSeconds));
      }
      router.back();
    } catch (err) {
      Alert.alert(t('exercises.library.couldNotAdd'), errorText(err, t));
      setAdding(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md, gap: spacing.sm }}>
        <ScreenHeader
          title={picking ? t('exercises.library.addTitle') : t('exercises.library.title')}
          subtitle={picking ? t('exercises.library.pickHint') : t('common.count.exercises', { count: items.length })}
        />
        <Field
          label={t('exercises.library.search')}
          placeholder={t('exercises.library.searchPlaceholder')} value={search} onChangeText={setSearch} autoCorrect={false} returnKeyType="search" />
        {/* Write your own: an exercise the library doesn't have yet. Saved with its category (muscle group). */}
        <Button label={t('exercises.library.createCustom')} variant="secondary" onPress={() => createNew(exactMatch ? '' : typed)} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs, paddingVertical: spacing.xs }}>
          <Chip
            label={t('exercises.library.all')}
            selected={muscle === null && !cardioOnly && !homeOnly}
            onPress={() => {
              setMuscle(null);
              setCardioOnly(false);
              setHomeOnly(false);
            }}
          />
          <Chip label={t('exercises.library.home')} selected={homeOnly} onPress={() => setHomeOnly(!homeOnly)} />
          <Chip
            label={t('exercises.library.cardio')}
            selected={cardioOnly}
            onPress={() => {
              setMuscle(null);
              setCardioOnly(!cardioOnly);
            }}
          />
          {MUSCLE_GROUPS.map((m) => (
            <Chip
              key={m}
              label={muscleLabel(m)}
              selected={muscle === m}
              onPress={() => {
                setCardioOnly(false);
                setMuscle(muscle === m ? null : m);
              }}
            />
          ))}
        </ScrollView>
      </View>
      <SectionList
        sections={sections}
        keyExtractor={(e) => e.id}
        keyboardShouldPersistTaps="handled"
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl }}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: colors.divider }} />}
        ListHeaderComponent={
          typed && !exactMatch ? (
            <ListRow icon="add-circle-outline" title={t('exercises.library.createNamed', { name: typed })} subtitle={t('exercises.library.createNamedHint')} onPress={() => createNew(typed)} />
          ) : undefined
        }
        renderSectionHeader={({ section }) =>
          muscle || cardioOnly ? null : (
            <AppText variant="label" color={colors.textSecondary} style={{ paddingTop: spacing.lg, paddingBottom: spacing.xs }}>
              {section.title}
            </AppText>
          )
        }
        renderItem={({ item }) => (
          <ListRow
            title={item.isCustom ? t('exercises.library.customName', { name: item.name }) : exerciseName(item, lang)}
            subtitle={t('exercises.library.rowSubtitle', {
              muscle: muscleLabel(item.primaryMuscle),
              equipment: exerciseEquipmentLabel(item.equipment),
              mechanic: mechanicLabel(item.mechanic),
            })}
            onPress={() => choose(item)}
            left={<ExerciseMotion exercise={item} size={56} />}
            icon={picking ? (selected.some((x) => x.id === item.id) ? 'checkmark-circle' : 'ellipse-outline') : undefined}
          />
        )}
        ListEmptyComponent={
          <AppText color={colors.textSecondary} style={{ textAlign: 'center', marginTop: spacing.xl }}>
            {t('exercises.library.noMatch')}
          </AppText>
        }
      />
      {picking && selected.length ? (
        <SafeAreaView edges={['bottom']} style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.divider, backgroundColor: colors.surface }}>
          <AppText variant="caption" color={colors.textSecondary} numberOfLines={2} style={{ marginBottom: spacing.xs }}>
            {selected.map((e) => exerciseName(e, lang)).join(' · ')}
          </AppText>
          <Button label={t('exercises.library.addSelected', { count: selected.length })} onPress={addSelected} disabled={adding} style={{ marginBottom: spacing.sm }} />
        </SafeAreaView>
      ) : null}
    </SafeAreaView>
  );
}
