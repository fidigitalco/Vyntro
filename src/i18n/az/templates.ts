import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Bütün bədən · 2 gün', description: 'Həftədə iki bütün bədən məşqi. Sadə və davamlı başlanğıc.' },
    fb3: {
      name: 'Bütün bədən · 3 gün',
      description: 'Aralarında bir istirahət günü olan üç bütün bədən məşqi. Yeni başlayanlar üçün əladır.',
    },
    ul4: {
      name: 'Üst / Alt bədən · 4 gün',
      description: 'İki üst bədən və iki alt bədən günü ilə hər əzələ həftədə iki dəfə işlənir.',
    },
    bw3: {
      name: 'Öz bədən çəkisi · 3 gün',
      description: 'Az və ya heç bir avadanlıq olmadan bütün bədən məşqləri. Əvvəlcə təkrar artırın, sonra daha çətin variantlara keçin.',
    },
    db3: { name: 'Hantellə bütün bədən · 3 gün', description: 'Yalnız hantellər və skamya ilə üç bütün bədən məşqi.' },
    ppl3: {
      name: 'İtələmə / Dartma / Ayaqlar · 3 gün',
      description: 'Hər məşq bir hərəkət növünə yönəlib. Hər əzələ həftədə bir dəfə işlənir.',
    },
    pplul5: {
      name: 'PPL + Üst/Alt bədən · 5 gün',
      description: 'İtələmə, dartma və ayaqlar, ardınca üst və alt bədən günü. Təcrübəli idmançılar üçün.',
    },
  },
  days: {
    fullBodyA: 'Bütün bədən A',
    fullBodyB: 'Bütün bədən B',
    fullBodyC: 'Bütün bədən C',
    upperA: 'Üst bədən A',
    upperB: 'Üst bədən B',
    lowerA: 'Alt bədən A',
    lowerB: 'Alt bədən B',
    bodyweightA: 'Öz çəki A',
    bodyweightB: 'Öz çəki B',
    bodyweightC: 'Öz çəki C',
    dumbbellA: 'Hantel A',
    dumbbellB: 'Hantel B',
    dumbbellC: 'Hantel C',
    push: 'İtələmə',
    pull: 'Dartma',
    legs: 'Ayaqlar',
    upper: 'Üst bədən',
    lower: 'Alt bədən',
  },
};
