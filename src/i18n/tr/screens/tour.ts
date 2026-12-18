import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: "İleri",
  finish: "Başlayalım",
  skip: "Turu geç",
  progress: "Adım {{step}} / {{total}}",
  replay: "Uygulama turu",
  replaySubtitle: "Rehberli turu tekrar göster",
  steps: {
    welcome: {
      title: "FitFour’ya hoş geldiniz",
      body: "Beş bölümün kısa bir turu. Yaklaşık 30 saniye sürer.",
    },
    insights: {
      title: "Bugün: gününüz tek bakışta",
      body: "Bugünkü antrenman, sonraki ilerleme hedefi, protein, su ve kendi verilerinizden hesaplanan analizler.",
    },
    train: {
      title: "Antrenman: planlar ve seanslar",
      body: "Hazır bir plan seçin ya da kendinizinkini oluşturun, sonra antrenmana başlayın. Hareket kütüphanesi ve antrenman geçmişiniz de burada.",
    },
    workout: {
      title: "Antrenmanı kaydetmek",
      body: "Ağırlık ve tekrarı girip her seti işaretleyin. Dinlenme sayacı otomatik başlar; “Sonraki hedef” kartı son antrenmanınıza göre temkinli bir ilerleme önerir.",
    },
    progress: {
      title: "İlerleme: neler değişiyor",
      body: "Kas gruplarına göre denge, güç gelişimi, vücut ağırlığı, ölçüler, ilerleme fotoğrafları ve haftalık rapor.",
    },
    nutrition: {
      title: "Beslenme: önce protein",
      body: "Öğünlerinizi kaydedin, bugün ne kadar protein kaldığını görün ve suyunuzu takip edin.",
    },
    profile: {
      title: "Profil: ayarlarınız",
      body: "Dil, birimler ve hedefler, hatırlatıcılar, Apple Sağlık, yedekleme ve Pro yönetimi. Bu turu buradan tekrar açabilirsiniz.",
    },
    done: {
      title: "Her şey hazır",
      body: "Antrenman bölümünde bir plan seçerek başlayın. Verileriniz yalnızca bu cihazda kalır.",
    },
  },
};
