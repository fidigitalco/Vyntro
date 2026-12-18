import type { ExerciseTextMap } from '../types';

/** Portuguese texts for the extended library, part A (see src/data/exercisesMore.ts). */
export const exercisesMoreA_pt: ExerciseTextMap = {
  // ---------- Peito ----------
  decline_bench_press: {
    name: 'Supino declinado com barra',
    instructions: 'Deite no banco declinado com as pernas bem presas. Desça a barra com controle até a parte inferior do peito e empurre de volta acima do peito.',
    safetyNotes: 'Use um ajudante ou travas de segurança. Levante devagar ao terminar a série para não ficar tonto.',
  },
  decline_db_press: {
    name: 'Supino declinado com halteres',
    instructions: 'Deite no banco declinado com as pernas presas e um halter em cada mão. Desça os pesos ao lado da parte inferior do peito e empurre para cima.',
    safetyNotes: 'Traga os halteres para o peito antes de levantar. Mantenha os punhos retos.',
  },
  db_fly: {
    name: 'Crucifixo com halteres',
    instructions: 'Deite no banco reto com os halteres acima do peito e os cotovelos levemente flexionados. Abra os braços até sentir alongar o peito e junte-os de volta.',
    safetyNotes: 'Use cargas leves e não desça os braços abaixo do banco. Mantenha os cotovelos levemente flexionados.',
  },
  incline_db_fly: {
    name: 'Crucifixo inclinado com halteres',
    instructions: 'Deite em um banco pouco inclinado com os halteres acima do peito. Com os cotovelos levemente flexionados, abra os braços em um arco amplo e feche de volta contraindo o peito.',
    safetyNotes: 'Pare em um alongamento confortável. Descer demais pode forçar a parte da frente do ombro.',
  },
  high_low_cable_fly: {
    name: 'Crossover de cima para baixo',
    instructions: 'Coloque as duas polias no alto e fique no meio com um pé à frente. Com os cotovelos soltos, puxe as manoplas para baixo e junte-as à frente do quadril; depois volte devagar.',
    safetyNotes: 'Mantenha o peito aberto e não deixe os cabos puxarem os braços muito para trás.',
  },
  low_high_cable_fly: {
    name: 'Crossover de baixo para cima',
    instructions: 'Coloque as duas polias embaixo e fique no meio. Com os cotovelos soltos, suba as manoplas e junte-as na altura do peito ou do queixo; depois desça devagar.',
    safetyNotes: 'Use carga leve e não arqueie a lombar ao subir.',
  },
  pec_deck: {
    name: 'Voador (peck deck)',
    instructions: 'Sente com as costas apoiadas no encosto e as manoplas na altura do peito. Junte as manoplas à sua frente, contraia o peito e abra devagar.',
    safetyNotes: 'Ajuste o banco para que as manoplas comecem na altura do peito. Não deixe o peso puxar os braços muito para trás.',
  },
  incline_machine_press: {
    name: 'Supino inclinado na máquina',
    instructions: 'Sente com as costas no encosto e as manoplas na altura da parte superior do peito. Empurre à frente e para cima até os braços ficarem quase estendidos e volte devagar.',
    safetyNotes: 'Mantenha as escápulas retraídas e as costas no encosto. Não trave os cotovelos com força.',
  },
  smith_bench_press: {
    name: 'Supino no Smith',
    instructions: 'Posicione o banco para que a barra fique alinhada com o meio do peito. Destrave a barra, desça com controle até o peito e empurre de volta.',
    safetyNotes: 'Ajuste as travas de segurança antes de começar. Sempre gire a barra para travá-la de volta nos ganchos.',
  },
  wide_push_up: {
    name: 'Flexão de braço aberta',
    instructions: 'Fique em posição de flexão com as mãos mais abertas que os ombros. Mantenha o corpo em linha reta, desça o peito em direção ao chão e empurre de volta.',
    safetyNotes: 'Não deixe o quadril cair. Não abra tanto as mãos a ponto de doer os ombros.',
  },
  incline_push_up: {
    name: 'Flexão de braço inclinada',
    instructions: 'Apoie as mãos em um banco, caixa ou mesa e leve os pés para trás. Com o corpo reto, desça o peito até a borda e empurre de volta.',
    safetyNotes: 'Garanta que a superfície seja estável e não deslize. Mantenha o abdômen contraído.',
  },
  decline_push_up: {
    name: 'Flexão de braço declinada',
    instructions: 'Apoie os pés em um banco ou caixa e as mãos no chão, abaixo dos ombros. Com o corpo reto, desça o peito em direção ao chão e empurre de volta.',
    safetyNotes: 'Não deixe a lombar cair. Comece com uma caixa baixa se for novidade para você.',
  },
  knee_push_up: {
    name: 'Flexão de braço com joelhos apoiados',
    instructions: 'Apoie as mãos e os joelhos no chão, com as mãos um pouco mais abertas que os ombros. Mantenha uma linha reta da cabeça aos joelhos, desça o peito e empurre de volta.',
    safetyNotes: 'Use um colchonete ou toalha sob os joelhos. Não dobre o quadril.',
  },
  wall_push_up: {
    name: 'Flexão de braço na parede',
    instructions: 'Fique a um braço de distância da parede e apoie as mãos nela na altura dos ombros. Dobre os cotovelos para aproximar o peito da parede e empurre de volta.',
    safetyNotes: 'Use calçados que não escorreguem. Chegue mais perto da parede para facilitar.',
  },
  archer_push_up: {
    name: 'Flexão arqueiro',
    instructions: 'Posicione as mãos bem abertas. Desça o corpo em direção a uma das mãos enquanto o outro braço fica quase estendido e empurre de volta. Troque de lado a cada repetição ou a cada série.',
    safetyNotes: 'Domine primeiro a flexão normal. Não deixe o quadril girar nem cair.',
  },
  diamond_push_up: {
    name: 'Flexão diamante',
    instructions: 'Junte as mãos sob o peito, formando um diamante com os polegares e os indicadores. Mantenha os cotovelos próximos ao corpo ao descer e ao subir.',
    safetyNotes: 'Afaste um pouco as mãos se os punhos ou cotovelos doerem.',
  },

  // ---------- Costas: dorsais ----------
  chin_up: {
    name: 'Barra fixa supinada',
    instructions: 'Pendure-se na barra com as palmas voltadas para você, na largura dos ombros. Suba até o queixo passar da barra e desça por completo com controle.',
    safetyNotes: 'Não balance nem chute. Desça devagar para proteger os cotovelos.',
  },
  wide_pull_up: {
    name: 'Barra fixa com pegada aberta',
    instructions: 'Pendure-se na barra com as palmas para a frente e as mãos mais abertas que os ombros. Puxe o peito em direção à barra e desça devagar até ficar totalmente pendurado.',
    safetyNotes: 'Use uma largura de pegada confortável para os ombros. Evite balançar.',
  },
  close_grip_pulldown: {
    name: 'Puxada na frente com pegada fechada',
    instructions: 'Sente no pulldown com as coxas sob o apoio e segure a barra ou o triângulo com pegada fechada. Puxe até a parte superior do peito e deixe subir devagar.',
    safetyNotes: 'Incline-se para trás só um pouco. Não use o peso do corpo para dar trancos.',
  },
  neutral_grip_pulldown: {
    name: 'Puxada na frente com pegada neutra',
    instructions: 'Sente no pulldown e segure uma manopla com as palmas voltadas uma para a outra. Leve os cotovelos para baixo até a manopla chegar à parte superior do peito e volte devagar.',
    safetyNotes: 'Mantenha o peito aberto e os ombros baixos. Controle o peso na subida.',
  },
  single_arm_pulldown: {
    name: 'Puxada unilateral',
    instructions: 'Segure uma manopla simples na polia alta. Puxe o cotovelo para baixo, junto ao corpo, até a mão chegar perto do ombro e deixe o braço subir devagar. Faça os dois lados.',
    safetyNotes: 'Não gire o corpo para mover o peso. Use uma carga que você consiga controlar.',
  },
  straight_arm_pulldown: {
    name: 'Pulldown com braços estendidos',
    instructions: 'Fique de frente para a polia alta e segure uma barra ou corda com os braços estendidos. Incline o tronco um pouco à frente e puxe até as coxas; depois deixe subir devagar.',
    safetyNotes: 'Mantenha os cotovelos levemente flexionados. Não arredonde as costas.',
  },
  db_pullover: {
    name: 'Pullover com halter',
    instructions: 'Deite atravessado ou ao longo do banco e segure um halter com as duas mãos acima do peito. Desça-o em arco atrás da cabeça e traga de volta acima do peito.',
    safetyNotes: 'Use carga leve e pare em um alongamento confortável. Segure o halter com firmeza.',
  },
  machine_pullover: {
    name: 'Pullover na máquina',
    instructions: 'Sente na máquina e ajuste o banco para que os ombros fiquem alinhados com o eixo. Empurre a barra para baixo em arco em direção ao abdômen e volte devagar.',
    safetyNotes: 'Comece com carga leve. Pare se sentir dor no início do movimento.',
  },

  // ---------- Costas: remadas ----------
  pendlay_row: {
    name: 'Remada Pendlay',
    instructions: 'Incline o tronco com as costas retas, quase paralelas ao chão. Puxe a barra do chão até a parte inferior do peito e apoie-a de volta no chão a cada repetição.',
    safetyNotes: 'Mantenha as costas retas. Não levante o tronco para mover o peso.',
  },
  t_bar_row: {
    name: 'Remada cavalinho (barra T)',
    instructions: 'Fique sobre a barra e segure a pegada com o quadril flexionado e as costas retas. Puxe o peso em direção ao peito, contraia as costas e desça devagar.',
    safetyNotes: 'Mantenha as costas retas e os joelhos levemente flexionados. Não dê trancos para subir o peso.',
  },
  machine_row: {
    name: 'Remada na máquina',
    instructions: 'Sente com o peito contra o apoio e segure as manoplas. Puxe para trás contraindo as escápulas e volte devagar.',
    safetyNotes: 'Mantenha o peito no apoio. Não jogue o corpo para trás para mover o peso.',
  },
  meadows_row: {
    name: 'Remada Meadows',
    instructions: 'Fique de lado para uma barra landmine e segure a ponta com uma mão. Apoie-se no joelho e puxe a barra em direção ao quadril; depois desça. Faça os dois lados.',
    safetyNotes: 'Mantenha as costas retas. Use straps se a pegada falhar antes das costas.',
  },
  trx_row: {
    name: 'Remada no TRX (treinamento suspenso)',
    instructions: 'Segure as alças e incline-se para trás com os braços e o corpo retos. Puxe o peito até as mãos e desça devagar. Avance os pés para dificultar.',
    safetyNotes: 'Verifique o ponto de ancoragem antes de começar. Não deixe o quadril cair.',
  },
  band_row: {
    name: 'Remada com elástico',
    instructions: 'Prenda o elástico na altura do peito ou passe-o pelos pés, sentado. Puxe as pontas em direção ao abdômen, contraia as escápulas e volte devagar.',
    safetyNotes: 'Verifique se o elástico não tem rachaduras e se a ancoragem está firme.',
  },

  // ---------- Costas: trapézio e parte superior ----------
  db_shrug: {
    name: 'Encolhimento (halteres)',
    instructions: 'Fique em pé, ereto, com um halter em cada mão ao lado do corpo. Suba os ombros em linha reta em direção às orelhas, faça uma breve pausa e desça devagar.',
    safetyNotes: 'Não gire os ombros. Mantenha o pescoço relaxado e a cabeça parada.',
  },
  barbell_shrug: {
    name: 'Encolhimento (barra)',
    instructions: 'Fique em pé, ereto, segurando a barra à frente das coxas com pegada na largura dos ombros. Suba os ombros em linha reta, pause e desça devagar.',
    safetyNotes: 'Mantenha os braços estendidos e o pescoço relaxado. Não dê trancos com o peso.',
  },
  cable_shrug: {
    name: 'Encolhimento (polia)',
    instructions: 'Fique de frente para a polia baixa com uma barra ou duas manoplas. Suba os ombros em linha reta em direção às orelhas, pause e desça devagar.',
    safetyNotes: 'Fique perto da pilha de peso e mantenha as costas retas.',
  },
  prone_y_raise: {
    name: 'Elevação em Y deitado de bruços',
    instructions: 'Deite de bruços no chão ou em um banco inclinado. Com os polegares para cima, eleve os braços à frente formando um Y, pause e desça devagar.',
    safetyNotes: 'Faça sem peso ou com muito pouco. Suba só até onde for confortável.',
  },
  prone_t_raise: {
    name: 'Elevação em T deitado de bruços',
    instructions: 'Deite de bruços no chão ou em um banco inclinado. Eleve os braços para os lados formando um T, contraia as escápulas e desça devagar.',
    safetyNotes: 'Mantenha o pescoço neutro e olhe para baixo. Use carga muito leve ou nenhuma.',
  },
  prone_w_raise: {
    name: 'Elevação em W deitado de bruços',
    instructions: 'Deite de bruços com os cotovelos flexionados e próximos ao corpo, formando um W. Tire os braços do chão, contraia as escápulas e desça devagar.',
    safetyNotes: 'Mova-se devagar e não encolha os ombros. Mantenha a testa perto do chão.',
  },
  reverse_snow_angel: {
    name: 'Anjo de neve invertido',
    instructions: 'Deite de bruços com os braços ao lado do corpo, um pouco fora do chão. Leve os braços em um arco amplo até acima da cabeça e volte até o quadril.',
    safetyNotes: 'Mantenha os braços baixos e o movimento lento. Pare se sentir pinçamento nos ombros.',
  },
  farmers_carry: {
    name: 'Caminhada do fazendeiro',
    instructions: 'Pegue um halter pesado em cada mão e fique ereto. Caminhe com passos curtos e firmes, ombros para trás e abdômen contraído. Registre os segundos de caminhada.',
    safetyNotes: 'Levante e apoie os pesos com as costas retas. Libere o caminho antes.',
  },

  // ---------- Costas: lombar ----------
  rack_pull: {
    name: 'Rack pull (terra parcial)',
    instructions: 'Apoie a barra nos pinos do rack ou em blocos na altura dos joelhos. Segure, contraia o abdômen e fique em pé levando o quadril à frente; depois desça a barra até os pinos.',
    safetyNotes: 'Mantenha as costas retas durante todo o movimento. Não incline o corpo para trás no topo.',
  },
  back_extension: {
    name: 'Extensão lombar (hiperextensão)',
    instructions: 'Ajuste o apoio logo abaixo do quadril e prenda os pés. Desça o tronco flexionando o quadril e suba até o corpo ficar em linha reta.',
    safetyNotes: 'Não suba com impulso nem arqueie além da linha reta. Segure uma anilha para aumentar a carga.',
  },
  good_morning: {
    name: 'Good morning (bom dia)',
    instructions: 'Apoie a barra na parte superior das costas como no agachamento. Com os joelhos destravados e as costas retas, leve o quadril para trás e desça o peito; depois volte.',
    safetyNotes: 'Comece com carga bem leve. Pare a descida antes de as costas começarem a arredondar.',
  },
  superman: {
    name: 'Super-homem',
    instructions: 'Deite de bruços com os braços estendidos à frente. Tire um pouco do chão os braços, o peito e as pernas, pause e desça devagar.',
    safetyNotes: 'Suba só um pouco e mantenha o pescoço alongado. Não force o arco.',
  },
  reverse_hyper: {
    name: 'Hiperextensão reversa',
    instructions: 'Deite de bruços no aparelho de hiperextensão reversa com o quadril na borda e segure as manoplas. Eleve as pernas para trás até a altura do quadril e desça com controle.',
    safetyNotes: 'Não balance o peso. Comece leve e controle a descida.',
  },

  // ---------- Ombros ----------
  arnold_press: {
    name: 'Desenvolvimento Arnold',
    instructions: 'Sente com os halteres à frente dos ombros e as palmas voltadas para você. Empurre para cima girando as palmas para a frente e desfaça o giro na descida.',
    safetyNotes: 'Mantenha as costas apoiadas no banco e não trave os cotovelos com força.',
  },
  front_raise: {
    name: 'Elevação frontal com halteres',
    instructions: 'Fique em pé com um halter em cada mão à frente das coxas. Eleve os braços à frente até a altura dos ombros, com os cotovelos levemente flexionados, e desça devagar.',
    safetyNotes: 'Não balance o corpo para subir o peso. Pare na altura dos ombros.',
  },
  cable_front_raise: {
    name: 'Elevação frontal na polia',
    instructions: 'Fique de costas para a polia baixa com a manopla entre as pernas, ou segure uma barra. Eleve o braço à frente até a altura do ombro e desça devagar.',
    safetyNotes: 'Mantenha o abdômen contraído e evite inclinar o corpo para trás ao subir o braço.',
  },
  machine_shoulder_press: {
    name: 'Desenvolvimento na máquina',
    instructions: 'Sente com as costas no encosto e as manoplas na altura dos ombros. Empurre para cima até os braços ficarem quase estendidos e desça devagar.',
    safetyNotes: 'Ajuste o banco para que as manoplas comecem na altura dos ombros. Não arqueie as costas.',
  },
  landmine_press: {
    name: 'Desenvolvimento landmine',
    instructions: 'Segure a ponta de uma barra landmine na altura do ombro, em pé ou ajoelhado. Empurre para cima e à frente até estender o braço e desça com controle. Faça os dois lados.',
    safetyNotes: 'Contraia o abdômen e não incline o corpo para trás. Verifique se a ponta da barra está bem presa.',
  },
  leaning_cable_lateral: {
    name: 'Elevação lateral inclinada na polia',
    instructions: 'Segure um poste fixo com uma mão e incline o corpo para o lado oposto. Com a outra mão, eleve a manopla da polia baixa para o lado até a altura do ombro e desça devagar.',
    safetyNotes: 'Segure o poste com firmeza. Use carga leve e não encolha os ombros.',
  },
  machine_lateral_raise: {
    name: 'Elevação lateral na máquina',
    instructions: 'Sente na máquina com os braços contra os apoios. Eleve os braços para os lados até a altura dos ombros, pause brevemente e desça devagar.',
    safetyNotes: 'Alinhe os ombros com o eixo da máquina. Não encolha os ombros.',
  },
  upright_row: {
    name: 'Remada alta',
    instructions: 'Segure uma barra à frente das coxas com pegada na largura dos ombros. Suba-a junto ao corpo, guiando com os cotovelos, até a parte inferior do peito e desça devagar.',
    safetyNotes: 'Não puxe acima da parte inferior do peito. Abra mais a pegada se sentir pinçamento nos ombros.',
  },
  lu_raise: {
    name: 'Elevação Lu',
    instructions: 'Segure halteres ou anilhas leves com os polegares para cima e os braços estendidos. Eleve os braços à frente e para cima, em um leve V, até acima da cabeça, e desça devagar.',
    safetyNotes: 'Use carga bem leve. Não arqueie as costas para subir os braços.',
  },
  bent_over_reverse_fly: {
    name: 'Crucifixo invertido curvado',
    instructions: 'Incline o tronco à frente com as costas retas e segure os halteres abaixo do peito. Eleve os braços para os lados com os cotovelos levemente flexionados e desça devagar.',
    safetyNotes: 'Mantenha as costas retas e o pescoço neutro. Use cargas leves.',
  },
  cable_rear_delt_fly: {
    name: 'Crucifixo invertido na polia',
    instructions: 'Coloque duas polias na altura dos ombros e cruze os cabos: o esquerdo na mão direita e o direito na mão esquerda. Puxe os braços para fora e para trás e volte devagar.',
    safetyNotes: 'Mantenha os cotovelos levemente flexionados. Não encolha os ombros nem incline o corpo para trás.',
  },
  rear_delt_row: {
    name: 'Remada para deltoide posterior',
    instructions: 'Deite de bruços em um banco inclinado com um halter em cada mão. Reme com os cotovelos abertos, na altura dos ombros, e desça devagar.',
    safetyNotes: 'Use carga leve e mantenha o peito no banco.',
  },
  pike_push_up: {
    name: 'Flexão pike',
    instructions: 'Comece em posição de flexão, aproxime os pés das mãos e eleve bem o quadril. Dobre os cotovelos para levar a cabeça em direção ao chão e empurre de volta.',
    safetyNotes: 'Desça devagar e não bata a cabeça no chão. Use uma superfície macia.',
  },

  // ---------- Ombros: manguito rotador ----------
  external_rotation: {
    name: 'Rotação externa com elástico',
    instructions: 'Prenda o elástico na altura do cotovelo e fique de lado. Com o cotovelo junto ao corpo, flexionado a 90 graus, gire o antebraço para fora e volte devagar. Faça os dois lados.',
    safetyNotes: 'Use um elástico leve. Mantenha o cotovelo colado ao corpo.',
  },
  internal_rotation: {
    name: 'Rotação interna com elástico',
    instructions: 'Prenda o elástico na altura do cotovelo e fique de lado. Com o cotovelo junto ao corpo, flexionado a 90 graus, gire o antebraço em direção ao abdômen e volte devagar.',
    safetyNotes: 'Use um elástico leve e mova-se devagar. Não deixe o cotovelo se afastar do corpo.',
  },
  cable_external_rotation: {
    name: 'Rotação externa na polia',
    instructions: 'Coloque a polia na altura do cotovelo e fique de lado. Com o cotovelo junto ao corpo, flexionado a 90 graus, gire o antebraço para fora e volte devagar. Faça os dois lados.',
    safetyNotes: 'Use a menor carga possível. Uma toalha enrolada sob o cotovelo ajuda a mantê-lo no lugar.',
  },
  side_lying_external_rotation: {
    name: 'Rotação externa deitado de lado',
    instructions: 'Deite de lado com um halter leve na mão de cima e o cotovelo junto ao corpo, flexionado a 90 graus. Gire o antebraço para cima e desça devagar.',
    safetyNotes: 'Use carga bem leve. Mantenha o cotovelo apoiado no corpo.',
  },
  band_pull_apart: {
    name: 'Abertura com elástico (pull-apart)',
    instructions: 'Segure um elástico à frente do corpo na altura dos ombros com os braços estendidos. Afaste as mãos até o elástico tocar o peito e volte devagar.',
    safetyNotes: 'Mantenha os ombros baixos e não arqueie as costas. Verifique se o elástico não está danificado.',
  },
  cuban_rotation: {
    name: 'Rotação cubana',
    instructions: 'Segure halteres leves com os braços afastados do corpo e os cotovelos a 90 graus, mãos apontando para baixo. Gire os antebraços até as mãos apontarem para cima e desça devagar.',
    safetyNotes: 'Use cargas bem leves. Mova-se devagar e pare se sentir dor.',
  },

  // ---------- Bíceps ----------
  ez_bar_curl: {
    name: 'Rosca direta com barra W',
    instructions: 'Fique em pé, ereto, segurando a barra W nas pegadas anguladas. Com os cotovelos junto ao corpo, suba a barra em direção ao peito e desça devagar.',
    safetyNotes: 'Não balance o corpo. Mantenha os cotovelos parados ao lado do corpo.',
  },
  alternating_db_curl: {
    name: 'Rosca alternada com halteres',
    instructions: 'Fique em pé com um halter em cada mão, palmas para a frente. Suba um halter enquanto o outro fica embaixo, desça devagar e troque de braço.',
    safetyNotes: 'Mantenha os braços parados. Não incline o corpo para trás para subir o peso.',
  },
  cross_body_hammer_curl: {
    name: 'Rosca martelo cruzada',
    instructions: 'Fique em pé com os halteres ao lado do corpo, palmas voltadas para dentro. Suba um halter cruzando o corpo em direção ao ombro oposto e desça devagar. Troque de braço.',
    safetyNotes: 'Evite balançar o peso. Mantenha o punho reto e o braço parado.',
  },
  incline_db_curl: {
    name: 'Rosca inclinada com halteres',
    instructions: 'Sente recostado em um banco inclinado com os braços pendendo estendidos. Suba os halteres sem mover os braços e desça até embaixo devagar.',
    safetyNotes: 'Use cargas menores que o normal. O alongamento embaixo é intenso.',
  },
  preacher_curl: {
    name: 'Rosca Scott',
    instructions: 'Sente no banco Scott com a parte de trás dos braços sobre o apoio. Suba a barra e desça devagar até os braços ficarem quase estendidos.',
    safetyNotes: 'Não solte o peso embaixo. Mantenha os cotovelos levemente flexionados.',
  },
  concentration_curl: {
    name: 'Rosca concentrada',
    instructions: 'Sente em um banco e apoie a parte de trás do braço na parte interna da coxa. Suba o halter em direção ao ombro e desça devagar. Faça os dois braços.',
    safetyNotes: 'Mantenha o braço parado e não balance o corpo.',
  },
  bayesian_curl: {
    name: 'Rosca bayesiana na polia',
    instructions: 'Fique de costas para a polia baixa com a manopla em uma mão e o braço um pouco atrás do corpo. Suba a manopla e desça devagar. Faça os dois braços.',
    safetyNotes: 'Mantenha o cotovelo parado. Use uma carga que você controle na posição alongada.',
  },
  spider_curl: {
    name: 'Rosca spider',
    instructions: 'Deite de bruços em um banco inclinado com os braços pendendo estendidos. Suba os halteres, contraia no topo e desça devagar.',
    safetyNotes: 'Mantenha o peito no banco e os braços parados.',
  },
  machine_curl: {
    name: 'Rosca na máquina',
    instructions: 'Sente na máquina de rosca com os braços no apoio e os cotovelos no eixo. Suba as manoplas e desça devagar.',
    safetyNotes: 'Ajuste o banco para alinhar os cotovelos com o eixo. Não deixe o peso cair.',
  },
  zottman_curl: {
    name: 'Rosca Zottman',
    instructions: 'Suba os halteres com as palmas para cima. No topo, gire as palmas para baixo e desça os pesos devagar com as palmas para baixo.',
    safetyNotes: 'Use carga menor, pois a descida é mais difícil. Mantenha os cotovelos parados.',
  },
  band_curl: {
    name: 'Rosca com elástico',
    instructions: 'Pise no meio do elástico e segure as pontas com as palmas para a frente. Com os cotovelos junto ao corpo, suba as mãos e desça devagar.',
    safetyNotes: 'Mantenha o elástico bem preso sob os pés. Verifique se ele não tem rachaduras.',
  },

  // ---------- Tríceps ----------
  rope_pushdown: {
    name: 'Tríceps corda',
    instructions: 'Segure a corda na polia alta com os cotovelos junto ao corpo. Empurre a corda para baixo, afaste as pontas no final e deixe subir devagar.',
    safetyNotes: 'Mantenha os cotovelos parados e não se debruce sobre a corda.',
  },
  straight_bar_pushdown: {
    name: 'Tríceps na polia com barra reta',
    instructions: 'Segure uma barra reta na polia alta com as palmas para baixo e os cotovelos junto ao corpo. Empurre até estender os braços e deixe subir devagar.',
    safetyNotes: 'Não use o peso do corpo para empurrar. Mantenha os punhos retos.',
  },
  reverse_grip_pushdown: {
    name: 'Tríceps na polia com pegada invertida',
    instructions: 'Segure uma barra na polia alta com as palmas para cima e os cotovelos junto ao corpo. Empurre até estender os braços e deixe subir devagar.',
    safetyNotes: 'Use carga menor que no tríceps na polia normal. Mantenha os punhos firmes.',
  },
  single_arm_cable_ext: {
    name: 'Tríceps unilateral na polia',
    instructions: 'Segure uma manopla simples na polia alta com uma mão e o cotovelo junto ao corpo. Estenda o braço para baixo e deixe dobrar devagar. Faça os dois braços.',
    safetyNotes: 'Mantenha o cotovelo parado. Não gire o corpo para mover o peso.',
  },
  lying_triceps_ext: {
    name: 'Tríceps testa com halteres',
    instructions: 'Deite no banco com os halteres acima do peito e as palmas voltadas uma para a outra. Dobre os cotovelos para descer os pesos ao lado da cabeça e estenda os braços de volta.',
    safetyNotes: 'Mantenha os cotovelos apontando para cima. Desça devagar para os pesos ficarem longe do rosto.',
  },
  db_overhead_ext: {
    name: 'Tríceps francês com halter',
    instructions: 'Sentado ou em pé, segure um halter acima da cabeça com as duas mãos. Dobre os cotovelos para descê-lo atrás da cabeça e estenda os braços de volta.',
    safetyNotes: 'Mantenha os cotovelos perto da cabeça e não arqueie as costas.',
  },
  triceps_kickback: {
    name: 'Tríceps coice',
    instructions: 'Incline o tronco à frente com as costas retas e o braço junto ao corpo. Estenda o cotovelo para levar o halter para trás e dobre devagar.',
    safetyNotes: 'Use carga leve. Não balance o braço para mover o halter.',
  },
  bench_dip: {
    name: 'Tríceps banco',
    instructions: 'Sente na borda de um banco com as mãos ao lado do quadril e deslize para a frente. Dobre os cotovelos para descer o quadril e empurre de volta.',
    safetyNotes: 'Desça só até os braços ficarem paralelos ao chão. Mantenha as costas perto do banco.',
  },
  band_triceps_ext: {
    name: 'Extensão de tríceps com elástico',
    instructions: 'Prenda o elástico no alto ou segure-o acima da cabeça com uma mão atrás das costas. Com os cotovelos parados, estenda os braços contra o elástico e volte devagar.',
    safetyNotes: 'Verifique se a ancoragem está firme. Confira se o elástico não tem rachaduras.',
  },

  // ---------- Antebraços ----------
  wrist_curl: {
    name: 'Rosca de punho',
    instructions: 'Sente e apoie os antebraços nas coxas ou em um banco, palmas para cima, com os punhos para fora da borda. Suba os halteres flexionando os punhos e desça devagar.',
    safetyNotes: 'Use cargas leves e amplitude completa e lenta.',
  },
  reverse_wrist_curl: {
    name: 'Rosca de punho invertida',
    instructions: 'Sente e apoie os antebraços nas coxas ou em um banco, palmas para baixo, com os punhos para fora da borda. Suba o dorso das mãos e desça devagar.',
    safetyNotes: 'Use cargas bem leves e mova-se devagar. Pare se os punhos doerem.',
  },
  reverse_curl: {
    name: 'Rosca inversa',
    instructions: 'Segure uma barra com as palmas para baixo, na largura dos ombros. Com os cotovelos junto ao corpo, suba a barra e desça devagar.',
    safetyNotes: 'Use carga menor que na rosca normal. Mantenha os punhos retos.',
  },
  plate_pinch: {
    name: 'Pinça com anilhas',
    instructions: 'Segure duas anilhas juntas em pinça, com os lados lisos para fora, entre os dedos e o polegar. Fique ereto e segure-as ao lado do corpo. Registre os segundos que aguentar.',
    safetyNotes: 'Segure as anilhas baixas e mantenha os pés afastados caso escorreguem.',
  },
  dead_hang: {
    name: 'Suspensão na barra',
    instructions: 'Segure a barra fixa na largura dos ombros e fique pendurado com os braços estendidos e os pés fora do chão. Mantenha o corpo parado e respire com calma. Registre os segundos que aguentar.',
    safetyNotes: 'Desça com controle; não se solte de uma vez. Pare se os ombros doerem.',
  },
  wrist_roller: {
    name: 'Rolo de punho',
    instructions: 'Segure o rolo à sua frente com os braços estendidos. Gire-o com os punhos para enrolar a corda e subir o peso, depois desenrole devagar para descer.',
    safetyNotes: 'Comece com carga leve. Mantenha o peso longe dos pés.',
  },
  finger_curl: {
    name: 'Rosca de dedos com barra',
    instructions: 'Segure uma barra com as palmas para cima, sentado ou em pé. Deixe a barra rolar até a ponta dos dedos e flexione-os para trazê-la de volta às palmas.',
    safetyNotes: 'Use carga leve e segure com firmeza para a barra não escapar.',
  },
  grip_squeeze: {
    name: 'Aperto de mão (hand grip)',
    instructions: 'Segure um hand grip ou bolinha antiestresse em uma mão. Aperte o mais forte que puder, segure por um momento e abra a mão devagar. Faça as duas mãos.',
    safetyNotes: 'Escolha um hand grip que você consiga fechar por completo. Pare se os dedos ou o punho doerem.',
  },
};
