import { isFoodBarcode, lookupBarcode, parseProduct } from '../openFoodFacts';

describe('Open Food Facts', () => {
  it('accepts only food barcodes', () => {
    expect(isFoodBarcode('4600494000123')).toBe(true);
    expect(isFoodBarcode('12345670')).toBe(true);
    expect(isFoodBarcode('https://example.com')).toBe(false);
    expect(isFoodBarcode('123')).toBe(false);
  });

  it('reads nutrition per 100 g and prefers the app language name', () => {
    const r = parseProduct(
      '4600494000123',
      {
        product_name: 'Yogurt',
        product_name_ru: 'Йогурт',
        brands: 'Milky, Other',
        serving_quantity: '125',
        nutriments: { 'energy-kcal_100g': 61.4, proteins_100g: 3.24, carbohydrates_100g: 4.7, fat_100g: 3.2 },
      },
      'ru',
    );
    expect(r).toEqual({
      status: 'found',
      product: {
        barcode: '4600494000123',
        name: 'Йогурт',
        brand: 'Milky',
        per100: { calories: 61, proteinG: 3.2, carbsG: 4.7, fatG: 3.2 },
        servingG: 125,
      },
    });
  });

  it('converts kJ when kcal is missing', () => {
    const r = parseProduct('12345670', { product_name: 'Bar', nutriments: { energy_100g: 2092 } }, 'en');
    expect(r.status === 'found' && r.product.per100.calories).toBe(500);
  });

  it('reports a product without nutrition', () => {
    expect(parseProduct('12345670', { product_name: 'Tea' }, 'en')).toEqual({ status: 'noNutrition', name: 'Tea' });
  });

  it('treats a 404 as not found', async () => {
    globalThis.fetch = jest.fn(async () => ({ ok: false, status: 404 })) as unknown as typeof fetch;
    expect(await lookupBarcode('12345670', 'en')).toEqual({ status: 'notFound' });
  });
});
