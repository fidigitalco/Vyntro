import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Tüm Vücut · 2 gün', description: 'Haftada iki tüm vücut antrenmanı. Basit ve sürdürülebilir bir başlangıç noktası.' },
    fb3: { name: 'Tüm Vücut · 3 gün', description: 'Aralarında birer dinlenme günü olan üç tüm vücut antrenmanı. Yeni başlayanlar için ideal.' },
    ul4: { name: 'Üst / Alt Vücut · 4 gün', description: 'İki üst vücut ve iki alt vücut gününde her kas haftada iki kez çalışılır.' },
    bw3: { name: 'Vücut Ağırlığı · 3 gün', description: 'Çok az ekipmanla veya ekipmansız tüm vücut antrenmanları. Önce tekrar ekleyin, sonra daha zor varyasyonlara geçin.' },
    db3: { name: 'Dambıl ile Tüm Vücut · 3 gün', description: 'Yalnızca dambıl ve sehpa kullanılan üç tüm vücut antrenmanı.' },
    ppl3: { name: 'Push / Pull / Legs · 3 gün', description: 'Her antrenman tek bir hareket örüntüsüne odaklanır. Her kas haftada bir kez çalışılır.' },
    pplul5: { name: 'PPL + Üst/Alt · 5 gün', description: 'Push, pull ve bacak günlerinin ardından bir üst ve bir alt vücut günü. Deneyimli sporcular için.' },
  },
  days: {
    fullBodyA: 'Tüm Vücut A',
    fullBodyB: 'Tüm Vücut B',
    fullBodyC: 'Tüm Vücut C',
    upperA: 'Üst Vücut A',
    upperB: 'Üst Vücut B',
    lowerA: 'Alt Vücut A',
    lowerB: 'Alt Vücut B',
    bodyweightA: 'Vücut Ağırlığı A',
    bodyweightB: 'Vücut Ağırlığı B',
    bodyweightC: 'Vücut Ağırlığı C',
    dumbbellA: 'Dambıl A',
    dumbbellB: 'Dambıl B',
    dumbbellC: 'Dambıl C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Bacak',
    upper: 'Üst Vücut',
    lower: 'Alt Vücut',
  },
};
