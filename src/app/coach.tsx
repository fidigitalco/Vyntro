import { Ionicons } from '@expo/vector-icons';
import { randomUUID } from 'expo-crypto';
import { router, useFocusEffect } from 'expo-router';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton, ScreenHeader } from '../components/common';
import { AppText } from '../components/ui';
import { formatDay, useLang, useT, type Lang } from '../i18n';
import { localDay } from '../lib/dates';
import { coachChatRepository, type CoachChat, type CoachMessage } from '../repositories/coachChatRepository';
import { usageRepository } from '../repositories/usageRepository';
import { api } from '../services/api/client';
import { buildUserSnapshot, coachSummaryFrom, type UserSnapshot } from '../services/userSnapshot';
import { useProfileStore } from '../state/profileStore';
import { useProStore } from '../state/proStore';
import { colors, radius, spacing } from '../theme';

/** Speech recognizer locale for each app language. */
const SPEECH_LANG: Record<Lang, string> = {
  en: 'en-US',
  ru: 'ru-RU',
  az: 'az-AZ',
  tr: 'tr-TR',
  es: 'es-ES',
  pt: 'pt-BR',
  fr: 'fr-FR',
  it: 'it-IT',
  de: 'de-DE',
  pl: 'pl-PL',
  uk: 'uk-UA',
  id: 'id-ID',
  zh: 'zh-CN',
  ja: 'ja-JP',
  ko: 'ko-KR',
  hi: 'hi-IN',
};

const emptyChat = (): CoachChat => ({ id: randomUUID(), title: '', updatedAt: new Date().toISOString(), messages: [] });

/**
 * The AI coach as a chat: questions on the right, answers on the left, a message box
 * (typed or dictated) at the bottom. Chats are kept on this device and listed in the history.
 */
export default function Coach() {
  const db = useSQLiteContext();
  const t = useT();
  const lang = useLang();
  const profile = useProfileStore((s) => s.profile);
  const aiLimit = useProStore((x) => x.limits.aiCoachPerMonth);
  const [snapshot, setSnapshot] = useState<UserSnapshot | null>(null);
  const [chat, setChat] = useState<CoachChat>(emptyChat);
  const [history, setHistory] = useState<CoachChat[] | null>(null);
  const [text, setText] = useState('');
  const [asking, setAsking] = useState(false);
  const [left, setLeft] = useState<number | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      if (profile) buildUserSnapshot(db, profile).then((x) => alive && setSnapshot(x)).catch(() => {});
      return () => {
        alive = false;
      };
    }, [db, profile]),
  );

  useEffect(() => {
    let alive = true;
    usageRepository
      .left(db, 'aiCoach', aiLimit)
      .then((n) => alive && setLeft(n))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [db, aiLimit]);

  /** Adds messages to the open chat and saves it. */
  const append = (base: CoachChat, ...msgs: Omit<CoachMessage, 'id'>[]): CoachChat => {
    const next: CoachChat = {
      ...base,
      title: base.title || msgs.find((m) => m.from === 'me')?.text || '',
      updatedAt: new Date().toISOString(),
      messages: [...base.messages, ...msgs.map((m) => ({ ...m, id: randomUUID() }))],
    };
    setChat(next);
    coachChatRepository.save(db, next).catch(() => {});
    return next;
  };

  const send = async (raw: string) => {
    const question = raw.trim().slice(0, 500);
    if (!question || asking) return;
    if (api.available && left === 0) return router.push('/pro');
    setText('');
    // Without the Vyntro server there is no AI: say so in the chat instead of failing silently.
    if (!api.available || !snapshot) {
      append(chat, { from: 'me', text: question }, { from: 'coach', text: api.available ? t('me.ai.error') : t('me.ai.offlineReply'), error: api.available });
      return;
    }
    const withQuestion = append(chat, { from: 'me', text: question });
    setAsking(true);
    try {
      const res = await api.coach({ summary: coachSummaryFrom(snapshot), question, lang });
      append(withQuestion, { from: 'coach', text: res.answer, suggestions: res.suggestions ?? [] });
      const used = await usageRepository.record(db, 'aiCoach');
      setLeft(Math.max(0, aiLimit - used));
    } catch {
      append(withQuestion, { from: 'coach', text: t('me.ai.error'), error: true });
    } finally {
      setAsking(false);
    }
  };

  // ---------- History ----------
  const openHistory = async () => {
    if (history) return setHistory(null);
    setHistory(await coachChatRepository.list(db).catch(() => []));
  };
  const newChat = () => {
    setChat(emptyChat());
    setHistory(null);
    setText('');
  };
  const openChat = (c: CoachChat) => {
    setChat(c);
    setHistory(null);
  };
  const deleteChat = (c: CoachChat) =>
    Alert.alert(t('me.ai.deleteChat'), c.title, [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('common.actions.delete'),
        style: 'destructive',
        onPress: async () => {
          await coachChatRepository.remove(db, c.id).catch(() => {});
          setHistory(await coachChatRepository.list(db).catch(() => []));
          if (c.id === chat.id) setChat(emptyChat());
        },
      },
    ]);

  // ---------- Voice ----------
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const heardRef = useRef('');
  /** What to do with the words when listening ends: keep them in the box, or throw them away (X). */
  const onEnd = useRef<'keep' | 'discard'>('discard');

  useSpeechRecognitionEvent('result', (e) => {
    const words = e.results[0]?.transcript ?? '';
    heardRef.current = words;
    setHeard(words);
  });
  useSpeechRecognitionEvent('end', () => {
    if (onEnd.current === 'keep' && heardRef.current.trim()) {
      const words = heardRef.current.trim();
      setText((prev) => (prev.trim() ? `${prev.trim()} ${words}` : words).slice(0, 500));
    }
    onEnd.current = 'discard';
    heardRef.current = '';
    setHeard('');
    setListening(false);
  });
  useSpeechRecognitionEvent('error', (e) => {
    setListening(false);
    if (e.error === 'aborted') return;
    if (e.error === 'not-allowed') Alert.alert(t('me.ai.voice'), t('me.ai.voiceDenied'));
    else if (e.error === 'language-not-supported' || e.error === 'service-not-allowed') Alert.alert(t('me.ai.voice'), t('me.ai.voiceUnsupported'));
    else if (e.error === 'no-speech' || e.error === 'speech-timeout') Alert.alert(t('me.ai.voice'), t('me.ai.voiceNothing'));
  });
  // Leaving the screen stops the microphone.
  useEffect(() => () => ExpoSpeechRecognitionModule.abort(), []);

  const startVoice = async () => {
    try {
      const perm = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
      if (!perm.granted) return Alert.alert(t('me.ai.voice'), t('me.ai.voiceDenied'));
      heardRef.current = '';
      setHeard('');
      onEnd.current = 'keep';
      setListening(true);
      ExpoSpeechRecognitionModule.start({ lang: SPEECH_LANG[lang], interimResults: true, continuous: true, addsPunctuation: true });
    } catch {
      setListening(false);
      Alert.alert(t('me.ai.voice'), t('me.ai.voiceUnsupported'));
    }
  };
  /** ✓: stop and put the words in the message box, to check before sending. */
  const finishVoice = () => {
    onEnd.current = 'keep';
    ExpoSpeechRecognitionModule.stop();
  };
  /** X: stop and throw the words away. */
  const cancelVoice = () => {
    onEnd.current = 'discard';
    heardRef.current = '';
    setHeard('');
    setListening(false);
    ExpoSpeechRecognitionModule.abort();
  };

  const examples = [t('me.ai.example1'), t('me.ai.example2'), t('me.ai.example3')];
  const canSend = text.trim().length > 0 && !asking;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={{ paddingHorizontal: spacing.lg }}>
          <ScreenHeader
            title={history ? t('me.ai.history') : t('me.ai.title')}
            subtitle={!history && api.available && left !== null ? t('me.ai.left', { count: left, limit: aiLimit }) : undefined}
            onBack={history ? () => setHistory(null) : undefined}
            right={
              <View style={{ flexDirection: 'row', gap: spacing.md }}>
                <IconButton icon={history ? 'chatbubbles' : 'time-outline'} label={t('me.ai.history')} onPress={openHistory} />
                <IconButton icon="create-outline" label={t('me.ai.newChat')} onPress={newChat} />
              </View>
            }
          />
        </View>

        {history ? (
          <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, gap: spacing.sm }}>
            {history.length === 0 ? (
              <AppText color={colors.textSecondary} style={{ textAlign: 'center', marginTop: spacing.xl }}>
                {t('me.ai.historyEmpty')}
              </AppText>
            ) : (
              history.map((c) => (
                <View
                  key={c.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    backgroundColor: c.id === chat.id ? colors.primaryTint : colors.surface,
                    borderRadius: radius.md,
                    paddingLeft: spacing.md,
                    paddingRight: spacing.sm,
                  }}
                >
                  <Pressable onPress={() => openChat(c)} accessibilityRole="button" style={{ flex: 1, paddingVertical: spacing.md, gap: 2 }}>
                    <AppText variant="bodyStrong" numberOfLines={1}>
                      {c.title}
                    </AppText>
                    <AppText variant="caption" color={colors.textSecondary}>
                      {formatDay(localDay(new Date(c.updatedAt)))} · {c.messages.length}
                    </AppText>
                  </Pressable>
                  <IconButton icon="trash-outline" label={`${t('common.actions.delete')}: ${c.title}`} color={colors.textSecondary} onPress={() => deleteChat(c)} />
                </View>
              ))
            )}
          </ScrollView>
        ) : (
          <ScrollView
            ref={scroll}
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, gap: spacing.md }}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
            onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
          >
            <Bubble from="coach" text={t('me.ai.hello')} />
            {chat.messages.length === 0 ? (
              <View style={{ gap: spacing.sm, alignItems: 'flex-end' }}>
                {examples.map((q) => (
                  <Pressable
                    key={q}
                    onPress={() => send(q)}
                    accessibilityRole="button"
                    style={({ pressed }) => ({
                      borderWidth: 1,
                      borderColor: colors.primary,
                      borderRadius: radius.lg,
                      paddingVertical: spacing.sm,
                      paddingHorizontal: spacing.md,
                      maxWidth: '85%',
                      backgroundColor: pressed ? colors.primaryTint : 'transparent',
                    })}
                  >
                    <AppText color={colors.primary}>{q}</AppText>
                  </Pressable>
                ))}
              </View>
            ) : null}
            {chat.messages.map((m) => (
              <Bubble key={m.id} from={m.from} text={m.text} suggestions={m.suggestions} error={m.error} />
            ))}
            {asking ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <ActivityIndicator color={colors.primary} />
                <AppText variant="caption" color={colors.textSecondary}>
                  {t('me.ai.asking')}
                </AppText>
              </View>
            ) : null}
            <AppText variant="caption" color={colors.muted} style={{ textAlign: 'center' }}>
              {t('me.ai.disclaimer')}
            </AppText>
          </ScrollView>
        )}

        {history ? null : listening ? (
          // Dictating: the words appear live; X throws them away, ✓ puts them in the box to check before sending.
          <View style={[barStyle, { alignItems: 'center' }]}>
            <RoundButton icon="close" label={t('common.actions.cancel')} onPress={cancelVoice} />
            <View
              style={{
                flex: 1,
                minHeight: 44,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.sm,
                borderRadius: radius.xl,
                borderWidth: 1,
                borderColor: colors.error,
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm,
              }}
            >
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.error }} />
              <AppText color={heard ? colors.text : colors.textSecondary} style={{ flex: 1 }} numberOfLines={4}>
                {heard || t('me.ai.listening')}
              </AppText>
            </View>
            <RoundButton icon="checkmark" label={t('common.actions.done')} onPress={finishVoice} primary />
          </View>
        ) : (
          <View style={barStyle}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder={t('me.ai.messagePlaceholder')}
              placeholderTextColor={colors.muted}
              multiline
              maxLength={500}
              accessibilityLabel={t('me.ai.title')}
              style={{
                flex: 1,
                minHeight: 44,
                maxHeight: 120,
                color: colors.text,
                fontSize: 16,
                backgroundColor: colors.surface,
                borderRadius: radius.xl,
                borderWidth: 1,
                borderColor: colors.divider,
                paddingHorizontal: spacing.lg,
                paddingTop: 12,
                paddingBottom: 12,
              }}
            />
            <RoundButton icon="mic" label={t('me.ai.voice')} onPress={startVoice} disabled={asking} />
            <RoundButton icon="arrow-up" label={t('me.ai.ask')} onPress={() => send(text)} disabled={!canSend} primary />
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const barStyle = {
  flexDirection: 'row',
  alignItems: 'flex-end',
  gap: spacing.sm,
  paddingHorizontal: spacing.lg,
  paddingVertical: spacing.sm,
  borderTopWidth: 1,
  borderTopColor: colors.divider,
} as const;

function RoundButton({
  icon,
  label,
  onPress,
  disabled,
  primary,
}: {
  icon: 'mic' | 'arrow-up' | 'close' | 'checkmark';
  label: string;
  onPress: () => void;
  disabled?: boolean;
  primary?: boolean;
}) {
  const bg = disabled ? colors.elevated : primary ? colors.primary : colors.surface;
  const fg = disabled ? colors.muted : primary ? colors.onPrimary : colors.primary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      hitSlop={4}
      style={({ pressed }) => ({
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bg,
        borderWidth: primary || disabled ? 0 : 1,
        borderColor: colors.divider,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Ionicons name={icon} size={22} color={fg} />
    </Pressable>
  );
}

function Bubble({ from, text, suggestions, error }: { from: 'me' | 'coach'; text: string; suggestions?: string[]; error?: boolean }) {
  const mine = from === 'me';
  return (
    <View style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '85%', flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-end' }}>
      {!mine ? (
        <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primaryTint, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="sparkles" size={15} color={colors.primary} />
        </View>
      ) : null}
      <View
        style={{
          flexShrink: 1,
          gap: spacing.xs,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          borderRadius: radius.lg,
          borderBottomRightRadius: mine ? 4 : radius.lg,
          borderBottomLeftRadius: mine ? radius.lg : 4,
          backgroundColor: mine ? colors.primary : colors.elevated,
        }}
      >
        <AppText color={mine ? colors.onPrimary : error ? colors.error : colors.text}>{text}</AppText>
        {suggestions?.map((x, i) => (
          <AppText key={i} color={colors.textSecondary}>
            • {x}
          </AppText>
        ))}
      </View>
    </View>
  );
}
