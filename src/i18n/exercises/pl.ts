import type { ExerciseTextMap } from './types';
import { exercisesMoreA_pl } from './more/pl-a';
import { exercisesMoreB_pl } from './more/pl-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Klatka ----------
  bench_press: {
    name: 'Wyciskanie sztangi leżąc',
    instructions: 'Połóż się na ławce tak, by oczy były pod sztangą. Chwyć sztangę nieco szerzej niż barki, ściągnij łopatki. Opuść sztangę z kontrolą na środek klatki, potem wyciśnij w górę i lekko w tył.',
    safetyNotes: 'Przy treningu blisko upadku mięśniowego korzystaj z asekuracji lub ograniczników. Trzymaj stopy mocno na ziemi i nie odbijaj sztangi od klatki.',
  },
  incline_db_press: {
    name: 'Wyciskanie hantli na skosie',
    instructions: 'Ustaw ławkę na około 30°. Wyciśnij hantle nad górną część klatki, potem opuść je do boków klatki z łokciami lekko przy ciele.',
    safetyNotes: 'Przyłóż hantle do klatki, zanim się położysz i zanim usiądziesz.',
  },
  db_bench_press: {
    name: 'Wyciskanie hantli leżąc',
    instructions: 'Połóż się płasko, hantle nad klatką. Opuszczaj z kontrolą, aż poczujesz rozciągnięcie w klatce, potem wyciśnij w górę.',
    safetyNotes: 'Kontroluj dolną pozycję; nie pozwól łokciom opaść daleko poniżej ławki.',
  },
  incline_bench_press: {
    name: 'Wyciskanie sztangi na skosie',
    instructions: 'Na ławce skośnej opuść sztangę na górną część klatki i wyciśnij ją z powrotem nad barki.',
    safetyNotes: 'Blisko upadku mięśniowego korzystaj z ograniczników lub asekuracji.',
  },
  machine_chest_press: {
    name: 'Wyciskanie na maszynie',
    instructions: 'Ustaw siedzisko tak, by uchwyty były na wysokości środka klatki. Wypchnij do przodu, aż ręce będą prawie proste, potem wróć powoli.',
    safetyNotes: 'Przez cały ruch trzymaj plecy przy oparciu.',
  },
  cable_fly: {
    name: 'Rozpiętki na wyciągu',
    instructions: 'Z lekko ugiętymi łokciami złącz uchwyty szerokim łukiem przed klatką, potem rozłóż ręce z kontrolą.',
    safetyNotes: 'Utrzymuj stały kąt w łokciach; nie zamieniaj ruchu w wyciskanie.',
  },
  push_up: {
    name: 'Pompki',
    instructions: 'Dłonie nieco szerzej niż barki, ciało w linii prostej. Opuść klatkę w stronę podłogi i wypchnij się w górę.',
    safetyNotes: 'Oprzyj dłonie wyżej, by było łatwiej. Nie pozwól biodrom opadać.',
  },
  dip: {
    name: 'Pompki na poręczach',
    instructions: 'Oprzyj się na poręczach, pochyl lekko do przodu i opuść się, aż barki będą tuż poniżej łokci, potem wypchnij się w górę.',
    safetyNotes: 'Schodź tylko tak nisko, jak jest wygodnie dla barków.',
  },
  assisted_dip: {
    name: 'Pompki na poręczach z asystą (maszyna)',
    instructions: 'Uklęknij na podkładce asystującej i wykonaj pompkę na poręczach. Większa asysta ułatwia ruch.',
    safetyNotes: 'Ostrożnie wchodź na podkładkę i z niej schodź.',
  },

  // ---------- Plecy ----------
  deadlift: {
    name: 'Martwy ciąg',
    instructions: 'Sztanga nad środkiem stopy. Zegnij się w biodrach, chwyć ją, napnij brzuch i odepchnij podłogę, trzymając sztangę blisko. Wyprostuj się, potem opuść z kontrolą.',
    safetyNotes: 'Utrzymuj neutralny kręgosłup i sztangę blisko ciała. Najpierw naucz się ruchu z małym ciężarem.',
  },
  barbell_row: {
    name: 'Wiosłowanie sztangą',
    instructions: 'Pochyl się z prostymi plecami. Przyciągnij sztangę do dolnych żeber, ściągając łopatki, potem opuść z kontrolą.',
    safetyNotes: 'Utrzymuj stały kąt tułowia; nie szarp ciężaru.',
  },
  db_row: {
    name: 'Wiosłowanie hantlem jednorącz',
    instructions: 'Oprzyj się o ławkę. Przyciągnij hantel do biodra, potem opuść, aż ręka będzie prosta.',
    safetyNotes: 'Trzymaj plecy proste i nie skręcaj tułowia.',
  },
  lat_pulldown: {
    name: 'Ściąganie drążka wyciągu górnego',
    instructions: 'Chwyć drążek nieco szerzej niż barki. Ściągnij go do górnej części klatki, prowadząc łokcie w dół, potem wróć powoli.',
    safetyNotes: 'Nie odchylaj się mocno do tyłu i nie ściągaj drążka za głowę.',
  },
  pull_up: {
    name: 'Podciąganie na drążku',
    instructions: 'Zawiśnij nachwytem. Podciągnij się, aż broda będzie nad drążkiem, potem opuść się z kontrolą do pełnego zwisu.',
    safetyNotes: 'Użyj wersji z asystą lub gum, jeśli nie robisz jeszcze pełnych powtórzeń.',
  },
  assisted_pull_up: {
    name: 'Podciąganie z asystą (maszyna)',
    instructions: 'Uklęknij lub stań na platformie asystującej i wykonaj podciągnięcie. Większa asysta ułatwia ruch.',
    safetyNotes: 'Ostrożnie wchodź na platformę i z niej schodź.',
  },
  seated_cable_row: {
    name: 'Wiosłowanie siedząc na wyciągu',
    instructions: 'Usiądź prosto, przyciągnij uchwyt do brzucha, ściągając łopatki, potem pozwól rękom w pełni się wyprostować.',
    safetyNotes: 'Trzymaj tułów w miarę nieruchomo; nie bujaj się.',
  },
  chest_supported_row: {
    name: 'Wiosłowanie z podparciem klatki',
    instructions: 'Klatka przy oparciu, przyciągnij uchwyty, aż łokcie miną tułów, potem wróć powoli.',
    safetyNotes: 'Nie odrywaj klatki od oparcia.',
  },
  inverted_row: {
    name: 'Wiosłowanie australijskie',
    instructions: 'Zawiśnij pod drążkiem lub na kółkach z prostym ciałem. Przyciągnij klatkę do drążka, potem opuść się z kontrolą.',
    safetyNotes: 'Ugnij kolana, by było łatwiej.',
  },

  // ---------- Barki ----------
  overhead_press: {
    name: 'Wyciskanie żołnierskie',
    instructions: 'Stojąc, sztanga z przodu barków. Napnij brzuch i wyciśnij nad głowę, lekko cofając głowę, by przepuścić sztangę, potem opuść.',
    safetyNotes: 'Unikaj nadmiernego wygięcia lędźwi; napnij pośladki.',
  },
  db_shoulder_press: {
    name: 'Wyciskanie hantli nad głowę',
    instructions: 'Siedząc lub stojąc, wyciśnij hantle z wysokości barków nad głowę, potem opuść z kontrolą.',
    safetyNotes: 'Użyj ławki z oparciem, jeśli masz tendencję do wyginania pleców.',
  },
  lateral_raise: {
    name: 'Wznosy hantli bokiem',
    instructions: 'Z lekko ugiętymi łokciami unieś hantle w bok do wysokości barków, potem opuść powoli.',
    safetyNotes: 'Używaj lekkich ciężarów; nie bujaj się.',
  },
  cable_lateral_raise: {
    name: 'Wznosy bokiem na wyciągu',
    instructions: 'Stań bokiem do dolnego wyciągu, unieś uchwyt w bok do wysokości barku, potem opuść powoli.',
    safetyNotes: 'Wykonuj ruch płynnie i z kontrolą.',
  },
  face_pull: {
    name: 'Face pull',
    instructions: 'Z liną na wysokości twarzy przyciągnij ją do twarzy, rozciągając linę i obracając dłonie do tyłu.',
    safetyNotes: 'Używaj umiarkowanych ciężarów i trzymaj barki nisko.',
  },
  rear_delt_fly: {
    name: 'Odwrotne rozpiętki na maszynie',
    instructions: 'Przodem do oparcia przeprowadź uchwyty szerokim łukiem do tyłu, prowadząc łokciami, potem wróć powoli.',
    safetyNotes: 'Trzymaj klatkę przy oparciu.',
  },

  // ---------- Ramiona ----------
  barbell_curl: {
    name: 'Uginanie ramion ze sztangą',
    instructions: 'Łokcie przy bokach, unieś sztangę w stronę barków, potem opuść do końca.',
    safetyNotes: 'Nie bujaj tułowiem, by podnieść ciężar.',
  },
  db_curl: {
    name: 'Uginanie ramion z hantlami',
    instructions: 'Uginaj ramiona z hantlami, obracając dłonie w górę, potem opuść z kontrolą do pełnego wyprostu.',
    safetyNotes: 'Trzymaj łokcie blisko ciała.',
  },
  hammer_curl: {
    name: 'Uginanie młotkowe',
    instructions: 'Dłonie zwrócone do siebie, unieś hantle i opuść powoli.',
    safetyNotes: 'Nie bujaj się.',
  },
  cable_curl: {
    name: 'Uginanie ramion na wyciągu',
    instructions: 'Przodem do dolnego wyciągu unieś drążek lub uchwyt, potem opuść powoli.',
    safetyNotes: 'Trzymaj łokcie nieruchomo.',
  },
  triceps_pushdown: {
    name: 'Prostowanie ramion na wyciągu',
    instructions: 'Łokcie przy bokach, wypchnij drążek lub linę w dół, aż ręce będą proste, potem wróć powoli.',
    safetyNotes: 'Trzymaj łokcie przy ciele; nie pochylaj się nad ciężarem.',
  },
  overhead_triceps_ext: {
    name: 'Prostowanie ramion nad głową na wyciągu',
    instructions: 'Tyłem do wyciągu wyprostuj ręce nad głową z pozycji ugiętych łokci, potem wróć powoli.',
    safetyNotes: 'Stań w lekkim wykroku dla równowagi.',
  },
  skull_crusher: {
    name: 'Francuskie wyciskanie łamanym gryfem',
    instructions: 'Leżąc na ławce, opuść gryf w stronę czoła lub za głowę, uginając łokcie, potem wyprostuj.',
    safetyNotes: 'Używaj umiarkowanych ciężarów i kontroluj opuszczanie.',
  },
  close_grip_bench: {
    name: 'Wyciskanie wąskim chwytem',
    instructions: 'Wyciskanie leżąc z dłońmi na szerokość barków, z łokciami bliżej ciała.',
    safetyNotes: 'Blisko upadku mięśniowego korzystaj z asekuracji lub ograniczników.',
  },

  // ---------- Czworogłowe ----------
  back_squat: {
    name: 'Przysiad ze sztangą',
    instructions: 'Sztanga na górnej części pleców, stopy mniej więcej na szerokość barków. Napnij brzuch, zejdź między biodra do wygodnej głębokości, potem wstań.',
    safetyNotes: 'Przysiadaj w klatce z ogranicznikami ustawionymi tuż poniżej najniższej pozycji.',
  },
  front_squat: {
    name: 'Przysiad przedni',
    instructions: 'Sztanga na przedniej części barków, łokcie wysoko. Zejdź w przysiad z wyprostowanym tułowiem, potem wstań.',
    safetyNotes: 'Używaj ograniczników. Zrzuć sztangę do przodu, jeśli stracisz pozycję.',
  },
  goblet_squat: {
    name: 'Przysiad goblet',
    instructions: 'Trzymaj hantel przy klatce. Zejdź w przysiad między kolana z wyprostowanym tułowiem, potem wstań.',
    safetyNotes: 'Nie odrywaj pięt od podłogi.',
  },
  leg_press: {
    name: 'Wypychanie nogami na suwnicy',
    instructions: 'Stopy na platformie na szerokość barków. Opuszczaj, aż kolana będą mocno ugięte, a lędźwie nie oderwą się od oparcia, potem wypchnij.',
    safetyNotes: 'Nie blokuj mocno kolan na górze; trzymaj lędźwie przy oparciu.',
  },
  hack_squat: {
    name: 'Hack przysiad (maszyna)',
    instructions: 'Plecy przy oparciu, zejdź w przysiad do wygodnej głębokości, potem wypchnij się w górę.',
    safetyNotes: 'Załóż blokady bezpieczeństwa, zanim zejdziesz z maszyny.',
  },
  leg_extension: {
    name: 'Prostowanie nóg na maszynie',
    instructions: 'Prostuj kolana, aż nogi będą proste, zatrzymaj się na chwilę, potem opuść powoli.',
    safetyNotes: 'Ustaw kolano w osi obrotu maszyny.',
  },
  bulgarian_split_squat: {
    name: 'Przysiad bułgarski',
    instructions: 'Tylna stopa na ławce, opuść tylne kolano w stronę podłogi, potem wypchnij się przednią nogą.',
    safetyNotes: 'Zacznij bez obciążenia, by złapać równowagę.',
  },
  walking_lunge: {
    name: 'Wykroki w marszu',
    instructions: 'Zrób krok do przodu i opuść tylne kolano w stronę podłogi, potem przejdź do kolejnego powtórzenia.',
    safetyNotes: 'Upewnij się, że masz wolną drogę.',
  },
  bodyweight_squat: {
    name: 'Przysiad bez obciążenia',
    instructions: 'Stopy na szerokość barków, zejdź między biodra i wstań.',
    safetyNotes: 'Przytrzymaj się czegoś, jeśli masz problem z równowagą.',
  },

  // ---------- Dwugłowe uda ----------
  romanian_deadlift: {
    name: 'Rumuński martwy ciąg',
    instructions: 'Lekko ugięte kolana, cofnij biodra i prowadź sztangę wzdłuż nóg, aż poczujesz rozciąganie tylnej części ud, potem się wyprostuj.',
    safetyNotes: 'Utrzymuj neutralny kręgosłup; schodź tylko tak nisko, jak możesz bez zaokrąglania pleców.',
  },
  db_romanian_deadlift: {
    name: 'Rumuński martwy ciąg z hantlami',
    instructions: 'Zegnij się w biodrach z hantlami blisko nóg, aż poczujesz rozciąganie, potem wróć do stania.',
    safetyNotes: 'Trzymaj plecy w neutralnej pozycji.',
  },
  lying_leg_curl: {
    name: 'Uginanie nóg leżąc',
    instructions: 'Przyciągnij wałek do pośladków, potem opuść powoli do pełnego wyprostu.',
    safetyNotes: 'Trzymaj biodra przy oparciu.',
  },
  seated_leg_curl: {
    name: 'Uginanie nóg siedząc',
    instructions: 'Przyciągnij wałek w dół i do tyłu, potem wróć powoli.',
    safetyNotes: 'Ustaw wałek na udach tak, by stabilnie siedzieć.',
  },

  // ---------- Pośladki ----------
  hip_thrust: {
    name: 'Hip thrust ze sztangą',
    instructions: 'Górna część pleców na ławce, sztanga na biodrach. Wypchnij biodra w górę, aż ciało będzie proste od barków do kolan, potem opuść.',
    safetyNotes: 'Użyj nakładki na sztangę. Nie przeprostowuj się na górze.',
  },
  glute_bridge: {
    name: 'Mostek biodrowy',
    instructions: 'Leżąc na plecach z ugiętymi kolanami, wypchnij biodra w górę i napnij pośladki, potem opuść.',
    safetyNotes: 'Ruch ma wychodzić z bioder, a nie z lędźwi.',
  },
  cable_kickback: {
    name: 'Wykopy na wyciągu',
    instructions: 'Z mankietem na kostce wykop nogę do tyłu i lekko w górę, trzymając tułów nieruchomo.',
    safetyNotes: 'Trzymaj się maszyny dla równowagi.',
  },
  hip_abduction: {
    name: 'Odwodzenie nóg (maszyna)',
    instructions: 'Wypchnij poduszki kolanami na zewnątrz, zatrzymaj się, potem wróć powoli.',
    safetyNotes: 'Utrzymuj kontrolowane tempo.',
  },

  // ---------- Łydki ----------
  standing_calf_raise: {
    name: 'Wspięcia na palce stojąc',
    instructions: 'Przodostopie na stopniu, opuść pięty do rozciągnięcia, potem wspinaj się jak najwyżej.',
    safetyNotes: 'Zatrzymaj się na dole zamiast odbijać.',
  },
  seated_calf_raise: {
    name: 'Wspięcia na palce siedząc',
    instructions: 'Kolana pod wałkiem, opuść pięty, potem unieś je jak najwyżej.',
    safetyNotes: 'Kontroluj rozciągnięcie na dole.',
  },

  // ---------- Core ----------
  plank: {
    name: 'Deska',
    instructions: 'Przedramiona na podłodze, ciało proste od głowy do pięt. Wytrzymaj, oddychając spokojnie. Zapisuj sekundy jako powtórzenia.',
    safetyNotes: 'Przerwij, gdy nie możesz utrzymać bioder w linii.',
  },
  hanging_knee_raise: {
    name: 'Unoszenie kolan w zwisie',
    instructions: 'Zawiśnij na drążku i unieś kolana do klatki, podwijając miednicę, potem opuść powoli.',
    safetyNotes: 'Nie bujaj się.',
  },
  cable_crunch: {
    name: 'Spięcia brzucha na wyciągu',
    instructions: 'Klęcząc, trzymaj linę przy głowie i przyciągaj żebra do bioder, potem wróć.',
    safetyNotes: 'Zginaj kręgosłup, a nie biodra.',
  },
  ab_wheel: {
    name: 'Rolowanie kółkiem',
    instructions: 'Z kolan tocz kółko do przodu z napiętym brzuchem, potem przyciągnij je z powrotem.',
    safetyNotes: 'Wyjeżdżaj tylko tak daleko, jak możesz bez opadania lędźwi.',
  },
  kb_swing: {
    name: 'Swing kettlebell',
    instructions: 'Zegnij się w biodrach i przerzuć kettlebell do tyłu, potem dynamicznie wypchnij biodra do przodu, by unieść go do wysokości klatki.',
    safetyNotes: 'To zgięcie w biodrach, a nie przysiad czy unoszenie rękami.',
  },

  // ---------- Cardio ----------
  running: {
    name: 'Bieganie',
    instructions: 'Na zewnątrz lub na bieżni. Biegnij wyprostowany z rozluźnionymi barkami, ląduj miękko pod biodrami i trzymaj tempo, które utrzymasz. Zapisuj minuty i, jeśli znasz, dystans.',
    safetyNotes: 'Zwiększaj czas i dystans stopniowo. Rozgrzej się kilkoma minutami lekkiego truchtu lub marszu.',
  },
  incline_walk: {
    name: 'Marsz pod górę na bieżni',
    instructions: 'Ustaw nachylenie i szybkie tempo marszu. Stój prosto i swobodnie pracuj rękami, nie trzymając się poręczy.',
    safetyNotes: 'Zmniejsz nachylenie lub prędkość, jeśli musisz się trzymać. Przypnij klucz bezpieczeństwa do ubrania.',
  },
  cycling: {
    name: 'Rower stacjonarny',
    instructions: 'Ustaw siodełko tak, by kolano było lekko ugięte w najniższym punkcie ruchu pedału. Pedałuj płynnie w równym rytmie i dopasuj opór do wysiłku.',
    safetyNotes: 'Zbyt nisko ustawione siodełko obciąża kolana. Trzymaj górną część ciała rozluźnioną.',
  },
  rowing_machine: {
    name: 'Ergometr wioślarski',
    instructions: 'Najpierw odepchnij się nogami, potem lekko odchyl się do tyłu i przyciągnij uchwyt do dolnych żeber. Wracaj w odwrotnej kolejności: ręce, tułów, potem nogi.',
    safetyNotes: 'Trzymaj plecy proste i nie zaokrąglaj ich na początku ruchu. Większość siły pochodzi z nóg.',
  },
  elliptical: {
    name: 'Orbitrek',
    instructions: 'Stań prosto, pchaj i ciągnij uchwyty, poruszając pedałami płynnym krokiem. Zwiększ opór lub nachylenie, by pracować mocniej.',
    safetyNotes: 'Trzymaj całą stopę na pedałach, a kolana lekko ugięte.',
  },
  stair_climber: {
    name: 'Schodołaz',
    instructions: 'Wchodź w równym tempie, stawiając całą stopę na każdym stopniu. Trzymaj się prosto i używaj poręczy tylko do utrzymania równowagi.',
    safetyNotes: 'Zacznij powoli; opieranie się na poręczach zabiera pracę nogom.',
  },
  jump_rope: {
    name: 'Skakanka',
    instructions: 'Kręć skakanką nadgarstkami, łokcie blisko ciała. Wykonuj małe, szybkie podskoki na przodostopiu.',
    safetyNotes: 'Skacz na amortyzującej nawierzchni i stopniowo wydłużaj czas, by oszczędzać łydki i piszczele.',
  },
  swimming: {
    name: 'Pływanie',
    instructions: 'Dowolnym stylem w równym tempie. Oddychaj rytmicznie, utrzymuj ciało wydłużone i blisko powierzchni.',
    safetyNotes: 'Pływaj tam, gdzie jest bezpiecznie i jest nadzór, i odpoczywaj przy brzegu basenu, kiedy tylko potrzebujesz.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesPl: ExerciseTextMap = { ...core, ...exercisesMoreA_pl, ...exercisesMoreB_pl };
