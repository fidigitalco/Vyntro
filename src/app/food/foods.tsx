import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';
import { ListRow, ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Divider, Field, Screen } from '../../components/ui';
import type { Food } from '../../domain/models';
import { useT } from '../../i18n';
import { energyUnit, toDisplayEnergy } from '../../domain/units';
import { foodRepository } from '../../repositories/foodRepository';
import { useUnits } from '../../state/units';
import { colors, spacing } from '../../theme';

export default function MyFoods() {
  const t = useT();
  const eu = useUnits().energy;
  const db = useSQLiteContext();
  const [query, setQuery] = useState('');
  const [foods, setFoods] = useState<Food[]>([]);

  useFocusEffect(
    useCallback(() => {
      foodRepository.searchFoods(db, query).then(setFoods);
    }, [db, query]),
  );

  return (
    <Screen>
      <ScreenHeader title={t('food.list.title')} subtitle={t('common.count.foods', { count: foods.length })} />
      <Field label={t('food.list.search')} value={query} onChangeText={setQuery} autoCorrect={false} />
      <AppText variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
        {t('food.list.tapToLog')}
      </AppText>
      <Card style={{ marginTop: spacing.sm }}>
        {foods.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('food.list.empty')}</AppText>
        ) : (
          foods.map((f, i) => (
            <View key={f.id}>
              {i > 0 ? <Divider /> : null}
              <ListRow
                title={f.isFavorite ? t('food.list.favoriteName', { name: f.name }) : f.name}
                subtitle={t('food.macroLine', { size: f.servingSize, unit: f.servingUnit, kcal: toDisplayEnergy(f.calories, eu), energyUnit: energyUnit(eu), p: f.proteinG, c: f.carbsG, f: f.fatG })}
                // Tap: log it (choose the amount, add to a meal). Pencil: edit the food itself.
                onPress={() => router.push({ pathname: '/food/add', params: { food: f.id } })}
                right={
                  <Pressable
                    onPress={() => router.push({ pathname: '/food/edit', params: { id: f.id } })}
                    accessibilityRole="button"
                    accessibilityLabel={t('food.list.editA11y', { name: f.name })}
                    hitSlop={12}
                  >
                    <Ionicons name="create-outline" size={22} color={colors.textSecondary} />
                  </Pressable>
                }
              />
            </View>
          ))
        )}
      </Card>
      <Button label={t('food.createFood')} onPress={() => router.push('/food/edit')} style={{ marginTop: spacing.lg }} />
    </Screen>
  );
}
