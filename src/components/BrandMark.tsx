import { Image } from 'expo-image';
import { View } from 'react-native';
import { useT } from '../i18n';
import { colors, spacing } from '../theme';
import { AppText } from './ui';

const MARK = require('../../assets/logo-mark.png');

/** FitFour logo mark with the app name, for the welcome and sign-in screens. */
export function BrandMark({ size = 36 }: { size?: number }) {
  const t = useT();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
      <Image source={MARK} style={{ width: size, height: Math.round(size * 0.594) }} contentFit="contain" accessibilityIgnoresInvertColors />
      <AppText variant="label" color={colors.primary} style={{ letterSpacing: 2 }}>
        {t('onboarding.welcome.brand')}
      </AppText>
    </View>
  );
}
