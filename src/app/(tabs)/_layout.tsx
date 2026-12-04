import { TourOverlay } from '../../components/TourOverlay';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/tabs';
import type { ComponentProps } from 'react';
import { useT } from '../../i18n';
import { colors } from '../../theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

type TabName = 'today' | 'train' | 'progress' | 'nutrition' | 'profile';

/** `name` is the route; the visible title comes from `tabs.<name>`. */
const TABS: { name: TabName; icon: IconName; iconActive: IconName }[] = [
  { name: 'today', icon: 'today-outline', iconActive: 'today' },
  { name: 'train', icon: 'barbell-outline', iconActive: 'barbell' },
  { name: 'progress', icon: 'stats-chart-outline', iconActive: 'stats-chart' },
  { name: 'nutrition', icon: 'nutrition-outline', iconActive: 'nutrition' },
  { name: 'profile', icon: 'person-circle-outline', iconActive: 'person-circle' },
];

export default function TabsLayout() {
  const t = useT();
  return (
    <>
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.divider },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: t(`tabs.${tab.name}`),
            tabBarAccessibilityLabel: t('tabs.tabA11y', { title: t(`tabs.${tab.name}`) }),
            tabBarIcon: ({ color, focused, size }) => (
              <Ionicons name={focused ? tab.iconActive : tab.icon} color={color as string} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
    <TourOverlay />
    </>
  );
}
