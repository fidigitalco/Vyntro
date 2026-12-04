import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useRef, useState } from 'react';
import { ActivityIndicator, Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, Button } from '../../components/ui';
import type { Meal } from '../../domain/models';
import { errorText, useLang, useT } from '../../i18n';
import { foodRepository } from '../../repositories/foodRepository';
import { isFoodBarcode, lookupBarcode } from '../../services/openFoodFacts';
import { colors, radius, spacing } from '../../theme';

/** Scan a packaged food's barcode; nutrition comes from your saved foods or Open Food Facts. */
export default function ScanBarcode() {
  const db = useSQLiteContext();
  const t = useT();
  const lang = useLang();
  const { meal, day } = useLocalSearchParams<{ meal?: Meal; day?: string }>();
  const [permission, requestPermission] = useCameraPermissions();
  const [busy, setBusy] = useState(false);
  // The camera reports the same code many times a second; handle one at a time.
  const handling = useRef(false);

  const openFood = (foodId: string, grams: number | null) =>
    router.dismissTo({ pathname: '/food/add', params: { meal, day, food: foodId, grams: grams ? String(grams) : '' } });

  const scanAgain = () => {
    handling.current = false;
  };

  const onScanned = async ({ data }: BarcodeScanningResult) => {
    const code = data.trim();
    if (handling.current || !isFoodBarcode(code)) return;
    handling.current = true;
    Haptics.selectionAsync().catch(() => {});
    setBusy(true);
    try {
      // Scanned before: no network needed.
      const saved = await foodRepository.findByBarcode(db, code);
      if (saved) return openFood(saved.id, null);
      const res = await lookupBarcode(code, lang);
      if (res.status === 'found') {
        const p = res.product;
        const name = p.brand && !p.name.toLowerCase().includes(p.brand.toLowerCase()) ? `${p.name} (${p.brand})` : p.name;
        const food = await foodRepository.saveBarcodeFood(db, code, name, p.per100);
        return openFood(food.id, p.servingG);
      }
      const message = res.status === 'noNutrition' ? t('food.barcode.noNutrition', { name: res.name ?? code }) : t('food.barcode.notFound', { code });
      Alert.alert(t('food.barcode.notFoundTitle'), message, [
        { text: t('food.barcode.scanAgain'), onPress: scanAgain },
        {
          text: t('food.barcode.enterManually'),
          onPress: () => router.dismissTo({ pathname: '/food/add', params: { meal, day, q: res.status === 'noNutrition' ? (res.name ?? '') : '' } }),
        },
      ]);
    } catch (e) {
      Alert.alert(t('common.status.somethingWentWrong'), errorText(e, t), [{ text: t('food.barcode.scanAgain'), onPress: scanAgain }]);
    } finally {
      setBusy(false);
    }
  };

  const close = (
    <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t('common.actions.close')} hitSlop={12} style={styles.close}>
      <Ionicons name="close" size={28} color={colors.text} />
    </Pressable>
  );

  if (!permission) return <View style={styles.fill} />;

  if (!permission.granted) {
    return (
      <SafeAreaView style={[styles.fill, styles.center]}>
        {close}
        <View style={{ gap: spacing.md, padding: spacing.lg }}>
          <AppText variant="title">{t('food.barcode.permissionTitle')}</AppText>
          <AppText color={colors.textSecondary}>{t('food.barcode.permissionBody')}</AppText>
          {permission.canAskAgain ? (
            <Button label={t('food.barcode.allow')} onPress={requestPermission} />
          ) : (
            <Button label={t('food.barcode.openSettings')} onPress={() => Linking.openSettings()} />
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.fill}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'itf14'] }}
        onBarcodeScanned={busy ? undefined : onScanned}
      />
      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        {close}
        <View style={styles.frame} pointerEvents="none" />
        <View style={styles.hint}>
          {busy ? <ActivityIndicator color={colors.text} /> : null}
          <AppText style={{ textAlign: 'center' }}>{busy ? t('food.barcode.looking') : t('food.barcode.hint')}</AppText>
          <AppText variant="caption" color={colors.textSecondary} style={{ textAlign: 'center' }}>
            {t('food.barcode.source')}
          </AppText>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#000' },
  center: { justifyContent: 'center', backgroundColor: colors.bg },
  overlay: { flex: 1, justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg },
  close: { alignSelf: 'flex-start', width: 44, height: 44, justifyContent: 'center' },
  frame: { width: '85%', aspectRatio: 1.8, borderWidth: 3, borderColor: colors.primary, borderRadius: radius.lg },
  hint: { gap: spacing.xs, backgroundColor: 'rgba(0,0,0,0.6)', padding: spacing.md, borderRadius: radius.md, width: '100%' },
});
