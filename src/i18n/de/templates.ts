import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Ganzkörper · 2 Tage', description: 'Zwei Ganzkörper-Einheiten pro Woche. Ein einfacher, nachhaltiger Einstieg.' },
    fb3: { name: 'Ganzkörper · 3 Tage', description: 'Drei Ganzkörper-Einheiten mit je einem Ruhetag dazwischen. Ideal für Anfänger.' },
    ul4: { name: 'Oberkörper / Unterkörper · 4 Tage', description: 'Jeder Muskel zweimal pro Woche – an zwei Oberkörper- und zwei Unterkörpertagen.' },
    bw3: { name: 'Eigengewicht · 3 Tage', description: 'Ganzkörper-Einheiten mit wenig oder keiner Ausrüstung. Erst Wiederholungen steigern, dann schwerere Varianten.' },
    db3: { name: 'Kurzhantel Ganzkörper · 3 Tage', description: 'Drei Ganzkörper-Einheiten nur mit Kurzhanteln und einer Bank.' },
    ppl3: { name: 'Push / Pull / Legs · 3 Tage', description: 'Jede Einheit konzentriert sich auf ein Bewegungsmuster. Jeder Muskel einmal pro Woche.' },
    pplul5: { name: 'PPL + Ober/Unter · 5 Tage', description: 'Push, Pull und Legs, gefolgt von einem Oberkörper- und einem Unterkörpertag. Für Erfahrene.' },
  },
  days: {
    fullBodyA: 'Ganzkörper A',
    fullBodyB: 'Ganzkörper B',
    fullBodyC: 'Ganzkörper C',
    upperA: 'Oberkörper A',
    upperB: 'Oberkörper B',
    lowerA: 'Unterkörper A',
    lowerB: 'Unterkörper B',
    bodyweightA: 'Eigengewicht A',
    bodyweightB: 'Eigengewicht B',
    bodyweightC: 'Eigengewicht C',
    dumbbellA: 'Kurzhantel A',
    dumbbellB: 'Kurzhantel B',
    dumbbellC: 'Kurzhantel C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'Oberkörper',
    lower: 'Unterkörper',
  },
};
