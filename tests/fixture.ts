import type { Catalog } from '../src/catalog';

export const fixture: Catalog = {
  categories: [
    { id: 'a', name: { fr: 'Catégorie A', ar: 'الفئة أ', en: 'Category A' } },
    { id: 'b', name: { fr: 'Catégorie B', ar: 'الفئة ب', en: 'Category B' } },
  ],
  products: [
    {
      id: 'test-a', categoryId: 'a', status: 'verified',
      name: { fr: 'Crêpe de test', ar: 'كريب تجريبي', en: 'Test crepe' },
      variants: [
        { id: 'simple', cents: 2500, name: { fr: 'Simple', ar: 'عادي', en: 'Regular' } },
        { id: 'large', cents: 3500, name: { fr: 'Grande', ar: 'كبير', en: 'Large' } },
      ],
      extras: [{ id: 'extra', cents: 500, name: { fr: 'Supplément test', ar: 'إضافة تجريبية', en: 'Test extra' } }],
    },
    {
      id: 'test-b', categoryId: 'b', status: 'pending',
      name: { fr: 'Prix à vérifier', ar: 'سعر قيد المراجعة', en: 'Price pending' },
      variants: [],
    },
  ],
};
