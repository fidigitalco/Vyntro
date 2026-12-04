import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { ProGate, ScreenHeader } from '../components/common';
import { AppText, Button, Card, Chip, Row, Screen, SectionHeader } from '../components/ui';
import { canAdd } from '../domain/pro';
import { errorText, formatDay, useT, type TFunction } from '../i18n';
import { localDay } from '../lib/dates';
import { PHOTO_POSES, photoRepository, type ProgressPhoto } from '../repositories/photoRepository';
import { useProStore } from '../state/proStore';
import { colors, radius, spacing } from '../theme';

/** Stored pose values are the English keys; unknown values are shown as stored. */
const poseLabel = (pose: string | null, t: TFunction) =>
  pose && (PHOTO_POSES as readonly string[]).includes(pose) ? t(`common.photoPoses.${pose as (typeof PHOTO_POSES)[number]}`) : (pose ?? '');

export default function Photos() {
  const t = useT();
  const db = useSQLiteContext();
  const isPro = useProStore((s) => s.isPro);
  const photoLimit = useProStore((s) => s.limits.progressPhotos);
  const [photos, setPhotos] = useState<ProgressPhoto[]>([]);
  const [pose, setPose] = useState<string>('Front');
  const [selected, setSelected] = useState<ProgressPhoto | null>(null);
  const [compare, setCompare] = useState<string[]>([]);

  const load = useCallback(async () => setPhotos(await photoRepository.list(db)), [db]);
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const atLimit = !canAdd(photos.length, photoLimit);

  const add = async (source: 'camera' | 'library') => {
    if (atLimit) {
      if (!isPro) router.push('/pro');
      return;
    }
    try {
      const perm =
        source === 'camera' ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert(t('photos.permissionTitle'), t(source === 'camera' ? 'photos.permissionCamera' : 'photos.permissionLibrary'));
        return;
      }
      const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.8, allowsEditing: true, aspect: [3, 4] };
      const res = source === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
      if (res.canceled || !res.assets?.[0]) return;
      await photoRepository.add(db, res.assets[0].uri, localDay(), pose);
      await load();
    } catch (e) {
      Alert.alert(t('photos.couldNotAdd'), errorText(e, t));
    }
  };

  const remove = (p: ProgressPhoto) =>
    Alert.alert(t('photos.deleteTitle'), t('photos.deleteBody'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('common.actions.delete'),
        style: 'destructive',
        onPress: async () => {
          await photoRepository.remove(db, p);
          setSelected(null);
          setCompare(compare.filter((c) => c !== p.id));
          load();
        },
      },
    ]);

  const toggleCompare = (p: ProgressPhoto) => {
    if (compare.includes(p.id)) setCompare(compare.filter((c) => c !== p.id));
    else setCompare([...compare, p.id].slice(-2));
  };

  const pair = compare.map((id) => photos.find((p) => p.id === id)).filter((p): p is ProgressPhoto => !!p);

  return (
    <Screen>
      <ScreenHeader title={t('photos.title')} subtitle={t('photos.subtitle')} />

      <Card style={{ gap: spacing.md }}>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          {PHOTO_POSES.map((p) => (
            <Chip key={p} label={t(`common.photoPoses.${p}`)} selected={pose === p} onPress={() => setPose(p)} />
          ))}
        </View>
        <Row style={{ gap: spacing.sm }}>
          <Button label={t('photos.take')} onPress={() => add('camera')} disabled={atLimit} style={{ flex: 1 }} />
          <Button label={t('photos.fromLibrary')} variant="secondary" onPress={() => add('library')} disabled={atLimit} style={{ flex: 1 }} />
        </Row>
        <AppText variant="caption" color={atLimit ? colors.warning : colors.textSecondary}>
          {t('photos.count', { count: photos.length, limit: photoLimit })}
        </AppText>
        <AppText variant="caption" color={colors.muted}>
          {t('photos.privacyNote')}
        </AppText>
      </Card>

      {atLimit ? (
        <View style={{ marginTop: spacing.md }}>
          {isPro ? (
            <Card>
              <AppText color={colors.textSecondary}>{t('photos.limitProBody', { limit: photoLimit })}</AppText>
            </Card>
          ) : (
            <ProGate title={t('photos.limitTitle')} description={t('photos.limitBody', { limit: photoLimit })} />
          )}
        </View>
      ) : null}

      {selected ? (
        <Card style={{ marginTop: spacing.lg, gap: spacing.sm }}>
          <Image source={{ uri: selected.fileUri }} style={{ width: '100%', aspectRatio: 3 / 4, borderRadius: radius.md }} contentFit="cover" />
          <AppText color={colors.textSecondary}>
            {formatDay(selected.takenOn)}
            {selected.pose ? ` · ${poseLabel(selected.pose, t)}` : ''}
          </AppText>
          <Row style={{ gap: spacing.sm }}>
            <Button label={t('common.actions.close')} variant="secondary" onPress={() => setSelected(null)} style={{ flex: 1 }} />
            <Button label={t('common.actions.delete')} variant="danger" onPress={() => remove(selected)} style={{ flex: 1 }} />
          </Row>
        </Card>
      ) : null}

      <SectionHeader title={t('photos.all')} subtitle={isPro ? t('photos.longPressHint') : undefined} />
      {photos.length === 0 ? (
        <Card>
          <AppText color={colors.textSecondary}>{t('photos.empty')}</AppText>
        </Card>
      ) : (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          {photos.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => setSelected(p)}
              onLongPress={() => isPro && toggleCompare(p)}
              accessibilityRole="imagebutton"
              accessibilityLabel={t('photos.photoA11y', { date: formatDay(p.takenOn), pose: poseLabel(p.pose, t) })}
              style={{ width: '31%' }}
            >
              <Image
                source={{ uri: p.fileUri }}
                style={{
                  width: '100%',
                  aspectRatio: 3 / 4,
                  borderRadius: radius.sm,
                  borderWidth: compare.includes(p.id) ? 2 : 0,
                  borderColor: colors.primary,
                }}
                contentFit="cover"
              />
              <AppText variant="caption" color={colors.textSecondary}>
                {formatDay(p.takenOn, { month: 'short', day: 'numeric' })} {poseLabel(p.pose, t)}
              </AppText>
            </Pressable>
          ))}
        </View>
      )}

      <SectionHeader title={t('photos.sideBySide')} />
      {!isPro ? (
        <ProGate title={t('photos.gateTitle')} description={t('photos.gateDescription')} />
      ) : pair.length === 2 ? (
        <Card>
          <Row style={{ gap: spacing.sm, alignItems: 'flex-start' }}>
            {pair
              .sort((x, y) => x.takenOn.localeCompare(y.takenOn))
              .map((p) => (
                <View key={p.id} style={{ flex: 1, gap: 4 }}>
                  <Image source={{ uri: p.fileUri }} style={{ width: '100%', aspectRatio: 3 / 4, borderRadius: radius.sm }} contentFit="cover" />
                  <AppText variant="caption" color={colors.textSecondary}>
                    {formatDay(p.takenOn)}
                  </AppText>
                </View>
              ))}
          </Row>
        </Card>
      ) : (
        <Card>
          <AppText color={colors.textSecondary}>{t('photos.compareHint')}</AppText>
        </Card>
      )}
    </Screen>
  );
}
