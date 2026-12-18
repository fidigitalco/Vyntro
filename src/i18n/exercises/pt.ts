import type { ExerciseTextMap } from './types';
import { exercisesMoreA_pt } from './more/pt-a';
import { exercisesMoreB_pt } from './more/pt-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- Peito ----------
  bench_press: {
    name: 'Supino reto com barra',
    instructions: 'Deite no banco com os olhos sob a barra. Segure um pouco mais aberto que os ombros, com as escápulas retraídas. Desça a barra com controle até o meio do peito e empurre para cima e levemente para trás.',
    safetyNotes: 'Use um ajudante ou travas de segurança ao treinar perto da falha. Mantenha os pés firmes no chão e não quique a barra no peito.',
  },
  incline_db_press: {
    name: 'Supino inclinado com halteres',
    instructions: 'Ajuste o banco a cerca de 30°. Empurre os halteres acima da parte superior do peito e desça-os ao lado do peito com os cotovelos levemente fechados.',
    safetyNotes: 'Traga os halteres para o peito antes de deitar e antes de sentar.',
  },
  db_bench_press: {
    name: 'Supino reto com halteres',
    instructions: 'Deite no banco reto com os halteres acima do peito. Desça com controle até sentir alongar o peito e empurre de volta.',
    safetyNotes: 'Controle a posição de baixo; não deixe os cotovelos caírem muito abaixo do banco.',
  },
  incline_bench_press: {
    name: 'Supino inclinado com barra',
    instructions: 'No banco inclinado, desça a barra até a parte superior do peito e empurre de volta acima dos ombros.',
    safetyNotes: 'Use travas de segurança ou um ajudante perto da falha.',
  },
  machine_chest_press: {
    name: 'Supino na máquina',
    instructions: 'Ajuste o banco para que as manoplas fiquem na altura do meio do peito. Empurre à frente até os braços ficarem quase estendidos e volte devagar.',
    safetyNotes: 'Mantenha as costas apoiadas no encosto o tempo todo.',
  },
  cable_fly: {
    name: 'Crucifixo na polia',
    instructions: 'Com os cotovelos levemente flexionados, junte as manoplas à frente do peito em um arco amplo e abra de volta com controle.',
    safetyNotes: 'Mantenha o ângulo dos cotovelos fixo; não transforme em um supino.',
  },
  push_up: {
    name: 'Flexão de braço',
    instructions: 'Mãos um pouco mais abertas que os ombros, corpo em linha reta. Desça o peito em direção ao chão e empurre de volta.',
    safetyNotes: 'Apoie as mãos em um lugar mais alto para facilitar. Não deixe o quadril cair.',
  },
  dip: {
    name: 'Mergulho nas paralelas',
    instructions: 'Sustente-se nas barras paralelas, incline-se um pouco à frente e desça até os ombros ficarem logo abaixo dos cotovelos; depois empurre para cima.',
    safetyNotes: 'Desça só até onde for confortável para os ombros.',
  },
  assisted_dip: {
    name: 'Mergulho assistido (máquina)',
    instructions: 'Ajoelhe-se no apoio de assistência e faça o mergulho. Mais assistência deixa o exercício mais fácil.',
    safetyNotes: 'Suba e desça do apoio com cuidado.',
  },
  // ---------- Costas ----------
  deadlift: {
    name: 'Levantamento terra',
    instructions: 'Barra sobre o meio do pé. Incline o quadril para segurá-la, contraia o abdômen e empurre o chão mantendo a barra perto do corpo. Fique ereto e desça com controle.',
    safetyNotes: 'Mantenha a coluna neutra e a barra perto do corpo. Aprenda o movimento primeiro com cargas leves.',
  },
  barbell_row: {
    name: 'Remada curvada com barra',
    instructions: 'Incline o tronco à frente com as costas retas. Puxe a barra em direção às costelas de baixo contraindo as escápulas e desça com controle.',
    safetyNotes: 'Mantenha o ângulo do tronco estável; não dê trancos para subir o peso.',
  },
  db_row: {
    name: 'Remada unilateral com halter',
    instructions: 'Apoie-se em um banco. Puxe o halter em direção ao quadril e desça até o braço ficar estendido.',
    safetyNotes: 'Mantenha as costas retas e evite girar o tronco.',
  },
  lat_pulldown: {
    name: 'Puxada na frente',
    instructions: 'Segure a barra um pouco mais aberto que os ombros. Puxe até a parte superior do peito levando os cotovelos para baixo e volte devagar.',
    safetyNotes: 'Não incline muito para trás nem puxe atrás da nuca.',
  },
  pull_up: {
    name: 'Barra fixa',
    instructions: 'Pendure-se com pegada pronada. Puxe até o queixo passar a barra e desça com controle até estender totalmente.',
    safetyNotes: 'Use a versão assistida ou elásticos se ainda não consegue fazer repetições completas.',
  },
  assisted_pull_up: {
    name: 'Barra fixa assistida (máquina)',
    instructions: 'Ajoelhe-se ou fique em pé na plataforma de assistência e faça a barra. Mais assistência deixa o exercício mais fácil.',
    safetyNotes: 'Suba e desça da plataforma com cuidado.',
  },
  seated_cable_row: {
    name: 'Remada sentada na polia',
    instructions: 'Sente-se ereto, puxe a manopla até o abdômen contraindo as escápulas e deixe os braços estenderem totalmente.',
    safetyNotes: 'Mantenha o tronco quase parado; evite balançar.',
  },
  chest_supported_row: {
    name: 'Remada com apoio no peito',
    instructions: 'Com o peito apoiado no encosto, puxe as manoplas para trás até os cotovelos passarem do tronco e volte devagar.',
    safetyNotes: 'Mantenha o peito em contato com o encosto.',
  },
  inverted_row: {
    name: 'Remada invertida',
    instructions: 'Fique pendurado sob uma barra ou argolas com o corpo reto. Puxe o peito até a barra e desça com controle.',
    safetyNotes: 'Flexione os joelhos para facilitar.',
  },
  // ---------- Ombros ----------
  overhead_press: {
    name: 'Desenvolvimento em pé com barra',
    instructions: 'Em pé, barra na frente dos ombros. Contraia o abdômen e empurre acima da cabeça, levando a cabeça um pouco para trás para a barra passar; depois desça.',
    safetyNotes: 'Evite arquear demais a lombar; contraia os glúteos.',
  },
  db_shoulder_press: {
    name: 'Desenvolvimento com halteres',
    instructions: 'Sentado ou em pé, empurre os halteres da altura dos ombros até acima da cabeça e desça com controle.',
    safetyNotes: 'Use um banco com encosto se você tende a arquear as costas.',
  },
  lateral_raise: {
    name: 'Elevação lateral com halteres',
    instructions: 'Com os cotovelos levemente flexionados, eleve os halteres para os lados até mais ou menos a altura dos ombros e desça devagar.',
    safetyNotes: 'Use pesos leves; evite balançar.',
  },
  cable_lateral_raise: {
    name: 'Elevação lateral na polia',
    instructions: 'De lado para uma polia baixa, eleve a manopla para o lado até a altura do ombro e desça devagar.',
    safetyNotes: 'Mantenha o movimento suave e controlado.',
  },
  face_pull: {
    name: 'Face pull',
    instructions: 'Com uma corda na altura do rosto, puxe em direção ao rosto abrindo a corda e girando as mãos para trás.',
    safetyNotes: 'Use cargas moderadas e mantenha os ombros baixos.',
  },
  rear_delt_fly: {
    name: 'Crucifixo invertido na máquina',
    instructions: 'De frente para o encosto, leve as manoplas para trás em um arco amplo, guiando com os cotovelos, e volte devagar.',
    safetyNotes: 'Mantenha o peito apoiado no encosto.',
  },
  // ---------- Bíceps ----------
  barbell_curl: {
    name: 'Rosca direta com barra',
    instructions: 'Com os cotovelos junto ao corpo, suba a barra em direção aos ombros e desça por completo.',
    safetyNotes: 'Evite balançar o tronco para levantar o peso.',
  },
  db_curl: {
    name: 'Rosca com halteres',
    instructions: 'Suba os halteres girando as palmas para cima e desça com controle até a extensão total.',
    safetyNotes: 'Mantenha os cotovelos perto do corpo.',
  },
  hammer_curl: {
    name: 'Rosca martelo',
    instructions: 'Com as palmas voltadas uma para a outra, suba os halteres e desça devagar.',
    safetyNotes: 'Evite balançar.',
  },
  cable_curl: {
    name: 'Rosca na polia',
    instructions: 'De frente para uma polia baixa, suba a barra ou manopla e desça devagar.',
    safetyNotes: 'Mantenha os cotovelos parados.',
  },
  // ---------- Tríceps ----------
  triceps_pushdown: {
    name: 'Tríceps na polia',
    instructions: 'Com os cotovelos junto ao corpo, empurre a barra ou corda para baixo até estender os braços e volte devagar.',
    safetyNotes: 'Mantenha os cotovelos fixos; não se debruce sobre o peso.',
  },
  overhead_triceps_ext: {
    name: 'Tríceps francês na polia',
    instructions: 'De costas para a polia, estenda os braços acima da cabeça a partir dos cotovelos flexionados e volte devagar.',
    safetyNotes: 'Use uma base com um pé à frente para ter equilíbrio.',
  },
  skull_crusher: {
    name: 'Tríceps testa com barra W',
    instructions: 'Deitado no banco, desça a barra em direção à testa ou atrás da cabeça flexionando os cotovelos e depois estenda.',
    safetyNotes: 'Use cargas moderadas e controle a descida.',
  },
  close_grip_bench: {
    name: 'Supino fechado',
    instructions: 'Supino com as mãos mais ou menos na largura dos ombros, mantendo os cotovelos mais perto do corpo.',
    safetyNotes: 'Use um ajudante ou travas de segurança perto da falha.',
  },
  // ---------- Quadríceps ----------
  back_squat: {
    name: 'Agachamento livre com barra',
    instructions: 'Barra na parte superior das costas, pés mais ou menos na largura dos ombros. Contraia o abdômen, sente entre os quadris até uma profundidade confortável e levante.',
    safetyNotes: 'Agache dentro de um rack com as barras de segurança logo abaixo da sua posição mais baixa.',
  },
  front_squat: {
    name: 'Agachamento frontal',
    instructions: 'Barra apoiada na frente dos ombros, cotovelos altos. Agache mantendo o tronco ereto e levante.',
    safetyNotes: 'Use barras de segurança. Solte a barra para a frente se perder a posição.',
  },
  goblet_squat: {
    name: 'Agachamento goblet',
    instructions: 'Segure um halter junto ao peito. Agache entre os joelhos com o tronco ereto e levante.',
    safetyNotes: 'Mantenha os calcanhares no chão.',
  },
  leg_press: {
    name: 'Leg press',
    instructions: 'Pés na plataforma na largura dos ombros. Desça até os joelhos ficarem bem flexionados sem a lombar descolar e empurre.',
    safetyNotes: 'Não trave os joelhos com força em cima; mantenha a lombar apoiada no encosto.',
  },
  hack_squat: {
    name: 'Agachamento hack (máquina)',
    instructions: 'Costas apoiadas no encosto, agache até uma profundidade confortável e empurre de volta.',
    safetyNotes: 'Acione as travas de segurança antes de sair.',
  },
  leg_extension: {
    name: 'Cadeira extensora',
    instructions: 'Estenda os joelhos até as pernas ficarem retas, pause rapidamente e desça devagar.',
    safetyNotes: 'Alinhe o joelho com o eixo de rotação da máquina.',
  },
  bulgarian_split_squat: {
    name: 'Agachamento búlgaro',
    instructions: 'Pé de trás apoiado em um banco, desça o joelho de trás em direção ao chão e suba empurrando com o pé da frente.',
    safetyNotes: 'Comece só com o peso do corpo para achar o equilíbrio.',
  },
  walking_lunge: {
    name: 'Avanço caminhando',
    instructions: 'Dê um passo à frente e desça o joelho de trás em direção ao chão; depois avance para a próxima repetição.',
    safetyNotes: 'Garanta que o caminho esteja livre.',
  },
  bodyweight_squat: {
    name: 'Agachamento livre (peso corporal)',
    instructions: 'Pés na largura dos ombros, sente entre os quadris e levante de volta.',
    safetyNotes: 'Segure em um apoio se tiver dificuldade de equilíbrio.',
  },
  // ---------- Posteriores ----------
  romanian_deadlift: {
    name: 'Stiff (levantamento terra romeno)',
    instructions: 'Joelhos levemente flexionados, leve o quadril para trás e desça a barra rente às pernas até sentir alongar os posteriores; depois suba.',
    safetyNotes: 'Mantenha a coluna neutra; desça só até onde conseguir sem curvar as costas.',
  },
  db_romanian_deadlift: {
    name: 'Stiff com halteres',
    instructions: 'Incline o quadril com os halteres perto das pernas até sentir alongar e volte a ficar em pé.',
    safetyNotes: 'Mantenha as costas neutras.',
  },
  lying_leg_curl: {
    name: 'Mesa flexora',
    instructions: 'Flexione levando o rolo em direção aos glúteos e desça devagar até a extensão total.',
    safetyNotes: 'Mantenha o quadril apoiado no banco.',
  },
  seated_leg_curl: {
    name: 'Cadeira flexora',
    instructions: 'Leve o rolo para baixo e para trás e volte devagar.',
    safetyNotes: 'Ajuste o apoio das coxas para ficar bem firme no assento.',
  },
  // ---------- Glúteos ----------
  hip_thrust: {
    name: 'Elevação pélvica com barra',
    instructions: 'Parte superior das costas apoiada em um banco, barra sobre o quadril. Suba o quadril até o corpo ficar reto dos ombros aos joelhos e desça.',
    safetyNotes: 'Use uma proteção na barra. Evite arquear demais no topo.',
  },
  glute_bridge: {
    name: 'Ponte de glúteos',
    instructions: 'Deitado de costas com os joelhos flexionados, suba o quadril contraindo os glúteos e desça.',
    safetyNotes: 'Faça o movimento com o quadril, não com a lombar.',
  },
  cable_kickback: {
    name: 'Coice de glúteo na polia',
    instructions: 'Com uma tornozeleira, chute a perna para trás e um pouco para cima mantendo o tronco parado.',
    safetyNotes: 'Segure na máquina para ter equilíbrio.',
  },
  hip_abduction: {
    name: 'Cadeira abdutora',
    instructions: 'Empurre os apoios para fora com os joelhos, pause e volte devagar.',
    safetyNotes: 'Use um ritmo controlado.',
  },
  // ---------- Panturrilhas ----------
  standing_calf_raise: {
    name: 'Panturrilha em pé',
    instructions: 'Com a ponta dos pés no degrau, desça os calcanhares para alongar e suba o mais alto possível.',
    safetyNotes: 'Pause embaixo em vez de quicar.',
  },
  seated_calf_raise: {
    name: 'Panturrilha sentado',
    instructions: 'Joelhos sob o apoio, desça os calcanhares e suba o mais alto que conseguir.',
    safetyNotes: 'Controle o alongamento embaixo.',
  },
  // ---------- Core ----------
  plank: {
    name: 'Prancha',
    instructions: 'Antebraços no chão, corpo reto da cabeça aos calcanhares. Segure respirando de forma constante. Registre os segundos como reps.',
    safetyNotes: 'Pare quando não conseguir mais manter o quadril alinhado.',
  },
  hanging_knee_raise: {
    name: 'Elevação de joelhos na barra',
    instructions: 'Pendure-se em uma barra e eleve os joelhos em direção ao peito, enrolando a pelve para cima; depois desça devagar.',
    safetyNotes: 'Evite balançar.',
  },
  cable_crunch: {
    name: 'Abdominal na polia',
    instructions: 'Ajoelhado, segure a corda junto à cabeça e leve as costelas em direção ao quadril; depois volte.',
    safetyNotes: 'Mova pela coluna, não pelo quadril.',
  },
  ab_wheel: {
    name: 'Rolinho abdominal',
    instructions: 'Ajoelhado, role para a frente mantendo o abdômen contraído e puxe de volta.',
    safetyNotes: 'Role só até onde conseguir sem a lombar ceder.',
  },
  kb_swing: {
    name: 'Swing com kettlebell',
    instructions: 'Incline o quadril e leve o kettlebell para trás entre as pernas; depois projete o quadril à frente para balançá-lo até a altura do peito.',
    safetyNotes: 'É uma flexão de quadril, não um agachamento nem uma elevação de braços.',
  },

  // ---------- Cardio ----------
  running: {
    name: 'Corrida',
    instructions: 'Ao ar livre ou na esteira. Corra com o tronco ereto e os ombros relaxados, pise suavemente sob o quadril e mantenha um ritmo que consiga sustentar. Registre os minutos e, se souber, a distância.',
    safetyNotes: 'Aumente o tempo e a distância aos poucos. Aqueça com alguns minutos de trote leve ou caminhada.',
  },
  incline_walk: {
    name: 'Caminhada na esteira inclinada',
    instructions: 'Defina uma inclinação e uma velocidade de caminhada acelerada. Fique ereto e balance os braços naturalmente, sem segurar nas barras.',
    safetyNotes: 'Diminua a inclinação ou a velocidade se precisar se segurar. Prenda a chave de segurança na roupa.',
  },
  cycling: {
    name: 'Bicicleta ergométrica',
    instructions: 'Ajuste o banco para que o joelho fique levemente flexionado no ponto mais baixo da pedalada. Pedale de forma suave, em cadência constante, e ajuste a resistência ao seu esforço.',
    safetyNotes: 'Banco baixo demais sobrecarrega os joelhos. Mantenha a parte superior do corpo relaxada.',
  },
  rowing_machine: {
    name: 'Remo ergômetro',
    instructions: 'Empurre primeiro com as pernas, depois incline-se levemente para trás e puxe a pegada até as costelas inferiores. Volte na ordem inversa: braços, tronco e depois pernas.',
    safetyNotes: 'Mantenha as costas retas e não as arredonde no início da remada. A maior parte da força vem das pernas.',
  },
  elliptical: {
    name: 'Elíptico',
    instructions: 'Fique ereto, empurre e puxe as alças enquanto move os pedais numa passada suave. Aumente a resistência ou a inclinação para trabalhar mais forte.',
    safetyNotes: 'Mantenha o pé inteiro nos pedais e os joelhos levemente flexionados.',
  },
  stair_climber: {
    name: 'Simulador de escada',
    instructions: 'Suba em ritmo constante com o pé inteiro em cada degrau. Fique ereto e use as barras só para se equilibrar.',
    safetyNotes: 'Comece devagar; apoiar-se nas barras tira o trabalho das pernas.',
  },
  jump_rope: {
    name: 'Pular corda',
    instructions: 'Gire a corda com os punhos, cotovelos perto do corpo. Dê saltos pequenos e rápidos na ponta dos pés.',
    safetyNotes: 'Pule em uma superfície que amorteça e aumente o tempo aos poucos para poupar panturrilhas e canelas.',
  },
  swimming: {
    name: 'Natação',
    instructions: 'Qualquer estilo em ritmo constante. Respire de forma ritmada e mantenha o corpo alongado e perto da superfície.',
    safetyNotes: 'Nade em local seguro e supervisionado, e descanse na borda sempre que precisar.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesPt: ExerciseTextMap = { ...core, ...exercisesMoreA_pt, ...exercisesMoreB_pt };
