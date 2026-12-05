import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'प्रगति',
  consistency: {
    title: 'नियमितता',
    subtitle: 'हर हफ़्ते पूरे हुए वर्कआउट · टारगेट {{target}}',
    emptyTitle: 'अभी कोई वर्कआउट नहीं',
    emptyBody: 'पहला वर्कआउट पूरा करने के बाद आपकी साप्ताहिक नियमितता यहाँ दिखेगी।',
    workoutsChart: 'पिछले 8 हफ़्तों में हर हफ़्ते के वर्कआउट',
    setsLabel: 'हर हफ़्ते वर्किंग सेट',
    setsChart: 'पिछले 8 हफ़्तों में हर हफ़्ते के वर्किंग सेट',
  },
  balance: {
    title: 'ट्रेनिंग बैलेंस',
    subtitle: 'इस हफ़्ते हर मसल ग्रुप के डायरेक्ट सेट',
    empty: 'इस हफ़्ते अभी कोई सेट दर्ज नहीं।',
    item: '{{muscle}} {{sets}}',
    open: 'ट्रेनिंग बैलेंस खोलें',
  },
  strength: {
    title: 'ताकत',
    subtitle: 'आपकी दर्ज की गई एक्सरसाइज़',
    empty: 'वर्कआउट दर्ज करने पर ताकत की हिस्ट्री दिखेगी।',
    row: { one: '{{count}} सेशन · पिछला {{date}}', other: '{{count}} सेशन · पिछला {{date}}' },
  },
  bodyWeight: {
    title: 'शरीर का वज़न',
    subtitle: 'आपकी दर्ज एंट्री — कोई अनुमान नहीं।',
    emptyTitle: 'अभी कोई वज़न दर्ज नहीं',
    emptyBody: 'भरोसेमंद ट्रेंड देखने के लिए हफ़्ते में कुछ बार अपना वज़न दर्ज करें।',
    log: 'शरीर का वज़न दर्ज करें',
    latest: 'नया · {{date}}',
    change: 'बदलाव · {{range}}',
    chartRange: 'चार्ट रेंज',
    proRanges: '90 दिन और पूरे समय की रेंज',
    chart: 'शरीर के वज़न का ट्रेंड',
    showAll: { one: 'सभी {{count}} एंट्री दिखाएँ', other: 'सभी {{count}} एंट्री दिखाएँ' },
  },
  body: {
    title: 'शरीर',
    measurements: 'माप',
    measurementsSubtitle: 'कमर, छाती, हिप्स, बाजू, जांघें, पिंडलियाँ',
    photos: 'प्रोग्रेस फ़ोटो',
    photosSubtitle: 'प्राइवेट, सिर्फ़ इसी डिवाइस पर',
  },
};
