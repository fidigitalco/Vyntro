import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ListRow, ProGate, ScreenHeader } from '../components/common';
import { AppText, Button, EmptyState } from '../components/ui';
import { toDisplayWeight, weightUnit } from '../domain/units';
import { workoutRepository, type WorkoutHistoryItem } from '../repositories/workoutRepository';
import { useProfileStore } from '../state/profileStore';
import { useProStore } from '../state/proStore';
import { colors, spacing } from '../theme';
import { formatDate, useT } from '../i18n';

const PAGE = 30;

/** ISO timestamp of local midnight `days` days ago. */
function startOfDayIso(days: number): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export default function History() {
  const db = useSQLiteContext();
  const t = useT();
  const units = useProfileStore((s) => s.profile?.unitSystem ?? 'metric');
  const [items, setItems] = useState<WorkoutHistoryItem[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [hidden, setHidden] = useState(0);
  const historyDays = useProStore((s) => s.limits.historyDays);
  // Start of the visible window: local midnight `historyDays` days ago (null = everything).
  const since = historyDays === null ? null : startOfDayIso(historyDays);

  useFocusEffect(
    useCallback(() => {
      workoutRepository.history(db, PAGE, 0, since).then((r) => {
        setItems(r);
        setHasMore(r.length === PAGE);
      });
      if (since) workoutRepository.countCompletedBefore(db, since).then(setHidden);
      else setHidden(0);
    }, [db, since]),
  );

  const more = async () => {
    const r = await workoutRepository.history(db, PAGE, items.length, since);
    setItems([...items, ...r]);
    setHasMore(r.length === PAGE);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <FlatList
        data={items}
        keyExtractor={(w) => w.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl }}
        ListHeaderComponent={<ScreenHeader title={t('history.title')} subtitle={t('history.sessions', { count: items.length, more: hasMore ? '+' : '' })} />}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: colors.divider }} />}
        renderItem={({ item }) => {
          const mins = item.endedAt ? Math.round((Date.parse(item.endedAt) - Date.parse(item.startedAt)) / 60000) : null;
          return (
            <ListRow
              title={item.name}
              subtitle={[
                formatDate(item.startedAt, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
                t('common.count.sets', { count: item.workingSets }),
                mins !== null ? t('history.minutes', { count: mins }) : null,
                item.volumeKg > 0 ? `${Math.round(toDisplayWeight(item.volumeKg, units))} ${weightUnit(units)}` : null,
              ]
                .filter(Boolean)
                .join(' · ')}
              onPress={() => router.push({ pathname: '/workout/[id]', params: { id: item.id } })}
            />
          );
        }}
        ListEmptyComponent={<EmptyState title={t('history.emptyTitle')} body={t('history.emptyBody')} />}
        ListFooterComponent={
          hasMore ? (
            <Button label={t('common.actions.loadMore')} variant="ghost" onPress={more} />
          ) : hidden > 0 && historyDays !== null ? (
            <View style={{ marginTop: spacing.lg }}>
              <ProGate title={t('history.olderTitle', { count: hidden })} description={t('history.olderBody', { days: historyDays })} />
            </View>
          ) : (
            <AppText> </AppText>
          )
        }
      />
    </SafeAreaView>
  );
}
