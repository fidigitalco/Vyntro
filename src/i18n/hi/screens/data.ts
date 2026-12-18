import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'डेटा और बैकअप',
  intro:
    'आपका डेटा सिर्फ़ इसी डिवाइस पर रहता है। नियमित रूप से बैकअप एक्सपोर्ट करें और उसे किसी सुरक्षित जगह रखें (Files, iCloud Drive, Google Drive, ईमेल)।',
  backup: {
    section: 'बैकअप',
    export: 'बैकअप एक्सपोर्ट करें',
    restore: 'बैकअप से रिस्टोर करें',
    note: 'बैकअप में आपकी प्रोफ़ाइल, प्लान, वर्कआउट, माप और फ़ूड डायरी शामिल हैं। प्रोग्रेस फ़ोटो शामिल नहीं हैं और इसी डिवाइस पर रहती हैं।',
  },
  icloud: {
    section: 'iCloud बैकअप',
    frequency: 'ऑटोमैटिक बैकअप',
    off: 'बंद',
    daily: 'रोज़',
    weekly: 'हर हफ़्ते',
    monthly: 'हर महीने',
    lastBackup: 'पिछला बैकअप: {{date}}',
    never: 'अभी तक कोई iCloud बैकअप नहीं',
    backupNow: 'अभी iCloud में बैकअप लें',
    done: 'iCloud Drive में सेव हो गया।',
    unavailable: 'इसे इस्तेमाल करने के लिए iOS सेटिंग्स में iCloud में साइन इन करें और iCloud Drive चालू करें।',
    note: 'बैकअप Files → iCloud Drive → FitFour में सेव होते हैं, और सबसे नए {{count}} रखे जाते हैं। ये ऐप खोलने पर चलते हैं। रिस्टोर करने के लिए “बैकअप से रिस्टोर करें” दबाएँ और उस फ़ोल्डर से फ़ाइल चुनें।',
  },
  gdrive: {
    section: 'Google Drive बैकअप',
    intro: 'बैकअप अपनी Google Drive में सेव करें। FitFour वहाँ सिर्फ़ अपनी बनाई फ़ाइलें देख सकता है।',
    connect: 'Google Drive कनेक्ट करें',
    connected: 'Google Drive कनेक्ट है',
    connectedAs: 'कनेक्टेड: {{email}}',
    backupNow: 'अभी Google Drive में बैकअप लें',
    restore: 'Google Drive से रिस्टोर करें',
    done: 'Google Drive में सेव हो गया।',
    noBackup: 'आपकी Google Drive में अभी कोई FitFour बैकअप नहीं है।',
    disconnect: 'डिस्कनेक्ट करें',
    disconnectConfirm: {
      title: 'Google Drive डिस्कनेक्ट करें?',
      message: 'Google Drive में ऑटोमैटिक बैकअप बंद हो जाएँगे। Drive में पहले से मौजूद बैकअप वहीं रहेंगे।',
    },
    note: 'बैकअप आपकी Google Drive के “FitFour” फ़ोल्डर में सेव होते हैं, और सबसे नए {{count}} रखे जाते हैं। ये ऐप खोलने पर चलते हैं।',
  },
  csv: {
    section: 'स्प्रेडशीट एक्सपोर्ट',
    workouts: 'वर्कआउट',
    workoutsSubtitle: 'हर पूरा किया गया सेट',
    bodyWeight: 'शरीर का वज़न',
    foodDiary: 'फ़ूड डायरी',
  },
  danger: {
    section: 'खतरनाक ज़ोन',
    deleteAll: 'सारा डेटा डिलीट करें',
  },
  restoreConfirm: {
    title: 'यह बैकअप रिस्टोर करें?',
    message:
      '{{date}} से: {{workouts}} वर्कआउट, {{plans}} प्लान, {{weighIns}} वज़न एंट्री, {{foodEntries}} फ़ूड एंट्री।\n\nयह इस डिवाइस का सारा मौजूदा डेटा बदल देगा (प्रोग्रेस फ़ोटो बनी रहेंगी)।',
    confirm: 'मेरा डेटा बदलें',
  },
  restored: {
    title: 'रिस्टोर हो गया',
    message: 'आपका डेटा रिस्टोर हो गया है।',
  },
  wipeConfirm: {
    title: 'सारा डेटा डिलीट करें?',
    message:
      'इस डिवाइस से आपकी प्रोफ़ाइल, वर्कआउट, प्लान, माप, फ़ोटो और फ़ूड डायरी डिलीट हो जाएँगे। इसे वापस नहीं किया जा सकता। पहले बैकअप एक्सपोर्ट करने पर विचार करें।',
    confirm: 'सब कुछ डिलीट करें',
  },
};
