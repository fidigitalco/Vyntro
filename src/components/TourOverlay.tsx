import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect } from 'react';
import { Modal, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useT } from '../i18n';
import { TOUR_STEPS, useTourStore, type TourTab } from '../state/tourStore';
import { colors, radius, spacing } from '../theme';
import { AppText, Button, tapHaptic } from './ui';

const TAB_ORDER: TourTab[] = ['today', 'train', 'progress', 'nutrition', 'profile'];
/** Default bottom-tab bar height above the safe-area inset. */
const TAB_BAR = 49;

/**
 * Guided tour shown over the tab screens. Each step switches to the tab it
 * explains and points at that tab's icon.
 */
export function TourOverlay() {
  const db = useSQLiteContext();
  const t = useT();
  const { active, step, next, prev, finish } = useTourStore();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const current = TOUR_STEPS[step];

  useEffect(() => {
    if (active && current) router.navigate(`/${current.tab}`);
  }, [active, current]);

  if (!active || !current) return null;

  const tabIndex = TAB_ORDER.indexOf(current.tab);
  const arrowX = ((tabIndex + 0.5) * width) / TAB_ORDER.length;
  const bottom = insets.bottom + TAB_BAR + 14;
  const last = step === TOUR_STEPS.length - 1;

  return (
    <Modal transparent visible animationType="fade" onRequestClose={() => finish(db)} statusBarTranslucent>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' }} accessibilityViewIsModal>
        {/* Keep the tab bar visible so the arrow points at a real icon. */}
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: arrowX - 32,
            bottom: insets.bottom + 2,
            width: 64,
            height: TAB_BAR - 4,
            borderRadius: radius.md,
            borderWidth: 2,
            borderColor: colors.primary,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: spacing.lg,
            right: spacing.lg,
            bottom,
            backgroundColor: colors.elevated,
            borderRadius: radius.xl,
            borderWidth: 1,
            borderColor: colors.primary,
            padding: spacing.xl,
            gap: spacing.md,
          }}
        >
          {/* Arrow towards the tab icon */}
          <View
            style={{
              position: 'absolute',
              bottom: -9,
              left: Math.min(Math.max(arrowX - spacing.lg - 9, 20), width - 2 * spacing.lg - 38),
              width: 18,
              height: 18,
              backgroundColor: colors.elevated,
              borderRightWidth: 1,
              borderBottomWidth: 1,
              borderColor: colors.primary,
              transform: [{ rotate: '45deg' }],
            }}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <Ionicons name={current.icon} size={26} color={colors.primary} />
            <AppText variant="heading" style={{ flex: 1 }} accessibilityRole="header">
              {t(`tour.steps.${current.id}.title`)}
            </AppText>
          </View>
          <AppText color={colors.textSecondary}>{t(`tour.steps.${current.id}.body`)}</AppText>

          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }} accessibilityLabel={t('tour.progress', { step: step + 1, total: TOUR_STEPS.length })}>
            {TOUR_STEPS.map((s, i) => (
              <View key={s.id} style={{ width: i === step ? 18 : 6, height: 6, borderRadius: 3, backgroundColor: i === step ? colors.primary : colors.divider }} />
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            {step > 0 ? (
              <Button label={t('common.actions.back')} variant="secondary" onPress={prev} style={{ flex: 1 }} />
            ) : (
              <Button label={t('tour.skip')} variant="ghost" onPress={() => finish(db)} style={{ flex: 1 }} />
            )}
            <Button
              label={last ? t('tour.finish') : t('tour.next')}
              onPress={() => {
                tapHaptic();
                next(db);
              }}
              style={{ flex: 1.4 }}
            />
          </View>
          {step > 0 && !last ? (
            <Button label={t('tour.skip')} variant="ghost" onPress={() => finish(db)} />
          ) : null}
        </View>
      </View>
    </Modal>
  );
}
