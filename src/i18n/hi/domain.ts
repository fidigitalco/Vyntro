import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory:
    'पिछला कोई सेशन दर्ज नहीं है। ऐसा वज़न चुनें जिसे आप अच्छे कंट्रोल के साथ {{repMin}}–{{repMax}} रेप्स तक उठा सकें।',
  topRangeHighEffort:
    'आप अपनी रेप रेंज की ऊपरी सीमा तक पहुँच गए, लेकिन आपने लगभग पूरी ताकत लगने की बात दर्ज की। यही वज़न तब तक दोहराएँ जब तक यह आसान न लगे।',
  topRange: 'पिछली बार आप सभी सेट्स में अपनी टारगेट रेप रेंज की ऊपरी सीमा तक पहुँचे।',
  topRangeAssisted:
    'पिछली बार आप सभी सेट्स में अपनी टारगेट रेप रेंज की ऊपरी सीमा तक पहुँचे। थोड़ी कम सहायता के साथ कोशिश करें।',
  twoSessionsBelow:
    'इस वज़न पर लगातार दो सेशन में ज़्यादातर सेट्स टारगेट रेंज से नीचे रहे। वज़न थोड़ा घटाने से आप फिर से रेंज में आ सकते हैं।',
  belowRange: 'ज़्यादातर सेट्स आपकी टारगेट रेप रेंज से नीचे रहे। यही वज़न दोहराएँ और रेंज में रहने की कोशिश करें।',
  fewerReps: 'इस वज़न पर आपने पिछले सेशन से कम कुल रेप्स किए। वज़न बढ़ाने के बजाय इसे दोहराएँ।',
  fewerSets: 'इस वज़न पर आपने {{target}} में से {{done}} प्लान किए गए सेट पूरे किए। इसे दोहराएँ और सभी सेट पूरे करने की कोशिश करें।',
  addReps: 'वज़न बढ़ाने से पहले यही वज़न रखें और अपने सेट्स में एक रेप जोड़ने की कोशिश करें।',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{exercises}} में {{sets}}',
  inMinutes: '{{minutes}} मिनट में',
  volumeSame: 'वॉल्यूम पिछली बार जितना ही है।',
  volumeUp: 'पिछली बार से वॉल्यूम {{pct}}% ज़्यादा।',
  volumeDown: 'पिछली बार से वॉल्यूम {{pct}}% कम।',
  prs: { one: '{{count}} पर्सनल रिकॉर्ड।', other: '{{count}} पर्सनल रिकॉर्ड।' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'रिमाइंडर',
  channelRest: 'रेस्ट टाइमर',
  trainingDayTitle: 'ट्रेनिंग का दिन',
  trainingDayBody: 'आज के लिए {{name}} प्लान है।',
  weighInTitle: 'वज़न दर्ज करें',
  weighInBody: 'ट्रेंड देखना चाहते हैं तो अपना वज़न दर्ज करें।',
  foodLogTitle: 'फ़ूड लॉग',
  foodLogBody: 'अगर आप ट्रैक कर रहे हैं, तो आज का खाना दर्ज करना न भूलें।',
  restTitle: 'आराम पूरा',
  restBody: 'अगले सेट के लिए तैयार।',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'वर्कआउट',
  planName: 'मेरा प्लान',
  dayName: 'दिन {{n}}',
  copySuffix: '{{name}} (कॉपी)',
};
