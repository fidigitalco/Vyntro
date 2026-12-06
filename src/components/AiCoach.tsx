import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLang, useT } from '../i18n';
import { usageRepository } from '../repositories/usageRepository';
import { api } from '../services/api/client';
import { coachSummaryFrom, type UserSnapshot } from '../services/userSnapshot';
import { useProStore } from '../state/proStore';
import { colors, spacing } from '../theme';
import { AppText, Button, Card, Field, SectionHeader } from './ui';

/** Ask the AI coach a question; it answers from a short summary of your own data. */
export function AiCoach({ snapshot, autoFocus = false, header = true }: { snapshot: UserSnapshot | null; autoFocus?: boolean; header?: boolean }) {
  const db = useSQLiteContext();
  const t = useT();
  const lang = useLang();
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState<{ text: string; suggestions: string[] } | null>(null);
  const [aiError, setAiError] = useState(false);
  const aiLimit = useProStore((x) => x.limits.aiCoachPerMonth);
  const isPro = useProStore((x) => x.isPro);
  const [aiLeft, setAiLeft] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    usageRepository
      .left(db, 'aiCoach', aiLimit)
      .then((n) => alive && setAiLeft(n))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [db, aiLimit]);

  const ask = async () => {
    if (!snapshot || !question.trim()) return;
    if (aiLeft === 0) return router.push('/pro');
    setAsking(true);
    setAiError(false);
    try {
      const res = await api.coach({ summary: coachSummaryFrom(snapshot), question: question.trim().slice(0, 500), lang });
      setAnswer({ text: res.answer, suggestions: res.suggestions ?? [] });
      const used = await usageRepository.record(db, 'aiCoach');
      setAiLeft(Math.max(0, aiLimit - used));
    } catch {
      setAiError(true);
    } finally {
      setAsking(false);
    }
  };

  return (
    <>
      {header ? (
        <SectionHeader title={api.available ? t('me.ai.title') : t('me.ai.soonTitle')} subtitle={api.available ? t('me.ai.subtitle') : undefined} />
      ) : null}
      <Card style={{ gap: spacing.md }}>
        {api.available ? (
          <>
            <Field
              label={t('me.ai.title')}
              value={question}
              onChangeText={setQuestion}
              placeholder={t('me.ai.placeholder')}
              multiline
              maxLength={500}
              autoFocus={autoFocus}
            />
            {aiLeft !== null ? (
              <AppText variant="caption" color={aiLeft === 0 ? colors.warning : colors.textSecondary}>
                {t('me.ai.left', { count: aiLeft, limit: aiLimit })}
              </AppText>
            ) : null}
            {aiLeft === 0 ? (
              <Button label={isPro ? t('me.ai.limitReached') : t('me.ai.upgrade')} variant="secondary" onPress={() => router.push('/pro')} disabled={isPro} />
            ) : (
              <Button label={asking ? t('me.ai.asking') : t('me.ai.ask')} onPress={ask} disabled={asking || !question.trim() || !snapshot} />
            )}
            {aiError ? <AppText color={colors.error}>{t('me.ai.error')}</AppText> : null}
            {answer ? (
              <View style={{ gap: spacing.sm }}>
                <AppText>{answer.text}</AppText>
                {answer.suggestions.map((x, i) => (
                  <AppText key={i} color={colors.textSecondary}>
                    • {x}
                  </AppText>
                ))}
              </View>
            ) : null}
            <AppText variant="caption" color={colors.muted}>
              {t('me.ai.disclaimer')}
            </AppText>
          </>
        ) : (
          <AppText color={colors.textSecondary}>{t('me.ai.soonBody')}</AppText>
        )}
      </Card>
    </>
  );
}
