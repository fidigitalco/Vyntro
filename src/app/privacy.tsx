import { View } from 'react-native';
import { ScreenHeader } from '../components/common';
import { AppText, Card, Screen } from '../components/ui';
import { getPrivacyPolicy } from '../data/privacy';
import { useLang, useT } from '../i18n';
import { colors, spacing } from '../theme';

export default function PrivacyPolicy() {
  const t = useT();
  const policy = getPrivacyPolicy(useLang());
  const fill = (s: string) => s.replace(/\{developerName\}/g, policy.developerName).replace(/\{contactEmail\}/g, policy.contactEmail);

  return (
    <Screen>
      <ScreenHeader title={t('privacy.title')} subtitle={t('privacy.effective', { date: policy.effectiveDate })} />
      <Card style={{ gap: spacing.md }}>
        <AppText color={colors.textSecondary}>{fill(policy.intro)}</AppText>
      </Card>
      {policy.sections.map((s) => (
        <View key={s.heading} style={{ marginTop: spacing.xl, gap: spacing.sm }}>
          <AppText variant="heading" accessibilityRole="header">
            {s.heading}
          </AppText>
          {s.paragraphs?.map((p, i) => (
            <AppText key={i} color={colors.textSecondary}>
              {fill(p)}
            </AppText>
          ))}
          {s.bullets?.map((b, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: spacing.sm }}>
              <AppText color={colors.primary}>•</AppText>
              <AppText color={colors.textSecondary} style={{ flex: 1 }}>
                {fill(b)}
              </AppText>
            </View>
          ))}
          {s.after?.map((p, i) => (
            <AppText key={`a${i}`} color={colors.textSecondary}>
              {fill(p)}
            </AppText>
          ))}
        </View>
      ))}
    </Screen>
  );
}
