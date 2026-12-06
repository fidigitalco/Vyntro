import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { AiCoach } from '../components/AiCoach';
import { ScreenHeader } from '../components/common';
import { Screen } from '../components/ui';
import { useT } from '../i18n';
import { buildUserSnapshot, type UserSnapshot } from '../services/userSnapshot';
import { useProfileStore } from '../state/profileStore';

/** The AI coach on its own screen (opened from the card on Today). */
export default function Coach() {
  const db = useSQLiteContext();
  const t = useT();
  const profile = useProfileStore((s) => s.profile);
  const [snapshot, setSnapshot] = useState<UserSnapshot | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      if (profile) buildUserSnapshot(db, profile).then((x) => alive && setSnapshot(x)).catch(() => {});
      return () => {
        alive = false;
      };
    }, [db, profile]),
  );

  return (
    <Screen>
      <ScreenHeader title={t('me.ai.title')} subtitle={t('me.ai.subtitle')} />
      <AiCoach snapshot={snapshot} autoFocus header={false} />
    </Screen>
  );
}
