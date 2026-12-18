import type { ExerciseTextMap } from '../types';

/** Polskie teksty dla rozszerzonej biblioteki, część A (zob. src/data/exercisesMore.ts). */
export const exercisesMoreA_pl: ExerciseTextMap = {
  // ---------- Klatka ----------
  decline_bench_press: {
    name: 'Wyciskanie sztangi na ławce skośnej głową w dół',
    instructions: 'Połóż się na ławce skośnej ujemnej i zablokuj nogi. Opuść sztangę z kontrolą na dolną część klatki, potem wyciśnij ją z powrotem nad klatkę.',
    safetyNotes: 'Korzystaj z asekuracji lub ograniczników. Po serii podnoś się powoli, żeby nie zakręciło ci się w głowie.',
  },
  decline_db_press: {
    name: 'Wyciskanie hantli na ławce skośnej głową w dół',
    instructions: 'Połóż się na ławce skośnej ujemnej z zablokowanymi nogami, w każdej ręce hantel. Opuść ciężary do boków dolnej części klatki, potem wyciśnij w górę.',
    safetyNotes: 'Przyłóż hantle do klatki, zanim usiądziesz. Trzymaj nadgarstki prosto.',
  },
  db_fly: {
    name: 'Rozpiętki z hantlami',
    instructions: 'Połóż się na płaskiej ławce, hantle nad klatką, łokcie lekko ugięte. Rozłóż ręce szeroko, aż poczujesz rozciągnięcie klatki, potem złącz je z powrotem.',
    safetyNotes: 'Używaj lekkich ciężarów i nie opuszczaj rąk poniżej ławki. Trzymaj łokcie lekko ugięte.',
  },
  incline_db_fly: {
    name: 'Rozpiętki z hantlami na skosie',
    instructions: 'Połóż się na ławce ustawionej pod niewielkim kątem, hantle nad klatką. Z lekko ugiętymi łokciami rozłóż ręce szerokim łukiem, potem złącz je w górze, napinając klatkę.',
    safetyNotes: 'Zatrzymaj się przy komfortowym rozciągnięciu. Zbyt głęboki ruch może przeciążyć przód barku.',
  },
  high_low_cable_fly: {
    name: 'Rozpiętki na wyciągu z góry w dół',
    instructions: 'Ustaw oba wyciągi wysoko i stań pośrodku z jedną nogą z przodu. Z miękkimi łokciami ściągnij uchwyty w dół i złącz je przed biodrami, potem wróć powoli.',
    safetyNotes: 'Trzymaj klatkę wysoko i nie pozwól linkom odciągnąć rąk zbyt daleko do tyłu.',
  },
  low_high_cable_fly: {
    name: 'Rozpiętki na wyciągu z dołu w górę',
    instructions: 'Ustaw oba wyciągi nisko i stań pośrodku. Z miękkimi łokciami unieś uchwyty i złącz je na wysokości klatki lub brody, potem opuść powoli.',
    safetyNotes: 'Używaj lekkiego ciężaru i nie wyginaj lędźwi przy unoszeniu.',
  },
  pec_deck: {
    name: 'Rozpiętki na maszynie (butterfly)',
    instructions: 'Usiądź z plecami płasko przy oparciu, uchwyty na wysokości klatki. Złącz uchwyty przed sobą, napnij klatkę, potem rozłóż je powoli.',
    safetyNotes: 'Ustaw siedzisko tak, by uchwyty startowały na wysokości klatki. Nie pozwól ciężarowi odciągnąć rąk za daleko do tyłu.',
  },
  incline_machine_press: {
    name: 'Wyciskanie na skosie (maszyna)',
    instructions: 'Usiądź plecami przy oparciu, uchwyty na wysokości górnej części klatki. Wypchnij uchwyty do przodu i w górę, aż ręce będą prawie proste, potem wróć powoli.',
    safetyNotes: 'Trzymaj łopatki ściągnięte, a plecy przy oparciu. Nie blokuj mocno łokci.',
  },
  smith_bench_press: {
    name: 'Wyciskanie leżąc (suwnica Smitha)',
    instructions: 'Ustaw ławkę tak, by sztanga była nad środkiem klatki. Odblokuj sztangę, opuść ją z kontrolą do klatki, potem wyciśnij w górę.',
    safetyNotes: 'Przed startem ustaw ograniczniki. Zawsze przekręć sztangę, by zablokować ją z powrotem na hakach.',
  },
  wide_push_up: {
    name: 'Pompki szerokie',
    instructions: 'Przyjmij pozycję do pompki z dłońmi szerzej niż barki. Ciało w linii prostej, opuść klatkę w stronę podłogi, potem wypchnij się w górę.',
    safetyNotes: 'Nie pozwól biodrom opadać. Nie rozstawiaj dłoni tak szeroko, by bolały barki.',
  },
  incline_push_up: {
    name: 'Pompki z rękami na podwyższeniu',
    instructions: 'Oprzyj dłonie na ławce, skrzyni lub stole i cofnij stopy. Ciało proste, opuść klatkę do krawędzi, potem wypchnij się w górę.',
    safetyNotes: 'Upewnij się, że podpora jest stabilna i się nie przesunie. Trzymaj napięty brzuch.',
  },
  decline_push_up: {
    name: 'Pompki z nogami na podwyższeniu',
    instructions: 'Oprzyj stopy na ławce lub skrzyni, dłonie na podłodze pod barkami. Ciało proste, opuść klatkę w stronę podłogi, potem wypchnij się w górę.',
    safetyNotes: 'Nie pozwól lędźwiom opadać. Jeśli to dla ciebie nowość, zacznij od niskiej skrzyni.',
  },
  knee_push_up: {
    name: 'Pompki na kolanach',
    instructions: 'Zacznij w podporze na dłoniach i kolanach, dłonie nieco szerzej niż barki. Trzymaj linię prostą od głowy do kolan, opuść klatkę, potem wypchnij się w górę.',
    safetyNotes: 'Podłóż matę lub ręcznik pod kolana. Nie zginaj się w biodrach.',
  },
  wall_push_up: {
    name: 'Pompki przy ścianie',
    instructions: 'Stań na długość ramienia od ściany i oprzyj na niej dłonie na wysokości barków. Ugnij łokcie, przybliżając klatkę do ściany, potem odepchnij się.',
    safetyNotes: 'Załóż buty, które się nie ślizgają. Stań bliżej ściany, by było łatwiej.',
  },
  archer_push_up: {
    name: 'Pompki łucznika',
    instructions: 'Rozstaw dłonie bardzo szeroko. Opuść ciało w stronę jednej dłoni, a druga ręka niech zostanie prawie prosta, potem wypchnij się w górę. Zmieniaj strony co powtórzenie lub co serię.',
    safetyNotes: 'Najpierw opanuj zwykłe pompki. Nie pozwól biodrom skręcać się ani opadać.',
  },
  diamond_push_up: {
    name: 'Pompki diamentowe',
    instructions: 'Ułóż dłonie blisko siebie pod klatką, kciuki i palce wskazujące tworzą romb. Trzymaj łokcie blisko ciała przy opuszczaniu i wypychaniu.',
    safetyNotes: 'Rozsuń dłonie nieco, jeśli bolą cię nadgarstki lub łokcie.',
  },

  // ---------- Plecy: najszersze ----------
  chin_up: {
    name: 'Podciąganie podchwytem',
    instructions: 'Zawiśnij na drążku podchwytem, mniej więcej na szerokość barków. Podciągnij się, aż broda znajdzie się nad drążkiem, potem opuść się z kontrolą do pełnego zwisu.',
    safetyNotes: 'Nie bujaj się i nie machaj nogami. Opuszczaj się powoli, by chronić łokcie.',
  },
  wide_pull_up: {
    name: 'Podciąganie szerokim nachwytem',
    instructions: 'Zawiśnij na drążku nachwytem, dłonie szerzej niż barki. Przyciągnij klatkę do drążka, potem opuść się powoli do pełnego zwisu.',
    safetyNotes: 'Dobierz szerokość chwytu wygodną dla barków. Unikaj bujania.',
  },
  close_grip_pulldown: {
    name: 'Ściąganie drążka wyciągu wąskim chwytem',
    instructions: 'Usiądź przy wyciągu z udami pod wałkiem, chwyć wąsko drążek lub uchwyt V. Ściągnij go do górnej części klatki, potem pozwól mu powoli wrócić.',
    safetyNotes: 'Odchylaj się tylko lekko. Nie szarp drążka ciężarem ciała.',
  },
  neutral_grip_pulldown: {
    name: 'Ściąganie wyciągu chwytem neutralnym',
    instructions: 'Usiądź przy wyciągu i chwyć uchwyt dłońmi zwróconymi do siebie. Prowadź łokcie w dół, ściągając uchwyt do górnej części klatki, potem wróć powoli.',
    safetyNotes: 'Klatka wysoko, barki nisko. Kontroluj ciężar w drodze w górę.',
  },
  single_arm_pulldown: {
    name: 'Ściąganie wyciągu jednorącz',
    instructions: 'Chwyć pojedynczy uchwyt górnego wyciągu. Prowadź łokieć w dół do boku, aż dłoń będzie przy barku, potem pozwól ręce powoli wrócić. Wykonaj na obie strony.',
    safetyNotes: 'Nie skręcaj tułowia, by poruszyć ciężar. Dobierz obciążenie, które kontrolujesz.',
  },
  straight_arm_pulldown: {
    name: 'Ściąganie wyciągu prostymi rękami',
    instructions: 'Stań przodem do górnego wyciągu i chwyć drążek lub linę prostymi rękami. Pochyl się lekko i ściągnij uchwyt do ud, potem pozwól mu powoli wrócić.',
    safetyNotes: 'Zachowaj lekkie ugięcie w łokciach. Nie zaokrąglaj pleców.',
  },
  db_pullover: {
    name: 'Przenoszenie hantla za głowę (pullover)',
    instructions: 'Połóż się w poprzek lub wzdłuż ławki i trzymaj jeden hantel oburącz nad klatką. Opuść go łukiem za głowę, potem przenieś z powrotem nad klatkę.',
    safetyNotes: 'Używaj lekkiego ciężaru i zatrzymaj się przy komfortowym rozciągnięciu. Trzymaj hantel pewnie.',
  },
  machine_pullover: {
    name: 'Pullover (maszyna)',
    instructions: 'Usiądź w maszynie i ustaw siedzisko tak, by barki były na wysokości osi obrotu. Pchnij drążek łukiem w dół w stronę brzucha, potem wróć powoli.',
    safetyNotes: 'Zacznij od lekkiego ciężaru. Przerwij, jeśli poczujesz ból w górnej fazie ruchu.',
  },

  // ---------- Plecy: wiosłowanie ----------
  pendlay_row: {
    name: 'Wiosłowanie Pendlaya',
    instructions: 'Pochyl się z prostymi plecami, niemal równolegle do podłogi. Przyciągnij sztangę z podłogi do dolnej części klatki i przy każdym powtórzeniu odłóż ją na podłogę.',
    safetyNotes: 'Trzymaj plecy proste. Nie unoś tułowia, by poruszyć ciężar.',
  },
  t_bar_row: {
    name: 'Wiosłowanie T-sztangą',
    instructions: 'Stań nad sztangą i chwyć uchwyt, zgięty w biodrach, z prostymi plecami. Przyciągnij ciężar do klatki, napnij plecy, potem opuść powoli.',
    safetyNotes: 'Plecy proste, kolana lekko ugięte. Nie szarp ciężaru.',
  },
  machine_row: {
    name: 'Wiosłowanie (maszyna)',
    instructions: 'Usiądź z klatką przy oparciu i chwyć uchwyty. Przyciągnij je do tyłu, ściągając łopatki, potem wróć powoli.',
    safetyNotes: 'Trzymaj klatkę przy oparciu. Nie odchylaj się, by poruszyć ciężar.',
  },
  meadows_row: {
    name: 'Wiosłowanie Meadowsa',
    instructions: 'Stań bokiem do sztangi landmine i chwyć jej koniec jedną ręką. Oprzyj się na kolanie i przyciągnij sztangę do biodra, potem opuść. Wykonaj na obie strony.',
    safetyNotes: 'Trzymaj plecy proste. Użyj pasków, jeśli chwyt puszcza przed plecami.',
  },
  trx_row: {
    name: 'Wiosłowanie na TRX (taśmy podwieszane)',
    instructions: 'Chwyć uchwyty i odchyl się do tyłu z prostymi rękami i ciałem w linii. Przyciągnij klatkę do dłoni, potem opuść się powoli. Przesuń stopy do przodu, by utrudnić.',
    safetyNotes: 'Przed startem sprawdź punkt zaczepienia. Nie pozwól biodrom opadać.',
  },
  band_row: {
    name: 'Wiosłowanie z gumą oporową',
    instructions: 'Zaczep gumę na wysokości klatki albo załóż ją na stopy w siadzie. Przyciągnij końce do brzucha, ściągnij łopatki, potem wróć powoli.',
    safetyNotes: 'Sprawdź, czy guma nie ma pęknięć i czy zaczep jest pewny.',
  },

  // ---------- Plecy: kaptury i górna część pleców ----------
  db_shrug: {
    name: 'Szrugsy z hantlami',
    instructions: 'Stań prosto z hantlem w każdej ręce wzdłuż boków. Unieś barki prosto w stronę uszu, zatrzymaj na chwilę, potem opuść powoli.',
    safetyNotes: 'Nie kręć barkami. Szyja rozluźniona, głowa nieruchoma.',
  },
  barbell_shrug: {
    name: 'Szrugsy ze sztangą',
    instructions: 'Stań prosto i trzymaj sztangę przed udami chwytem na szerokość barków. Unieś barki prosto w górę, zatrzymaj, potem opuść powoli.',
    safetyNotes: 'Ręce proste, szyja rozluźniona. Nie szarp ciężaru.',
  },
  cable_shrug: {
    name: 'Szrugsy na wyciągu',
    instructions: 'Stań przodem do dolnego wyciągu z drążkiem lub dwoma uchwytami. Unieś barki prosto w stronę uszu, zatrzymaj, potem opuść powoli.',
    safetyNotes: 'Stań blisko stosu ciężarów i trzymaj plecy prosto.',
  },
  prone_y_raise: {
    name: 'Unoszenie rąk w literę Y leżąc przodem',
    instructions: 'Połóż się przodem na podłodze lub ławce skośnej. Kciuki w górę, unieś ręce do przodu w kształt litery Y, zatrzymaj, potem opuść powoli.',
    safetyNotes: 'Bez obciążenia lub z bardzo lekkim. Unoś tylko tak wysoko, jak jest wygodnie.',
  },
  prone_t_raise: {
    name: 'Unoszenie rąk w literę T leżąc przodem',
    instructions: 'Połóż się przodem na podłodze lub ławce skośnej. Unieś ręce w bok w kształt litery T, ściągnij łopatki, potem opuść powoli.',
    safetyNotes: 'Szyja neutralnie, wzrok w dół. Bardzo lekki ciężar albo żaden.',
  },
  prone_w_raise: {
    name: 'Unoszenie rąk w literę W leżąc przodem',
    instructions: 'Połóż się przodem z łokciami ugiętymi i blisko boków, tworząc literę W. Unieś ręce nad podłogę, ściągnij łopatki, potem opuść powoli.',
    safetyNotes: 'Ruszaj się powoli i nie unoś barków do uszu. Czoło blisko podłogi.',
  },
  reverse_snow_angel: {
    name: 'Odwrócony aniołek',
    instructions: 'Połóż się przodem z rękami wzdłuż ciała, tuż nad podłogą. Przeprowadź ręce szerokim łukiem nad głowę, potem z powrotem do bioder.',
    safetyNotes: 'Trzymaj ręce nisko, a ruch powolny. Przerwij, jeśli coś szczypie w barkach.',
  },
  farmers_carry: {
    name: 'Spacer farmera',
    instructions: 'Podnieś ciężki hantel w każdej ręce i stań prosto. Idź krótkimi, równymi krokami, barki cofnięte, brzuch napięty. Zapisuj sekundy noszenia.',
    safetyNotes: 'Podnoś i odkładaj ciężary z prostymi plecami. Najpierw oczyść drogę.',
  },

  // ---------- Plecy: odcinek lędźwiowy ----------
  rack_pull: {
    name: 'Martwy ciąg z podwyższenia (rack pull)',
    instructions: 'Ustaw sztangę na ogranicznikach lub blokach mniej więcej na wysokości kolan. Chwyć ją, napnij brzuch i wyprostuj się, wypychając biodra do przodu, potem odłóż sztangę.',
    safetyNotes: 'Przez cały ruch trzymaj plecy proste. Nie odchylaj się do tyłu na górze.',
  },
  back_extension: {
    name: 'Prostowanie tułowia (hiperekstensja)',
    instructions: 'Ustaw wałek tuż pod biodrami i zahacz stopy. Opuść tułów, zginając się w biodrach, potem unieś się, aż ciało będzie w linii prostej.',
    safetyNotes: 'Nie wyrzucaj się w górę i nie przeprostowuj poza linię prostą. Dla obciążenia trzymaj talerz.',
  },
  good_morning: {
    name: 'Skłony ze sztangą (good morning)',
    instructions: 'Trzymaj sztangę na górnej części pleców jak w przysiadzie. Z miękkimi kolanami i prostymi plecami cofnij biodra i opuść klatkę, potem się wyprostuj.',
    safetyNotes: 'Zacznij bardzo lekko. Zatrzymaj skłon, zanim plecy zaczną się zaokrąglać.',
  },
  superman: {
    name: 'Superman',
    instructions: 'Połóż się przodem z rękami wyciągniętymi przed siebie. Unieś lekko ręce, klatkę i nogi nad podłogę, zatrzymaj, potem opuść powoli.',
    safetyNotes: 'Unoś tylko trochę i trzymaj szyję wydłużoną. Nie wymuszaj wygięcia.',
  },
  reverse_hyper: {
    name: 'Odwrócona hiperekstensja',
    instructions: 'Połóż się przodem na ławce do reverse hyper z biodrami na krawędzi i chwyć uchwyty. Unieś nogi za sobą do wysokości bioder, potem opuść je z kontrolą.',
    safetyNotes: 'Nie bujaj ciężarem. Zacznij lekko i kontroluj opuszczanie.',
  },

  // ---------- Barki ----------
  arnold_press: {
    name: 'Wyciskanie Arnolda',
    instructions: 'Usiądź z hantlami przed barkami, dłonie zwrócone do ciebie. Wyciskaj w górę, obracając dłonie do przodu, a przy opuszczaniu odwróć ten obrót.',
    safetyNotes: 'Trzymaj plecy przy oparciu i nie blokuj mocno łokci.',
  },
  front_raise: {
    name: 'Unoszenie hantli przodem',
    instructions: 'Stań z hantlem w każdej ręce przed udami. Unieś ręce do przodu do wysokości barków z lekko ugiętymi łokciami, potem opuść powoli.',
    safetyNotes: 'Nie bujaj tułowiem, by unieść ciężar. Zatrzymaj się na wysokości barków.',
  },
  cable_front_raise: {
    name: 'Unoszenie przodem na wyciągu',
    instructions: 'Stań tyłem do dolnego wyciągu z uchwytem między nogami albo chwyć drążek. Unieś rękę do przodu do wysokości barku, potem opuść powoli.',
    safetyNotes: 'Trzymaj napięty brzuch i nie odchylaj się, gdy ręka idzie w górę.',
  },
  machine_shoulder_press: {
    name: 'Wyciskanie nad głowę (maszyna)',
    instructions: 'Usiądź plecami przy oparciu, uchwyty na wysokości barków. Wyciśnij uchwyty w górę, aż ręce będą prawie proste, potem opuść powoli.',
    safetyNotes: 'Ustaw siedzisko tak, by uchwyty startowały na wysokości barków. Nie wyginaj pleców.',
  },
  landmine_press: {
    name: 'Wyciskanie landmine',
    instructions: 'Trzymaj koniec sztangi landmine przy barku, stojąc lub klęcząc. Wyciśnij ją w górę i do przodu, aż ręka się wyprostuje, potem opuść z kontrolą. Wykonaj na obie strony.',
    safetyNotes: 'Napnij brzuch i nie odchylaj się. Upewnij się, że koniec sztangi jest dobrze zamocowany.',
  },
  leaning_cable_lateral: {
    name: 'Wznosy bokiem na wyciągu w odchyleniu',
    instructions: 'Trzymaj się jedną ręką stałego słupka i odchyl się od niego. Drugą ręką unieś uchwyt dolnego wyciągu w bok do wysokości barku, potem opuść powoli.',
    safetyNotes: 'Trzymaj słupek pewnie. Używaj lekkiego ciężaru i nie unoś barków do uszu.',
  },
  machine_lateral_raise: {
    name: 'Wznosy bokiem (maszyna)',
    instructions: 'Usiądź w maszynie z rękami przy wałkach. Unieś ręce w bok do wysokości barków, zatrzymaj na chwilę, potem opuść powoli.',
    safetyNotes: 'Ustaw barki na wysokości osi obrotu maszyny. Nie unoś barków do uszu.',
  },
  upright_row: {
    name: 'Podciąganie sztangi wzdłuż tułowia',
    instructions: 'Trzymaj sztangę przed udami chwytem mniej więcej na szerokość barków. Prowadź ją wzdłuż ciała łokciami do góry, do wysokości dolnej części klatki, potem opuść powoli.',
    safetyNotes: 'Nie ciągnij wyżej niż do dolnej części klatki. Chwyć szerzej, jeśli coś szczypie w barkach.',
  },
  lu_raise: {
    name: 'Wznosy Lu',
    instructions: 'Trzymaj lekkie hantle lub talerze, kciuki w górę, ręce proste. Unieś ręce do przodu i w górę, w lekkie V, aż znajdą się nad głową, potem opuść powoli.',
    safetyNotes: 'Bardzo lekki ciężar. Nie wyginaj pleców, by unieść ręce.',
  },
  bent_over_reverse_fly: {
    name: 'Odwrotne rozpiętki w opadzie tułowia',
    instructions: 'Pochyl się z prostymi plecami, hantle pod klatką. Unieś ręce w bok z lekko ugiętymi łokciami, potem opuść powoli.',
    safetyNotes: 'Plecy proste, szyja neutralnie. Używaj lekkich ciężarów.',
  },
  cable_rear_delt_fly: {
    name: 'Odwrotne rozpiętki na wyciągu',
    instructions: 'Ustaw dwa wyciągi na wysokości barków i skrzyżuj linki: lewą trzymasz w prawej ręce, prawą w lewej. Rozciągnij ręce na boki i do tyłu, potem wróć powoli.',
    safetyNotes: 'Zachowaj lekkie ugięcie w łokciach. Nie unoś barków i nie odchylaj się.',
  },
  rear_delt_row: {
    name: 'Wiosłowanie na tylne aktony barków',
    instructions: 'Połóż się przodem na ławce skośnej z hantlem w każdej ręce. Przyciągnij ciężary z łokciami szeroko, na wysokości barków, potem opuść powoli.',
    safetyNotes: 'Używaj lekkiego ciężaru i trzymaj klatkę na ławce.',
  },
  pike_push_up: {
    name: 'Pompki w pozycji pike',
    instructions: 'Zacznij w pozycji do pompki, potem przejdź stopami bliżej dłoni i unieś wysoko biodra. Ugnij łokcie, opuszczając głowę w stronę podłogi, potem wypchnij się w górę.',
    safetyNotes: 'Opuszczaj się powoli i nie ląduj na głowie. Ćwicz na miękkim podłożu.',
  },

  // ---------- Barki: stożek rotatorów ----------
  external_rotation: {
    name: 'Rotacja zewnętrzna z gumą',
    instructions: 'Zaczep gumę na wysokości łokcia i stań bokiem. Łokieć przy boku, ugięty pod kątem 90 stopni, obróć przedramię na zewnątrz, potem wróć powoli. Wykonaj na obie strony.',
    safetyNotes: 'Używaj lekkiej gumy. Trzymaj łokieć przyciśnięty do boku.',
  },
  internal_rotation: {
    name: 'Rotacja wewnętrzna z gumą',
    instructions: 'Zaczep gumę na wysokości łokcia i stań bokiem. Łokieć przy boku, ugięty pod kątem 90 stopni, obróć przedramię do środka w stronę brzucha, potem wróć powoli.',
    safetyNotes: 'Lekka guma i powolny ruch. Nie pozwól łokciowi odsuwać się od ciała.',
  },
  cable_external_rotation: {
    name: 'Rotacja zewnętrzna na wyciągu',
    instructions: 'Ustaw wyciąg na wysokości łokcia i stań bokiem. Łokieć przy boku, ugięty pod kątem 90 stopni, obróć przedramię na zewnątrz, potem wróć powoli. Wykonaj na obie strony.',
    safetyNotes: 'Używaj najmniejszego ciężaru. Zwinięty ręcznik pod łokciem pomaga utrzymać go na miejscu.',
  },
  side_lying_external_rotation: {
    name: 'Rotacja zewnętrzna w leżeniu bokiem',
    instructions: 'Połóż się na boku z lekkim hantlem w górnej ręce, łokieć przy boku, ugięty pod kątem 90 stopni. Obróć przedramię w górę, potem opuść powoli.',
    safetyNotes: 'Używaj bardzo lekkiego ciężaru. Trzymaj łokieć przy boku.',
  },
  band_pull_apart: {
    name: 'Rozciąganie gumy przed sobą',
    instructions: 'Trzymaj gumę przed sobą na wysokości barków prostymi rękami. Rozciągnij ją, rozsuwając dłonie, aż dotknie klatki, potem wróć powoli.',
    safetyNotes: 'Barki nisko i bez wyginania pleców. Sprawdź, czy guma nie jest uszkodzona.',
  },
  cuban_rotation: {
    name: 'Rotacja kubańska',
    instructions: 'Trzymaj lekkie hantle, ramiona odwiedzione w bok, łokcie ugięte pod kątem 90 stopni, dłonie skierowane w dół. Obróć przedramiona w górę, aż dłonie będą skierowane w górę, potem opuść powoli.',
    safetyNotes: 'Używaj bardzo lekkich ciężarów. Ruszaj się powoli i przerwij, jeśli poczujesz ból.',
  },

  // ---------- Biceps ----------
  ez_bar_curl: {
    name: 'Uginanie ramion z łamanym gryfem',
    instructions: 'Stań prosto i chwyć łamany gryf za wygięte części. Łokcie przy bokach, unieś gryf w stronę klatki, potem opuść powoli.',
    safetyNotes: 'Nie bujaj tułowiem. Trzymaj łokcie nieruchomo przy bokach.',
  },
  alternating_db_curl: {
    name: 'Naprzemienne uginanie ramion z hantlami',
    instructions: 'Stań z hantlem w każdej ręce, dłonie do przodu. Unieś jeden hantel, gdy drugi zostaje na dole, opuść go powoli, potem zmień rękę.',
    safetyNotes: 'Ramiona nieruchomo. Nie odchylaj się, by unieść ciężar.',
  },
  cross_body_hammer_curl: {
    name: 'Uginanie młotkowe w poprzek ciała',
    instructions: 'Stań z hantlami wzdłuż boków, dłonie zwrócone do siebie. Unieś jeden hantel w poprzek ciała w stronę przeciwnego barku, potem opuść powoli. Zmień rękę.',
    safetyNotes: 'Unikaj bujania ciężarem. Nadgarstek prosto, ramię nieruchomo.',
  },
  incline_db_curl: {
    name: 'Uginanie ramion z hantlami na ławce skośnej',
    instructions: 'Oprzyj się na ławce skośnej z rękami zwisającymi prosto w dół. Unieś hantle, nie ruszając ramionami, potem opuść je powoli do samego dołu.',
    safetyNotes: 'Używaj lżejszych ciężarów niż zwykle. Rozciągnięcie na dole jest silne.',
  },
  preacher_curl: {
    name: 'Uginanie ramion na modlitewniku',
    instructions: 'Usiądź przy modlitewniku z tylną częścią ramion na oparciu. Unieś gryf, potem opuść go powoli, aż ręce będą prawie proste.',
    safetyNotes: 'Nie upuszczaj ciężaru na dole. Zachowaj lekkie ugięcie w łokciach.',
  },
  concentration_curl: {
    name: 'Uginanie ramienia w podporze o udo',
    instructions: 'Usiądź na ławce i oprzyj tylną część ramienia o wewnętrzną stronę uda. Unieś hantel w stronę barku, potem opuść powoli. Wykonaj obiema rękami.',
    safetyNotes: 'Ramię nieruchomo i bez kołysania tułowiem.',
  },
  bayesian_curl: {
    name: 'Uginanie Bayesian na wyciągu',
    instructions: 'Stań tyłem do dolnego wyciągu z uchwytem w jednej ręce, ręka nieco za ciałem. Unieś uchwyt, potem opuść powoli. Wykonaj obiema rękami.',
    safetyNotes: 'Łokieć nieruchomo. Dobierz obciążenie, które kontrolujesz w pozycji rozciągnięcia.',
  },
  spider_curl: {
    name: 'Uginanie spider curl',
    instructions: 'Połóż się przodem na ławce skośnej z rękami zwisającymi prosto w dół. Unieś hantle, napnij na górze, potem opuść powoli.',
    safetyNotes: 'Klatka na ławce, ramiona nieruchomo.',
  },
  machine_curl: {
    name: 'Uginanie ramion (maszyna)',
    instructions: 'Usiądź przy maszynie z ramionami na oparciu i łokciami przy osi obrotu. Unieś uchwyty, potem opuść je powoli.',
    safetyNotes: 'Ustaw siedzisko tak, by łokcie były na wysokości osi obrotu. Nie pozwól ciężarowi opaść.',
  },
  zottman_curl: {
    name: 'Uginanie Zottmana',
    instructions: 'Unieś hantle z dłońmi skierowanymi w górę. Na górze obróć dłonie w dół i opuszczaj ciężary powoli nachwytem.',
    safetyNotes: 'Używaj lżejszego ciężaru, bo opuszczanie jest trudniejsze. Łokcie nieruchomo.',
  },
  band_curl: {
    name: 'Uginanie ramion z gumą oporową',
    instructions: 'Stań na środku gumy i chwyć jej końce, dłonie do przodu. Łokcie przy bokach, unieś dłonie, potem opuść powoli.',
    safetyNotes: 'Trzymaj gumę pewnie pod stopami. Sprawdź, czy nie ma pęknięć.',
  },

  // ---------- Triceps ----------
  rope_pushdown: {
    name: 'Prostowanie ramion na wyciągu z liną',
    instructions: 'Chwyć linę górnego wyciągu, łokcie przy bokach. Wypchnij linę w dół i rozsuń jej końce na dole, potem pozwól jej powoli wrócić.',
    safetyNotes: 'Łokcie nieruchomo i nie pochylaj się nad liną.',
  },
  straight_bar_pushdown: {
    name: 'Prostowanie ramion na wyciągu z prostym drążkiem',
    instructions: 'Chwyć prosty drążek górnego wyciągu nachwytem, łokcie przy bokach. Wypchnij drążek w dół, aż ręce się wyprostują, potem pozwól mu powoli wrócić.',
    safetyNotes: 'Nie dociskaj ciężarem ciała. Nadgarstki prosto.',
  },
  reverse_grip_pushdown: {
    name: 'Prostowanie ramion na wyciągu podchwytem',
    instructions: 'Chwyć drążek górnego wyciągu podchwytem, łokcie przy bokach. Wypchnij drążek w dół, aż ręce się wyprostują, potem pozwól mu powoli wrócić.',
    safetyNotes: 'Używaj lżejszego ciężaru niż przy zwykłym prostowaniu. Nadgarstki mocno usztywnione.',
  },
  single_arm_cable_ext: {
    name: 'Prostowanie ramienia na wyciągu jednorącz',
    instructions: 'Chwyć jedną ręką pojedynczy uchwyt górnego wyciągu, łokieć przy boku. Wyprostuj rękę w dół, potem pozwól jej powoli się ugiąć. Wykonaj obiema rękami.',
    safetyNotes: 'Łokieć nieruchomo. Nie skręcaj tułowia, by poruszyć ciężar.',
  },
  lying_triceps_ext: {
    name: 'Prostowanie ramion z hantlami leżąc',
    instructions: 'Połóż się na ławce z hantlami nad klatką, dłonie zwrócone do siebie. Ugnij łokcie, opuszczając ciężary obok głowy, potem wyprostuj ręce.',
    safetyNotes: 'Łokcie skierowane w górę. Opuszczaj powoli, by ciężary nie zbliżały się do twarzy.',
  },
  db_overhead_ext: {
    name: 'Prostowanie ramion z hantlem nad głową',
    instructions: 'Siedząc lub stojąc, trzymaj jeden hantel oburącz nad głową. Ugnij łokcie, opuszczając go za głowę, potem wyprostuj ręce.',
    safetyNotes: 'Łokcie blisko głowy i bez wyginania pleców.',
  },
  triceps_kickback: {
    name: 'Prostowanie ramienia w opadzie (kickback)',
    instructions: 'Pochyl się z prostymi plecami, ramię przy tułowiu. Wyprostuj łokieć, wypychając hantel do tyłu, potem powoli ugnij.',
    safetyNotes: 'Używaj lekkiego ciężaru. Nie wymachuj ręką, by poruszyć hantel.',
  },
  bench_dip: {
    name: 'Pompki w podporze tyłem na ławce',
    instructions: 'Usiądź na krawędzi ławki, dłonie przy biodrach, i zsuń się do przodu. Ugnij łokcie, opuszczając biodra, potem wypchnij się w górę.',
    safetyNotes: 'Opuszczaj się tylko do momentu, gdy ramiona są równoległe do podłogi. Plecy blisko ławki.',
  },
  band_triceps_ext: {
    name: 'Prostowanie ramion z gumą oporową',
    instructions: 'Zaczep gumę wysoko albo trzymaj ją nad głową, drugą ręką za plecami. Łokcie nieruchomo, prostuj ręce wbrew oporowi gumy, potem wróć powoli.',
    safetyNotes: 'Upewnij się, że zaczep jest pewny. Sprawdź, czy guma nie ma pęknięć.',
  },

  // ---------- Przedramiona ----------
  wrist_curl: {
    name: 'Uginanie nadgarstków',
    instructions: 'Usiądź i oprzyj przedramiona na udach lub ławce, dłonie w górę, nadgarstki poza krawędzią. Unieś hantle samymi nadgarstkami, potem opuść powoli.',
    safetyNotes: 'Używaj lekkich ciężarów i pełnego, powolnego zakresu ruchu.',
  },
  reverse_wrist_curl: {
    name: 'Prostowanie nadgarstków',
    instructions: 'Usiądź i oprzyj przedramiona na udach lub ławce, dłonie w dół, nadgarstki poza krawędzią. Unieś grzbiety dłoni, potem opuść powoli.',
    safetyNotes: 'Bardzo lekkie ciężary i powolny ruch. Przerwij, jeśli bolą cię nadgarstki.',
  },
  reverse_curl: {
    name: 'Uginanie ramion nachwytem',
    instructions: 'Trzymaj sztangę nachwytem, mniej więcej na szerokość barków. Łokcie przy bokach, unieś sztangę, potem opuść powoli.',
    safetyNotes: 'Używaj lżejszego ciężaru niż przy zwykłym uginaniu. Nadgarstki prosto.',
  },
  plate_pinch: {
    name: 'Trzymanie talerzy chwytem szczypcowym',
    instructions: 'Ściśnij dwa talerze gładkimi stronami na zewnątrz między palcami a kciukiem. Stań prosto i trzymaj je przy boku. Zapisuj sekundy trzymania.',
    safetyNotes: 'Trzymaj talerze nisko, a stopy z dala na wypadek, gdyby się wyślizgnęły.',
  },
  dead_hang: {
    name: 'Zwis na drążku',
    instructions: 'Chwyć drążek mniej więcej na szerokość barków i zawiśnij z prostymi rękami, stopy nad podłogą. Ciało nieruchomo, oddychaj spokojnie. Zapisuj sekundy zwisu.',
    safetyNotes: 'Zejdź z kontrolą, nie zeskakuj. Przerwij, jeśli bolą cię barki.',
  },
  wrist_roller: {
    name: 'Zwijanie ciężarka na wałku',
    instructions: 'Trzymaj wałek przed sobą prostymi rękami. Obracaj go nadgarstkami, nawijając ciężar w górę, potem powoli odwiń, by go opuścić.',
    safetyNotes: 'Zacznij od lekkiego ciężaru. Trzymaj ciężar z dala od stóp.',
  },
  finger_curl: {
    name: 'Uginanie palców ze sztangą',
    instructions: 'Siedząc lub stojąc, trzymaj sztangę dłońmi w górę. Pozwól jej stoczyć się do opuszków palców, potem zegnij palce, wtaczając ją z powrotem do dłoni.',
    safetyNotes: 'Używaj lekkiego ciężaru i trzymaj pewnie, by sztanga się nie wyślizgnęła.',
  },
  grip_squeeze: {
    name: 'Ściskanie ekspandera (handgrip)',
    instructions: 'Trzymaj ekspander lub piłkę antystresową w jednej ręce. Ściśnij jak najmocniej, przytrzymaj chwilę, potem powoli otwórz dłoń. Wykonaj obiema rękami.',
    safetyNotes: 'Wybierz ekspander, który zamkniesz do końca. Przerwij, jeśli bolą cię palce lub nadgarstek.',
  },
};
