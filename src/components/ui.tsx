import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors, radius, spacing, TOUCH_TARGET, type as t } from '../theme';

/* ---------- Haptics ---------- */

/** Light haptic for key interactions; silently no-ops where unsupported. */
export function tapHaptic() {
  Haptics.selectionAsync().catch(() => {});
}

/* ---------- Layout ---------- */

export function Screen({
  children,
  scroll = true,
  edges = ['top'],
  contentStyle,
  keyboardAware = true,
}: {
  children: ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  contentStyle?: StyleProp<ViewStyle>;
  /**
   * Keeps focused inputs reachable while the keyboard is open (scrollable to the
   * last field). Disable only when a parent already handles the keyboard.
   */
  keyboardAware?: boolean;
}) {
  return (
    <SafeAreaView style={styles.screen} edges={edges}>
      {scroll ? (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          // iOS adjusts the scroll insets itself (below); Android draws edge-to-edge, so we resize here.
          behavior={keyboardAware && Platform.OS === 'android' ? 'height' : undefined}
          enabled={keyboardAware && Platform.OS === 'android'}
        >
          <ScrollView
            contentContainerStyle={[styles.screenContent, contentStyle]}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
            automaticallyAdjustKeyboardInsets={keyboardAware && Platform.OS === 'ios'}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        <View style={[styles.screenContent, { flex: 1 }, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

export function Card({ children, style, elevated }: { children: ReactNode; style?: StyleProp<ViewStyle>; elevated?: boolean }) {
  return <View style={[styles.card, elevated && { backgroundColor: colors.elevated }, style]}>{children}</View>;
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

/* ---------- Text ---------- */

type Variant = keyof typeof t;

export function AppText({
  children,
  variant = 'body',
  color = colors.text,
  style,
  ...rest
}: {
  children: ReactNode;
  variant?: Variant;
  color?: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  adjustsFontSizeToFit?: boolean;
  minimumFontScale?: number;
  accessibilityRole?: 'header' | 'text';
  accessibilityLabel?: string;
}) {
  return (
    <Text style={[t[variant], { color }, style]} maxFontSizeMultiplier={1.6} {...rest}>
      {children}
    </Text>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={{ marginTop: spacing.xl, marginBottom: spacing.md, gap: 2 }}>
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {subtitle ? (
        <AppText variant="caption" color={colors.textSecondary}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}

/* ---------- Buttons ---------- */

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled,
  loading,
  accessibilityHint,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const isDisabled = disabled || loading;
  const fg =
    variant === 'primary' ? colors.onPrimary : variant === 'danger' ? colors.error : variant === 'ghost' ? colors.primary : colors.text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!isDisabled, busy: !!loading }}
      disabled={isDisabled}
      onPress={() => {
        tapHaptic();
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        variant === 'primary' && { backgroundColor: colors.primary },
        variant === 'secondary' && { backgroundColor: colors.elevated, borderColor: colors.divider, borderWidth: 1 },
        variant === 'ghost' && { backgroundColor: 'transparent' },
        variant === 'danger' && { backgroundColor: 'transparent', borderColor: colors.error, borderWidth: 1 },
        isDisabled && { opacity: 0.4 },
        pressed && { opacity: 0.8, transform: [{ scale: 0.99 }] },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        // Long labels (and narrow side-by-side buttons) shrink a little, then wrap: always inside the button.
        <AppText variant="bodyStrong" color={fg} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.8} style={{ textAlign: 'center' }}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

/* ---------- Selection ---------- */

export function OptionCard({
  title,
  description,
  selected,
  onPress,
}: {
  title: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={description ? `${title}. ${description}` : title}
      onPress={() => {
        tapHaptic();
        onPress();
      }}
      style={({ pressed }) => [
        styles.option,
        selected && { borderColor: colors.primary, backgroundColor: colors.primaryTint },
        pressed && { opacity: 0.85 },
      ]}
    >
      <View style={[styles.radio, selected && { borderColor: colors.primary }]}>
        {selected ? <View style={styles.radioDot} /> : null}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        {description ? (
          <AppText variant="caption" color={colors.textSecondary}>
            {description}
          </AppText>
        ) : null}
      </View>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
      onPress={() => {
        tapHaptic();
        onPress();
      }}
      style={[styles.chip, selected && { borderColor: colors.primary, backgroundColor: colors.primaryTint }]}
    >
      <AppText variant="label" color={selected ? colors.primary : colors.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  accessibilityLabel: string;
}) {
  return (
    <View style={styles.segmented} accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={o.label}
            onPress={() => {
              tapHaptic();
              onChange(o.value);
            }}
            style={[styles.segment, selected && { backgroundColor: colors.elevated, borderColor: colors.primary }]}
          >
            {/* Shrinks long labels (e.g. "Qəlyanaltı") instead of cutting them off. */}
            <AppText variant="label" color={selected ? colors.primary : colors.textSecondary} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------- Inputs ---------- */

export function Field({
  label,
  suffix,
  error,
  hint,
  style,
  ...input
}: TextInputProps & { label: string; suffix?: string; error?: string | null; hint?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ gap: spacing.xs }, style]}>
      <AppText variant="label" color={colors.textSecondary}>
        {label}
      </AppText>
      <View style={[styles.input, !!error && { borderColor: colors.error }]}>
        <TextInput
          placeholderTextColor={colors.muted}
          selectionColor={colors.primary}
          style={styles.inputText}
          accessibilityLabel={label}
          maxFontSizeMultiplier={1.6}
          {...input}
        />
        {suffix ? (
          <AppText variant="label" color={colors.textSecondary}>
            {suffix}
          </AppText>
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" color={colors.error} accessibilityRole="text">
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" color={colors.muted}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

/* ---------- Data display ---------- */

export function ProgressBar({ value, max, color = colors.primary, label }: { value: number; max: number; color?: string; label: string }) {
  const pct = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: Math.round(max), now: Math.round(value) }}
      style={styles.track}
    >
      <View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <View style={styles.empty}>
      <AppText variant="bodyStrong" style={{ textAlign: 'center' }}>
        {title}
      </AppText>
      <AppText variant="caption" color={colors.textSecondary} style={{ textAlign: 'center' }}>
        {body}
      </AppText>
      {action}
    </View>
  );
}

export function Divider() {
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.divider, marginVertical: spacing.md }} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  screenContent: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, paddingTop: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.divider,
    padding: spacing.lg,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  button: {
    minHeight: TOUCH_TARGET + 4,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: TOUCH_TARGET + 12,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.surface,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  chip: {
    minHeight: 40,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.surface,
    justifyContent: 'center',
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.divider,
    padding: 4,
    gap: 4,
  },
  segment: {
    flex: 1,
    minHeight: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: TOUCH_TARGET,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.surface,
    gap: spacing.sm,
  },
  inputText: { flex: 1, color: colors.text, fontSize: 17, paddingVertical: spacing.md },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.elevated, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  empty: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
});
