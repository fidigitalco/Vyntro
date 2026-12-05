import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'माप',
  subtitle: 'टेप से खुद लिए गए माप',
  logToday: 'आज दर्ज करें',
  fillHint: 'जो भी मापा हो, भर दें। तुलना के लिए हर बार एक ही जगह और दिन के एक ही समय मापें।',
  save: 'माप सेव करें',
  history: 'हिस्ट्री',
  historyCount: { one: '{{count}} माप का दिन', other: '{{count}} माप के दिन' },
  empty: 'अभी कोई माप नहीं।',
  deleteDay: '{{date}} डिलीट करें',
  deleteConfirm: '{{date}} के माप डिलीट करें?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'तुलना और ट्रेंड',
  gateTitle: 'माप की तुलना',
  gateDescription: 'किन्हीं भी दो तारीख़ों को साथ-साथ देखें और हर हिस्से का ट्रेंड देखें।',
  needTwo: 'तुलना के लिए कम से कम दो दिन दर्ज करें।',
  from: 'से',
  to: 'तक',
  trend: '{{site}} ट्रेंड',
  freeCount: {
    one: 'फ़्री वर्ज़न में {{limit}} में से {{count}} माप के दिन',
    other: 'फ़्री वर्ज़न में {{limit}} में से {{count}} माप के दिन',
  },
  limitTitle: 'माप की सीमा पूरी',
  limitBody:
    'फ़्री वर्ज़न में {{limit}} माप के दिन शामिल हैं। आपके सेव किए माप बने रहेंगे। अनलिमिटेड माप के लिए Pro लें, या कोई पुराना दिन डिलीट करें।',
};
