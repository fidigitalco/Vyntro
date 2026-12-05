import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'फ़ुल बॉडी · 2 दिन', description: 'हफ़्ते में दो फ़ुल-बॉडी सेशन। आसान और टिकाऊ शुरुआत।' },
    fb3: { name: 'फ़ुल बॉडी · 3 दिन', description: 'तीन फ़ुल-बॉडी सेशन, हर एक के बीच आराम का दिन। शुरुआती लोगों के लिए बढ़िया।' },
    ul4: { name: 'अपर / लोअर · 4 दिन', description: 'दो अपर और दो लोअर दिनों में हर मसल की हफ़्ते में दो बार ट्रेनिंग।' },
    bw3: { name: 'बॉडीवेट · 3 दिन', description: 'बहुत कम या बिना उपकरण के फ़ुल-बॉडी सेशन। पहले रेप्स बढ़ाएँ, फिर कठिन वेरिएशन।' },
    db3: { name: 'डम्बल फ़ुल बॉडी · 3 दिन', description: 'सिर्फ़ डम्बल और बेंच के साथ तीन फ़ुल-बॉडी सेशन।' },
    ppl3: { name: 'Push / Pull / Legs · 3 दिन', description: 'हर सेशन एक मूवमेंट पैटर्न पर केंद्रित। हर मसल की हफ़्ते में एक बार ट्रेनिंग।' },
    pplul5: { name: 'PPL + अपर/लोअर · 5 दिन', description: 'Push, Pull और Legs, फिर एक अपर और एक लोअर दिन। अनुभवी लिफ़्टर्स के लिए।' },
  },
  days: {
    fullBodyA: 'फ़ुल बॉडी A',
    fullBodyB: 'फ़ुल बॉडी B',
    fullBodyC: 'फ़ुल बॉडी C',
    upperA: 'अपर A',
    upperB: 'अपर B',
    lowerA: 'लोअर A',
    lowerB: 'लोअर B',
    bodyweightA: 'बॉडीवेट A',
    bodyweightB: 'बॉडीवेट B',
    bodyweightC: 'बॉडीवेट C',
    dumbbellA: 'डम्बल A',
    dumbbellB: 'डम्बल B',
    dumbbellC: 'डम्बल C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'अपर',
    lower: 'लोअर',
  },
};
