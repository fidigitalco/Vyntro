import { Ionicons } from "@expo/vector-icons";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { errorText, LANGUAGES, useLang, useT, type Lang } from "../i18n";
import { changeLanguage } from "../services/language";
import { colors, radius, spacing, TOUCH_TARGET } from "../theme";
import { ListRow } from "./common";
import { AppText, tapHaptic } from "./ui";

/**
 * Dropdown for the app language. Language names are shown in their own language.
 * `compact`: a small pill for headers. `row`: a settings list row.
 */
export function LanguagePicker({
  label,
  compact = false,
  row = false,
}: {
  label: string;
  compact?: boolean;
  row?: boolean;
}) {
  const db = useSQLiteContext();
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  // Many languages: the list scrolls instead of running off the screen.
  const { height } = useWindowDimensions();
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  const choose = (code: Lang) => {
    setOpen(false);
    if (code === lang) return;
    tapHaptic();
    changeLanguage(db, code).catch((e) =>
      Alert.alert(t("common.status.couldNotSave"), errorText(e, t)),
    );
  };

  const openMenu = () => {
    tapHaptic();
    setOpen(true);
  };

  return (
    <View style={{ gap: spacing.xs }}>
      {row ? (
        <ListRow
          icon="language-outline"
          title={label}
          subtitle={current.label}
          onPress={openMenu}
        />
      ) : compact ? (
        // Small pill (globe + language code) for headers, e.g. the first-launch tour.
        <Pressable
          onPress={openMenu}
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${current.label}`}
          accessibilityState={{ expanded: open }}
          hitSlop={8}
          style={({ pressed }) => ({
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            paddingHorizontal: spacing.md,
            paddingVertical: 6,
            borderRadius: radius.pill,
            borderWidth: 1,
            borderColor: colors.divider,
            backgroundColor: colors.surface,
            opacity: pressed ? 0.8 : 1,
          })}
        >
          <Ionicons name="globe-outline" size={16} color={colors.primary} />
          <AppText
            variant="caption"
            style={{ fontWeight: "700", letterSpacing: 0.5 }}
          >
            {current.code.toUpperCase()}
          </AppText>
          <Ionicons
            name="chevron-down"
            size={14}
            color={colors.textSecondary}
          />
        </Pressable>
      ) : (
        <AppText variant="label" color={colors.textSecondary}>
          {label}
        </AppText>
      )}
      {compact || row ? null : (
        <Pressable
          onPress={openMenu}
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${current.label}`}
          accessibilityState={{ expanded: open }}
          style={({ pressed }) => ({
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: TOUCH_TARGET,
            paddingHorizontal: spacing.lg,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.divider,
            backgroundColor: colors.surface,
            opacity: pressed ? 0.8 : 1,
          })}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.sm,
            }}
          >
            <Ionicons name="language" size={20} color={colors.primary} />
            <AppText variant="bodyStrong">{current.label}</AppText>
          </View>
          <Ionicons
            name="chevron-down"
            size={20}
            color={colors.textSecondary}
          />
        </Pressable>
      )}

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.6)",
            justifyContent: "center",
            padding: spacing.xl,
          }}
          onPress={() => setOpen(false)}
          accessibilityRole="button"
          accessibilityLabel={t("common.actions.close")}
        >
          <SafeAreaView>
            <View
              style={{
                backgroundColor: colors.elevated,
                borderRadius: radius.lg,
                borderWidth: 1,
                borderColor: colors.divider,
                paddingVertical: spacing.sm,
              }}
              accessibilityRole="radiogroup"
              accessibilityLabel={label}
            >
              <AppText
                variant="label"
                color={colors.textSecondary}
                style={{
                  paddingHorizontal: spacing.lg,
                  paddingVertical: spacing.sm,
                }}
              >
                {label}
              </AppText>
              <ScrollView style={{ maxHeight: height * 0.6 }}>
                {LANGUAGES.map((l) => {
                  const selected = l.code === lang;
                  return (
                    <Pressable
                      key={l.code}
                      onPress={() => choose(l.code)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected }}
                      accessibilityLabel={l.label}
                      style={({ pressed }) => ({
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        minHeight: TOUCH_TARGET + 4,
                        paddingHorizontal: spacing.lg,
                        backgroundColor: pressed
                          ? colors.surface
                          : selected
                            ? colors.primaryTint
                            : "transparent",
                      })}
                    >
                      <AppText
                        variant="bodyStrong"
                        color={selected ? colors.primary : colors.text}
                      >
                        {l.label}
                      </AppText>
                      {selected ? (
                        <Ionicons
                          name="checkmark"
                          size={22}
                          color={colors.primary}
                        />
                      ) : null}
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          </SafeAreaView>
        </Pressable>
      </Modal>
    </View>
  );
}
