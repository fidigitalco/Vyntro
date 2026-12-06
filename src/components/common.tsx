import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useT } from '../i18n';
import { colors, radius, spacing, TOUCH_TARGET } from '../theme';
import { AppText, Button, Card, tapHaptic } from './ui';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export function IconButton({
  icon,
  label,
  onPress,
  color = colors.text,
  size = 22,
  disabled,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  color?: string;
  size?: number;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      hitSlop={6}
      onPress={() => {
        tapHaptic();
        onPress();
      }}
      style={({ pressed }) => ({
        width: TOUCH_TARGET - 4,
        height: TOUCH_TARGET - 4,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.md,
        opacity: disabled ? 0.3 : pressed ? 0.6 : 1,
      })}
    >
      <Ionicons name={icon} size={size} color={color} />
    </Pressable>
  );
}

/** Header for stack screens: back button, title, optional right content. */
export function ScreenHeader({
  title,
  subtitle,
  right,
  onBack,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  onBack?: () => void;
}) {
  const t = useT();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        marginBottom: spacing.md,
        minHeight: 48,
      }}
    >
      <IconButton icon="chevron-back" label={t('common.actions.back')} onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/today')))} size={26} />
      <View style={{ flex: 1 }}>
        <AppText variant="heading" accessibilityRole="header" numberOfLines={1}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color={colors.textSecondary} numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right}
    </View>
  );
}

/** Tappable list row with chevron. */
export function ListRow({
  title,
  subtitle,
  onPress,
  right,
  icon,
  left,
  style,
}: {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  right?: ReactNode;
  icon?: IconName;
  /** A picture before the text, e.g. an exercise's muscle figure. */
  left?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.md,
          minHeight: TOUCH_TARGET + 8,
          paddingVertical: spacing.sm,
        },
        pressed && { opacity: 0.7 },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={22} color={colors.primary} /> : null}
      {left}
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong" numberOfLines={2}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color={colors.textSecondary} numberOfLines={2}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ?? (onPress ? <Ionicons name="chevron-forward" size={18} color={colors.muted} /> : null)}
    </Pressable>
  );
}

/** Integer stepper with clear +/- touch targets. */
export function Stepper({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format = (v: number) => String(v),
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  format?: (v: number) => string;
}) {
  const t = useT();
  return (
    <View style={{ gap: spacing.xs, flex: 1 }}>
      <AppText variant="caption" color={colors.textSecondary}>
        {label}
      </AppText>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.surface,
          borderRadius: radius.md,
          borderWidth: 1,
          borderColor: colors.divider,
        }}
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        accessibilityValue={{ text: format(value) }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => {
          if (e.nativeEvent.actionName === 'increment') onChange(Math.min(max, value + step));
          if (e.nativeEvent.actionName === 'decrement') onChange(Math.max(min, value - step));
        }}
      >
        <IconButton
          icon="remove"
          label={t('common.actions.decrease', { label })}
          onPress={() => onChange(Math.max(min, value - step))}
          disabled={value <= min}
        />
        <AppText variant="bodyStrong" style={{ flex: 1, textAlign: 'center' }}>
          {format(value)}
        </AppText>
        <IconButton
          icon="add"
          label={t('common.actions.increase', { label })}
          onPress={() => onChange(Math.min(max, value + step))}
          disabled={value >= max}
        />
      </View>
    </View>
  );
}

export function ProBadge() {
  const t = useT();
  return (
    <View
      style={{
        backgroundColor: colors.goldTint,
        borderRadius: radius.sm,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.gold,
        paddingHorizontal: 6,
        paddingVertical: 2,
      }}
    >
      <AppText variant="caption" color={colors.gold} style={{ fontWeight: '700', letterSpacing: 0.8 }}>
        {t('common.pro')}
      </AppText>
    </View>
  );
}

/** Shown in place of a Pro-only tool or when a free-version limit is reached. Never deletes data. */
export function ProGate({ title, description }: { title: string; description: string }) {
  const t = useT();
  return (
    <Card style={{ gap: spacing.sm, borderColor: colors.gold }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <ProBadge />
        <AppText variant="bodyStrong" style={{ flex: 1 }}>
          {title}
        </AppText>
      </View>
      <AppText variant="caption" color={colors.textSecondary}>
        {description}
      </AppText>
      <Button label={t('common.actions.seeVyntroPro')} variant="secondary" onPress={() => router.push('/pro')} />
    </Card>
  );
}

export function Pill({ label, color = colors.textSecondary }: { label: string; color?: string }) {
  return (
    <View
      style={{
        borderRadius: radius.pill,
        borderWidth: 1,
        borderColor: colors.divider,
        paddingHorizontal: 8,
        paddingVertical: 2,
      }}
    >
      <AppText variant="caption" color={color}>
        {label}
      </AppText>
    </View>
  );
}
