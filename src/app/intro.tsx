import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LanguagePicker } from '../components/LanguagePicker';
import { BrandMark } from '../components/BrandMark';
import { AppText, Button } from '../components/ui';
import { useT } from '../i18n';
import { useAuthStore } from '../state/authStore';
import { colors, radius, spacing } from '../theme';

type IconName = keyof typeof Ionicons.glyphMap;
const SLIDES: { key: 'today' | 'train' | 'nutrition' | 'progress'; icon: IconName }[] = [
  { key: 'today', icon: 'today-outline' },
  { key: 'train', icon: 'barbell-outline' },
  { key: 'nutrition', icon: 'nutrition-outline' },
  { key: 'progress', icon: 'stats-chart-outline' },
];

/** First-launch tour: what the app does, before the user signs in or creates an account. */
export default function Intro() {
  const db = useSQLiteContext();
  const t = useT();
  const { width } = useWindowDimensions();
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const [page, setPage] = useState(0);
  const pages = SLIDES.length + 1; // welcome + feature slides
  const last = page === pages - 1;

  const go = (i: number) => {
    scroller.current?.scrollTo({ x: i * width, animated: true });
    setPage(i);
  };
  const finish = async () => {
    await useAuthStore.getState().markIntroSeen(db);
    router.replace('/');
  };
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => setPage(Math.round(e.nativeEvent.contentOffset.x / width));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg, minHeight: 44 }}>
        <LanguagePicker label={t('onboarding.language')} compact />
        {!last ? <Button label={t('intro.skip')} variant="ghost" onPress={() => go(pages - 1)} /> : null}
      </View>

      <ScrollView ref={scroller} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScroll} style={{ flex: 1 }}>
        <View style={{ width, paddingHorizontal: spacing.xl, justifyContent: 'center', gap: spacing.xl }}>
          <View style={{ gap: spacing.sm }}>
            <BrandMark />
            <AppText variant="display" accessibilityRole="header">
              {t('onboarding.welcome.headline')}
            </AppText>
          </View>
          {(
            [
              ['trending-up', 'onboarding.welcome.pointTargets'],
              ['body', 'onboarding.welcome.pointMuscles'],
              ['lock-closed', 'onboarding.welcome.pointPrivacy'],
            ] as const
          ).map(([icon, key]) => (
            <View key={key} style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' }}>
              <Ionicons name={icon} size={22} color={colors.primary} />
              <AppText color={colors.textSecondary} style={{ flex: 1 }}>
                {t(key)}
              </AppText>
            </View>
          ))}
        </View>

        {SLIDES.map((s) => (
          <View key={s.key} style={{ width, paddingHorizontal: spacing.xl, justifyContent: 'center', alignItems: 'center', gap: spacing.xl }}>
            <View
              style={{
                width: 140,
                height: 140,
                borderRadius: 70,
                backgroundColor: colors.primaryTint,
                borderWidth: 1,
                borderColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name={s.icon} size={64} color={colors.primary} />
            </View>
            <AppText variant="title" accessibilityRole="header" style={{ textAlign: 'center' }}>
              {t(`intro.slides.${s.key}.title`)}
            </AppText>
            <AppText color={colors.textSecondary} style={{ textAlign: 'center' }}>
              {t(`intro.slides.${s.key}.body`)}
            </AppText>
          </View>
        ))}
      </ScrollView>

      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginVertical: spacing.lg }}>
        {Array.from({ length: pages }, (_, i) => (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityLabel={t('intro.slideA11y', { n: i + 1, total: pages })}
            accessibilityState={{ selected: i === page }}
            hitSlop={8}
            onPress={() => go(i)}
            style={{ width: i === page ? 22 : 8, height: 8, borderRadius: radius.pill, backgroundColor: i === page ? colors.primary : colors.divider }}
          />
        ))}
      </View>

      <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.md }}>
        <Button label={last ? t('intro.start') : t('intro.next')} onPress={() => (last ? finish() : go(page + 1))} />
      </View>
    </SafeAreaView>
  );
}
