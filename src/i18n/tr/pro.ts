import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Sınırsız antrenman programı', description: 'Ücretsiz sürümde {{limit}} aktif program bulunur.' },
    history: { title: 'Tüm antrenman geçmişi', description: 'Kaydettiğiniz tüm antrenmanları görün. Ücretsiz sürüm son {{days}} günü gösterir, eski antrenmanlar saklanır.' },
    ai: { title: 'Daha fazla yapay zekâ isteği', description: 'Her ay yapay zekâ koçuna daha çok soru sorun ve daha çok yemek tarayın.' },
    photos: { title: 'Daha fazla ilerleme fotoğrafı', description: 'İlerlemenizin uzun bir fotoğraf geçmişini saklayın.' },
    measurements: { title: 'Sınırsız vücut ölçüsü', description: 'Vücut ölçülerinizi istediğiniz sıklıkta kaydedin.' },
    stats: { title: 'Gelişmiş istatistik ve rapor', description: 'Kas hacmi, güç eğilimleri, uzun grafik aralıkları ve ayrıntılı haftalık rapor.' },
    templates: { title: 'Daha fazla plan şablonu', description: 'Push/Pull/Legs, 5 günlük bölünmüş program ve yalnızca dambıllı planlar.' },
    compare: { title: 'Ölçü ve fotoğraf karşılaştırması', description: 'Herhangi iki tarihi yan yana karşılaştırın.' },
    csv: { title: 'CSV dışa aktarma', description: 'Antrenman, kilo ve beslenme verilerinin tablo programlarına uygun dışa aktarımı.' },
  },
  disclosure:
    'Aylık ve yıllık planlar, mevcut dönemin bitiminden en az 24 saat önce iptal edilmedikçe otomatik olarak yenilenir. Yenileme ücreti, dönem bitmeden önceki 24 saat içinde hesabınızdan tahsil edilir. Aboneliğinizi App Store veya Google Play hesap ayarlarınızdan istediğiniz zaman yönetebilir veya iptal edebilirsiniz. Ömür boyu seçeneği tek seferlik bir satın almadır. Pro sona ererse hiçbir şey silinmez: tüm verileriniz bu cihazda kalır ve ücretsiz limitler yeniden geçerli olur.',
};
