import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { ListRow, ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Divider, Field, Screen } from '../../components/ui';
import type { Food } from '../../domain/models';
import { useT } from '../../i18n';
import { foodRepository } from '../../repositories/foodRepository';
import { colors, spacing } from '../../theme';

export default function MyFoods() {
  const t = useT();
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
      <Card style={{ marginTop: spacing.md }}>
        {foods.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('food.list.empty')}</AppText>
        ) : (
          foods.map((f, i) => (
            <View key={f.id}>
              {i > 0 ? <Divider /> : null}
              <ListRow
                title={f.isFavorite ? t('food.list.favoriteName', { name: f.name }) : f.name}
                subtitle={t('food.macroLine', { size: f.servingSize, unit: f.servingUnit, kcal: Math.round(f.calories), p: f.proteinG, c: f.carbsG, f: f.fatG })}
                onPress={() => router.push({ pathname: '/food/edit', params: { id: f.id } })}
              />
            </View>
          ))
        )}
      </Card>
      <Button label={t('food.createFood')} onPress={() => router.push('/food/edit')} style={{ marginTop: spacing.lg }} />
    </Screen>
  );
}
