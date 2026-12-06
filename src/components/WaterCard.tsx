import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import type { UnitSystem } from '../domain/models';
import { errorText, useT } from '../i18n';
import { localDay } from '../lib/dates';
import { waterRepository } from '../repositories/waterRepository';
import { colors, spacing } from '../theme';
import { IconButton, Stepper } from './common';
import { parseDecimal } from '../domain/units';
import { AppText, Button, Card, Field, ProgressBar, Row, tapHaptic } from './ui';

export const ML_PER_FL_OZ = 29.5735;

/** Daily water tracker. Stores millilitres; shows fl oz for imperial users. */
export function WaterCard({ units, day = localDay(), editableTarget = false }: { units: UnitSystem; day?: string; editableTarget?: boolean }) {
  const db = useSQLiteContext();
  const t = useT();
  const [total, setTotal] = useState(0);
  const [target, setTarget] = useState(2500);
  const [custom, setCustom] = useState<string | null>(null);

  const load = useCallback(async () => {
    setTotal(await waterRepository.totalForDay(db, day));
    setTarget(await waterRepository.target(db));
  }, [db, day]);

  useEffect(() => {
    let alive = true;
    Promise.all([waterRepository.totalForDay(db, day), waterRepository.target(db)]).then(([ml, tgt]) => {
      if (!alive) return;
      setTotal(ml);
      setTarget(tgt);
    });
    return () => {
      alive = false;
    };
  }, [db, day]);

  const imperial = units === 'imperial';
  const unit = imperial ? t('water.flOz') : t('water.ml');
  const show = (ml: number) => (imperial ? Math.round(ml / ML_PER_FL_OZ) : Math.round(ml));
  const steps = imperial ? [8, 16] : [250, 500];

  const run = async (fn: () => Promise<void>) => { // i18n-ignore (type signature, not text)
    try {
      await fn();
      await load();
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
    }
  };

  const add = (amount: number) => {
    tapHaptic();
    run(() => waterRepository.add(db, day, Math.round(imperial ? amount * ML_PER_FL_OZ : amount)));
  };

  return (
    <Card style={{ gap: spacing.sm }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <AppText variant="label" color={colors.textSecondary}>
          {t('water.title')}
        </AppText>
        <AppText variant="bodyStrong">{t('water.ofTarget', { value: show(total), target: show(target), unit })}</AppText>
      </Row>
      <ProgressBar value={total} max={target} color={colors.water} label={t('water.progress')} />
      <AppText variant="caption" color={total >= target ? colors.primary : colors.textSecondary}>
        {total >= target ? t('water.reached') : t('water.remaining', { value: show(target - total), unit })}
      </AppText>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {steps.map((s) => (
          <Button
            key={s}
            label={t('water.add', { amount: s, unit })}
            accessibilityHint={t('water.addA11y', { amount: s, unit })}
            variant="secondary"
            onPress={() => add(s)}
            style={{ flex: 1, minHeight: 44 }}
          />
        ))}
        <Button label={t('water.custom')} variant="secondary" onPress={() => setCustom(custom === null ? '' : null)} style={{ flex: 1, minHeight: 44 }} />
      </View>
      {custom !== null ? (
        <Row style={{ gap: spacing.sm, alignItems: 'flex-end' }}>
          <Field
            label={t('water.customAmount', { unit })}
            value={custom}
            onChangeText={setCustom}
            keyboardType="number-pad"
            suffix={unit}
            style={{ flex: 1 }}
            autoFocus
          />
          <Button
            label={t('common.actions.add')}
            disabled={!(parseDecimal(custom, { min: 1, max: imperial ? 170 : 5000 }) ?? 0)}
            onPress={() => {
              const v = parseDecimal(custom, { min: 1, max: imperial ? 170 : 5000 });
              if (!v) return;
              add(v);
              setCustom(null);
            }}
            style={{ minHeight: 48 }}
          />
          {/* Close the custom amount without adding anything. */}
          <IconButton icon="close" label={t('common.actions.cancel')} onPress={() => setCustom(null)} />
        </Row>
      ) : null}
      {total > 0 ? <Button label={t('water.undo')} variant="ghost" onPress={() => run(() => waterRepository.undoLast(db, day))} /> : null}
      {editableTarget ? (
        <Stepper
          label={t('water.target')}
          value={target}
          min={500}
          max={6000}
          step={imperial ? Math.round(8 * ML_PER_FL_OZ) : 250}
          format={(v) => `${show(v)} ${unit}`}
          onChange={(v) => run(() => waterRepository.setTarget(db, v))}
        />
      ) : null}
    </Card>
  );
}
