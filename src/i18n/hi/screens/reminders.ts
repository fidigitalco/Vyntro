import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: 'समय',
  title: 'रिमाइंडर',
  subtitle: 'सब वैकल्पिक। सिर्फ़ लोकल नोटिफ़िकेशन।',
  hour: 'घंटा',
  minute: 'मिनट',
  workouts: {
    section: 'वर्कआउट',
    title: 'ट्रेनिंग दिन का रिमाइंडर',
    description: 'जिन दिनों आपके मौजूदा प्लान में सेशन है।',
  },
  weighIn: {
    section: 'वज़न',
    title: 'वज़न दर्ज करने का रिमाइंडर',
    description: 'रोज़, या हफ़्ते में एक बार आपके चुने दिन।',
    daily: 'रोज़',
  },
  nutrition: {
    section: 'न्यूट्रिशन',
    title: 'फ़ूड लॉग रिमाइंडर',
    description: 'अगर आप ट्रैक कर रहे हैं, तो खाना दर्ज करने की रोज़ की याद।',
  },
  footer:
    'रिमाइंडर सिर्फ़ जानकारी के लिए हैं और आसानी से बंद किए जा सकते हैं। नोटिफ़िकेशन की अनुमति मिलने पर ऐप बैकग्राउंड में होने पर भी रेस्ट टाइमर आपको सूचित कर सकता है।',
  permission: {
    title: 'नोटिफ़िकेशन बंद हैं',
    message: 'रिमाइंडर इस्तेमाल करने के लिए सेटिंग्स में FitFour के नोटिफ़िकेशन चालू करें।',
  },
};
