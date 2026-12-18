import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'वैकल्पिक — डिफ़ॉल्ट रूप से बंद',
  connect: '{{platform}} कनेक्ट करें',
  connectDescription: 'FitFour और Apple Health के बीच वर्कआउट और शरीर का वज़न शेयर करें।',
  whatToSync: 'क्या सिंक करें',
  saveWorkouts: {
    title: 'वर्कआउट सेव करें',
    description: 'पूरे हुए सेशन शुरू और खत्म होने के समय के साथ Strength Training के रूप में सेव होते हैं।',
  },
  saveWeight: {
    title: 'शरीर का वज़न सेव करें',
    description: 'FitFour में दर्ज वज़न Apple Health में भी सेव होते हैं।',
  },
  readWeight: {
    title: 'शरीर का वज़न पढ़ें',
    description: 'स्मार्ट स्केल या दूसरे ऐप्स के वज़न इम्पोर्ट होते हैं (दिन में एक)।',
  },
  importNow: 'अभी वज़न इम्पोर्ट करें',
  lastImport: 'पिछला इम्पोर्ट: {{date}}',
  notImported: 'अभी तक इम्पोर्ट नहीं हुआ।',
  checkedOnOpen: 'ऐप खुलने पर भी नए वज़न जाँचे जाते हैं।',
  privacySection: 'प्राइवेसी',
  privacyText:
    'हेल्थ डेटा सिर्फ़ इसी डिवाइस पर FitFour और Apple Health के बीच जाता है। इसे कभी अपलोड नहीं किया जाता, बेचा नहीं जाता और विज्ञापन के लिए इस्तेमाल नहीं किया जाता। इसे बंद करने पर सिंक रुक जाता है; Apple Health में पहले से मौजूद डेटा वहीं रहता है और Health ऐप में मैनेज किया जा सकता है।',
  openHealthSettings: 'Health ऐप सेटिंग्स खोलें',
  alerts: {
    connectedTitle: 'Apple Health कनेक्ट हो गया',
    importedDays: {
      one: '{{count}} दिन का वज़न इम्पोर्ट हुआ। ',
      other: '{{count}} दिनों का वज़न इम्पोर्ट हुआ। ',
    },
    manageAccess: 'FitFour क्या पढ़ और लिख सकता है, यह आप कभी भी Health ऐप → प्रोफ़ाइल → ऐप्स → FitFour में बदल सकते हैं।',
    couldNotConnect: 'कनेक्ट नहीं हो सका',
    importFinished: 'इम्पोर्ट पूरा हुआ',
    importedNewDays: {
      one: '{{count}} नए दिन का वज़न इम्पोर्ट हुआ।',
      other: '{{count}} नए दिनों का वज़न इम्पोर्ट हुआ।',
    },
    noNewWeighIns: 'कोई नया वज़न नहीं मिला। जिन दिनों का वज़न आपने FitFour में पहले से दर्ज किया है, वे वैसे ही रहेंगे।',
    importFailed: 'इम्पोर्ट नहीं हो सका',
  },
};
