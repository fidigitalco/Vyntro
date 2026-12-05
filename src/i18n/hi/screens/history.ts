import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'वर्कआउट हिस्ट्री',
  sessions: { one: '{{count}}{{more}} सेशन', other: '{{count}}{{more}} सेशन' },
  minutes: '{{count}} मिनट',
  emptyTitle: 'अभी कोई वर्कआउट नहीं',
  emptyBody: 'पूरे हुए वर्कआउट यहाँ दिखेंगे।',
  olderTitle: {
    one: '{{count}} पुराना वर्कआउट',
    other: '{{count}} पुराने वर्कआउट',
  },
  olderBody: 'फ़्री वर्ज़न पिछले {{days}} दिन दिखाता है। पुराने वर्कआउट अब भी सेव हैं और Pro के साथ फिर से दिखेंगे।',
};
