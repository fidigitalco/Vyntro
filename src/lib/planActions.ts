import { router } from 'expo-router';
import { Alert } from 'react-native';
import type { Db } from '../db/types';
import type { PlanTemplate } from '../data/templates';
import { adaptTemplate } from '../domain/planAdaptation';
import { FREE_PLAN_LIMIT } from '../domain/pro';
import { errorText, translate as t } from '../i18n';
import { planRepository } from '../repositories/planRepository';
import { refreshReminders } from '../services/reminders';
import { useProfileStore } from '../state/profileStore';

/**
 * Creates a plan from a template and makes it the current plan — only when the
 * user chose it. Respects Pro and the free plan limit. Returns the plan id.
 */
export async function adoptTemplate(db: Db, tpl: PlanTemplate, isPro: boolean): Promise<string | null> {
  if (tpl.pro && !isPro) {
    router.push('/pro');
    return null;
  }
  if (!isPro && (await planRepository.count(db)) >= FREE_PLAN_LIMIT) {
    Alert.alert(t('plans.templates.limitTitle'), t('plans.templates.limitBody', { limit: FREE_PLAN_LIMIT }), [
      { text: t('common.actions.ok'), style: 'cancel' },
      { text: t('common.actions.seePro'), onPress: () => router.push('/pro') },
    ]);
    return null;
  }
  try {
    const profile = useProfileStore.getState().profile;
    // Gentler exercises for sore areas, and days that fit the chosen session length.
    const adapted = profile
      ? adaptTemplate(tpl, { limitations: profile.limitations, sessionMinutes: profile.sessionMinutes, equipment: profile.equipment })
      : null;
    const id = await planRepository.createFromTemplate(db, adapted?.template ?? tpl);
    await planRepository.setActivePlanId(db, id);
    refreshReminders(db);
    if (adapted && (adapted.swapped || adapted.removed || adapted.shortened)) {
      const lines = [
        adapted.swapped ? t('plans.adapted.swapped', { count: adapted.swapped }) : null,
        adapted.removed ? t('plans.adapted.removed', { count: adapted.removed }) : null,
        adapted.shortened ? t('plans.adapted.shortened', { minutes: profile!.sessionMinutes ?? 0 }) : null,
      ].filter(Boolean);
      Alert.alert(t('plans.adapted.title'), [...lines, t('plans.adapted.footer')].join('\n\n'));
    }
    return id;
  } catch (e) {
    Alert.alert(t('plans.templates.couldNotAdd'), errorText(e, t));
    return null;
  }
}
