import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Seluruh Tubuh · 2 hari', description: 'Dua sesi seluruh tubuh per minggu. Awal yang sederhana dan mudah dijalani.' },
    fb3: { name: 'Seluruh Tubuh · 3 hari', description: 'Tiga sesi seluruh tubuh dengan hari istirahat di antaranya. Cocok untuk pemula.' },
    ul4: { name: 'Atas / Bawah · 4 hari', description: 'Tiap otot dilatih dua kali seminggu dalam dua hari tubuh atas dan dua hari tubuh bawah.' },
    bw3: { name: 'Berat Badan · 3 hari', description: 'Sesi seluruh tubuh dengan sedikit atau tanpa alat. Tambah repetisi, lalu variasi yang lebih sulit.' },
    db3: { name: 'Dumbel Seluruh Tubuh · 3 hari', description: 'Tiga sesi seluruh tubuh hanya dengan dumbel dan bangku.' },
    ppl3: { name: 'Push / Pull / Legs · 3 hari', description: 'Tiap sesi fokus pada satu pola gerakan. Tiap otot dilatih sekali seminggu.' },
    pplul5: { name: 'PPL + Atas/Bawah · 5 hari', description: 'Push, pull, dan legs, lalu satu hari tubuh atas dan bawah. Untuk yang sudah berpengalaman.' },
  },
  days: {
    fullBodyA: 'Seluruh Tubuh A',
    fullBodyB: 'Seluruh Tubuh B',
    fullBodyC: 'Seluruh Tubuh C',
    upperA: 'Atas A',
    upperB: 'Atas B',
    lowerA: 'Bawah A',
    lowerB: 'Bawah B',
    bodyweightA: 'Berat Badan A',
    bodyweightB: 'Berat Badan B',
    bodyweightC: 'Berat Badan C',
    dumbbellA: 'Dumbel A',
    dumbbellB: 'Dumbel B',
    dumbbellC: 'Dumbel C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'Atas',
    lower: 'Bawah',
  },
};
