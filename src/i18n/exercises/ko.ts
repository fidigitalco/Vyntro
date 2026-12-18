import type { ExerciseTextMap } from './types';
import { exercisesMoreA_ko } from './more/ko-a';
import { exercisesMoreB_ko } from './more/ko-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- 가슴 ----------
  bench_press: {
    name: '바벨 벤치 프레스',
    instructions: '눈이 바벨 아래에 오도록 벤치에 누워요. 어깨보다 약간 넓게 잡고 견갑골을 뒤로 모아요. 바벨을 가슴 중앙까지 천천히 내린 뒤, 위로 그리고 약간 뒤쪽으로 밀어 올려요.',
    safetyNotes: '실패 지점에 가깝게 훈련할 때는 보조자나 안전바를 사용하세요. 발을 바닥에 단단히 고정하고 바벨을 가슴에 튕기지 마세요.',
  },
  incline_db_press: {
    name: '인클라인 덤벨 프레스',
    instructions: '벤치를 약 30°로 맞춰요. 덤벨을 윗가슴 위로 밀어 올린 뒤, 팔꿈치를 살짝 몸 쪽으로 모은 채 가슴 옆으로 내려요.',
    safetyNotes: '눕기 전과 일어나기 전에 덤벨을 가슴 쪽으로 가져오세요.',
  },
  db_bench_press: {
    name: '덤벨 벤치 프레스',
    instructions: '평평한 벤치에 누워 덤벨을 가슴 위에 둬요. 가슴이 늘어나는 느낌이 들 때까지 천천히 내린 뒤 다시 밀어 올려요.',
    safetyNotes: '가장 낮은 지점을 통제하고, 팔꿈치가 벤치보다 너무 아래로 떨어지지 않게 하세요.',
  },
  incline_bench_press: {
    name: '인클라인 바벨 벤치 프레스',
    instructions: '인클라인 벤치에서 바벨을 윗가슴까지 내린 뒤 어깨 위로 다시 밀어 올려요.',
    safetyNotes: '실패 지점에 가까울 때는 안전바나 보조자를 사용하세요.',
  },
  machine_chest_press: {
    name: '머신 체스트 프레스',
    instructions: '손잡이가 가슴 중앙 높이에 오도록 시트를 조절해요. 팔이 거의 펴질 때까지 앞으로 민 뒤 천천히 돌아와요.',
    safetyNotes: '동작 내내 등을 패드에 붙이세요.',
  },
  cable_fly: {
    name: '케이블 플라이',
    instructions: '팔꿈치를 살짝 굽힌 채 손잡이를 가슴 앞에서 크게 원을 그리며 모은 뒤, 천천히 다시 벌려요.',
    safetyNotes: '팔꿈치 각도를 고정하세요. 프레스 동작이 되지 않게 하세요.',
  },
  push_up: {
    name: '푸시업',
    instructions: '손을 어깨보다 약간 넓게 두고 몸을 일직선으로 유지해요. 가슴을 바닥 쪽으로 내린 뒤 다시 밀어 올려요.',
    safetyNotes: '손을 높은 곳에 두면 더 쉬워져요. 엉덩이가 처지지 않게 하세요.',
  },
  dip: {
    name: '딥스',
    instructions: '평행봉에 몸을 지탱하고 약간 앞으로 기울인 채 어깨가 팔꿈치보다 살짝 낮아질 때까지 내린 뒤 밀어 올려요.',
    safetyNotes: '어깨가 편안한 깊이까지만 내려가세요.',
  },
  assisted_dip: {
    name: '어시스티드 딥스 (머신)',
    instructions: '보조 패드에 무릎을 대고 딥스를 해요. 보조 무게가 클수록 쉬워져요.',
    safetyNotes: '패드에 오르고 내릴 때 조심하세요.',
  },

  // ---------- 등 ----------
  deadlift: {
    name: '데드리프트',
    instructions: '바벨을 발 중앙 위에 둬요. 엉덩이를 접어 바를 잡고 코어에 힘을 준 뒤, 바를 몸 가까이 유지하며 바닥을 밀어내듯 일어나요. 똑바로 선 뒤 천천히 내려요.',
    safetyNotes: '척추를 중립으로 유지하고 바를 몸 가까이 두세요. 먼저 가벼운 무게로 동작을 익히세요.',
  },
  barbell_row: {
    name: '바벨 로우',
    instructions: '등을 평평하게 유지하며 상체를 앞으로 숙여요. 견갑골을 모으며 바를 아래 갈비뼈 쪽으로 당긴 뒤 천천히 내려요.',
    safetyNotes: '상체 각도를 일정하게 유지하고, 반동으로 들어 올리지 마세요.',
  },
  db_row: {
    name: '원암 덤벨 로우',
    instructions: '벤치에 몸을 지탱해요. 덤벨을 엉덩이 쪽으로 당긴 뒤 팔이 펴질 때까지 내려요.',
    safetyNotes: '등을 평평하게 유지하고 상체를 비틀지 마세요.',
  },
  lat_pulldown: {
    name: '랫 풀다운',
    instructions: '바를 어깨보다 약간 넓게 잡아요. 팔꿈치를 아래로 끌어내리며 바를 윗가슴까지 당긴 뒤 천천히 돌아와요.',
    safetyNotes: '뒤로 크게 젖히거나 목 뒤로 당기지 마세요.',
  },
  pull_up: {
    name: '풀업',
    instructions: '오버핸드 그립으로 매달려요. 턱이 바를 넘을 때까지 당긴 뒤 팔이 완전히 펴질 때까지 천천히 내려요.',
    safetyNotes: '아직 완전한 반복이 어렵다면 보조 버전이나 밴드를 사용하세요.',
  },
  assisted_pull_up: {
    name: '어시스티드 풀업 (머신)',
    instructions: '보조 발판에 무릎을 대거나 서서 풀업을 해요. 보조 무게가 클수록 쉬워져요.',
    safetyNotes: '발판에 오르고 내릴 때 조심하세요.',
  },
  seated_cable_row: {
    name: '시티드 케이블 로우',
    instructions: '똑바로 앉아 견갑골을 모으며 손잡이를 배 쪽으로 당긴 뒤, 팔을 완전히 펴요.',
    safetyNotes: '상체를 최대한 고정하고 흔들지 마세요.',
  },
  chest_supported_row: {
    name: '체스트 서포티드 로우',
    instructions: '가슴을 패드에 대고 팔꿈치가 몸통을 지날 때까지 손잡이를 뒤로 당긴 뒤 천천히 돌아와요.',
    safetyNotes: '가슴이 패드에서 떨어지지 않게 하세요.',
  },
  inverted_row: {
    name: '인버티드 로우',
    instructions: '몸을 곧게 편 채 바나 링 아래에 매달려요. 가슴을 바 쪽으로 당긴 뒤 천천히 내려요.',
    safetyNotes: '무릎을 굽히면 더 쉬워져요.',
  },

  // ---------- 어깨 ----------
  overhead_press: {
    name: '오버헤드 프레스',
    instructions: '서서 바를 어깨 앞쪽에 둬요. 코어에 힘을 주고 머리 위로 밀어 올리며, 바가 지나가도록 머리를 살짝 뒤로 뺀 뒤 내려요.',
    safetyNotes: '허리를 과하게 젖히지 말고 엉덩이에 힘을 주세요.',
  },
  db_shoulder_press: {
    name: '덤벨 숄더 프레스',
    instructions: '앉거나 선 자세에서 덤벨을 어깨 높이에서 머리 위로 밀어 올린 뒤 천천히 내려요.',
    safetyNotes: '허리가 젖혀지는 편이라면 등받이가 있는 벤치를 사용하세요.',
  },
  lateral_raise: {
    name: '덤벨 레터럴 레이즈',
    instructions: '팔꿈치를 살짝 굽힌 채 덤벨을 옆으로 어깨 높이까지 들어 올린 뒤 천천히 내려요.',
    safetyNotes: '가벼운 무게를 사용하고 반동을 쓰지 마세요.',
  },
  cable_lateral_raise: {
    name: '케이블 레터럴 레이즈',
    instructions: '낮은 도르래 옆에 서서 손잡이를 옆으로 어깨 높이까지 들어 올린 뒤 천천히 내려요.',
    safetyNotes: '부드럽고 통제된 동작을 유지하세요.',
  },
  face_pull: {
    name: '페이스 풀',
    instructions: '얼굴 높이의 로프를 잡고 로프를 벌리며 손을 뒤로 돌리면서 얼굴 쪽으로 당겨요.',
    safetyNotes: '적당한 무게를 사용하고 어깨를 내린 상태로 유지하세요.',
  },
  rear_delt_fly: {
    name: '리버스 펙덱',
    instructions: '패드를 마주 보고 앉아 팔꿈치가 이끌듯 손잡이를 뒤로 크게 원을 그리며 벌린 뒤 천천히 돌아와요.',
    safetyNotes: '가슴을 패드에 붙이세요.',
  },

  // ---------- 이두 ----------
  barbell_curl: {
    name: '바벨 컬',
    instructions: '팔꿈치를 옆구리에 붙이고 바를 어깨 쪽으로 감아올린 뒤 끝까지 내려요.',
    safetyNotes: '상체 반동으로 들어 올리지 마세요.',
  },
  db_curl: {
    name: '덤벨 컬',
    instructions: '손바닥이 위를 향하도록 돌리며 덤벨을 감아올린 뒤, 팔이 완전히 펴질 때까지 천천히 내려요.',
    safetyNotes: '팔꿈치를 몸 가까이 두세요.',
  },
  hammer_curl: {
    name: '해머 컬',
    instructions: '손바닥이 서로 마주 보게 덤벨을 감아올린 뒤 천천히 내려요.',
    safetyNotes: '반동을 쓰지 마세요.',
  },
  cable_curl: {
    name: '케이블 컬',
    instructions: '낮은 도르래를 마주 보고 바나 손잡이를 감아올린 뒤 천천히 내려요.',
    safetyNotes: '팔꿈치를 고정하세요.',
  },

  // ---------- 삼두 ----------
  triceps_pushdown: {
    name: '트라이셉스 푸시다운',
    instructions: '팔꿈치를 옆구리에 붙이고 팔이 펴질 때까지 바나 로프를 아래로 민 뒤 천천히 돌아와요.',
    safetyNotes: '팔꿈치를 고정하고 몸을 무게 쪽으로 숙이지 마세요.',
  },
  overhead_triceps_ext: {
    name: '오버헤드 케이블 트라이셉스 익스텐션',
    instructions: '도르래를 등지고 서서 팔꿈치를 굽힌 자세에서 머리 위로 팔을 편 뒤 천천히 돌아와요.',
    safetyNotes: '균형을 위해 다리를 앞뒤로 벌리고 서세요.',
  },
  skull_crusher: {
    name: 'EZ바 스컬 크러셔',
    instructions: '벤치에 누워 팔꿈치를 굽히며 바를 이마 쪽이나 머리 뒤로 내린 뒤 팔을 펴요.',
    safetyNotes: '적당한 무게를 사용하고 내리는 구간을 통제하세요.',
  },
  close_grip_bench: {
    name: '클로즈 그립 벤치 프레스',
    instructions: '손을 어깨너비 정도로 잡고 팔꿈치를 몸 가까이 붙인 채 벤치 프레스를 해요.',
    safetyNotes: '실패 지점 근처에서는 보조자나 안전바를 사용하세요.',
  },

  // ---------- 대퇴사두 ----------
  back_squat: {
    name: '바벨 백 스쿼트',
    instructions: '바를 등 위쪽에 얹고 발을 어깨너비 정도로 벌려요. 코어에 힘을 주고 엉덩이 사이로 앉듯 편안한 깊이까지 내려간 뒤 일어나요.',
    safetyNotes: '안전바를 가장 낮은 지점 바로 아래에 맞춘 랙 안에서 스쿼트하세요.',
  },
  front_squat: {
    name: '프론트 스쿼트',
    instructions: '바를 어깨 앞쪽에 얹고 팔꿈치를 높게 들어요. 상체를 세운 채 앉았다가 일어나요.',
    safetyNotes: '안전바를 사용하세요. 자세가 무너지면 바를 앞으로 떨어뜨리세요.',
  },
  goblet_squat: {
    name: '고블릿 스쿼트',
    instructions: '덤벨을 가슴 앞에 들어요. 상체를 세운 채 무릎 사이로 앉았다가 일어나요.',
    safetyNotes: '뒤꿈치를 바닥에 붙이세요.',
  },
  leg_press: {
    name: '레그 프레스',
    instructions: '발판에 발을 어깨너비로 둬요. 허리가 뜨지 않는 선에서 무릎을 충분히 굽혀 내린 뒤 밀어요.',
    safetyNotes: '위에서 무릎을 강하게 잠그지 말고, 허리를 패드에 붙이세요.',
  },
  hack_squat: {
    name: '핵 스쿼트 (머신)',
    instructions: '등을 패드에 대고 편안한 깊이까지 앉은 뒤 다시 밀어 올려요.',
    safetyNotes: '내리기 전에 안전 손잡이를 걸어 두세요.',
  },
  leg_extension: {
    name: '레그 익스텐션',
    instructions: '다리가 펴질 때까지 무릎을 펴고 잠시 멈춘 뒤 천천히 내려요.',
    safetyNotes: '무릎을 기계의 회전축에 맞추세요.',
  },
  bulgarian_split_squat: {
    name: '불가리안 스플릿 스쿼트',
    instructions: '뒷발을 벤치에 올리고 뒷무릎을 바닥 쪽으로 내린 뒤 앞발로 밀어 올라와요.',
    safetyNotes: '균형을 잡기 위해 맨몸으로 시작하세요.',
  },
  walking_lunge: {
    name: '워킹 런지',
    instructions: '앞으로 한 걸음 내디디며 뒷무릎을 바닥 쪽으로 내린 뒤, 다음 걸음으로 이어가요.',
    safetyNotes: '앞에 장애물이 없는지 확인하세요.',
  },
  bodyweight_squat: {
    name: '맨몸 스쿼트',
    instructions: '발을 어깨너비로 벌리고 엉덩이 사이로 앉았다가 다시 일어나요.',
    safetyNotes: '균형이 불안하면 지지물을 잡으세요.',
  },

  // ---------- 햄스트링 ----------
  romanian_deadlift: {
    name: '루마니안 데드리프트',
    instructions: '무릎을 살짝 굽히고 엉덩이를 뒤로 빼며 햄스트링이 늘어나는 느낌이 들 때까지 바를 다리를 따라 내린 뒤 일어나요.',
    safetyNotes: '척추를 중립으로 유지하고, 등이 말리지 않는 곳까지만 내려가세요.',
  },
  db_romanian_deadlift: {
    name: '덤벨 루마니안 데드리프트',
    instructions: '덤벨을 다리 가까이 두고 늘어나는 느낌이 들 때까지 엉덩이를 접은 뒤 다시 일어서요.',
    safetyNotes: '등을 중립으로 유지하세요.',
  },
  lying_leg_curl: {
    name: '라잉 레그 컬',
    instructions: '패드를 엉덩이 쪽으로 당긴 뒤 다리가 펴질 때까지 천천히 내려요.',
    safetyNotes: '엉덩이를 패드에 붙이세요.',
  },
  seated_leg_curl: {
    name: '시티드 레그 컬',
    instructions: '패드를 아래와 뒤로 당긴 뒤 천천히 돌아와요.',
    safetyNotes: '허벅지 패드를 조절해 단단히 앉아 있도록 하세요.',
  },

  // ---------- 둔근 ----------
  hip_thrust: {
    name: '바벨 힙 스러스트',
    instructions: '등 위쪽을 벤치에 대고 바를 골반 위에 올려요. 어깨부터 무릎까지 일직선이 될 때까지 엉덩이를 들어 올린 뒤 내려요.',
    safetyNotes: '바에 패드를 감으세요. 위에서 허리를 과하게 젖히지 마세요.',
  },
  glute_bridge: {
    name: '글루트 브리지',
    instructions: '무릎을 굽히고 누워 엉덩이를 들어 올리며 둔근을 조인 뒤 내려요.',
    safetyNotes: '허리가 아니라 엉덩이로 움직이세요.',
  },
  cable_kickback: {
    name: '케이블 글루트 킥백',
    instructions: '발목 스트랩을 차고 상체를 고정한 채 다리를 뒤로, 약간 위로 차올려요.',
    safetyNotes: '균형을 위해 기계를 잡으세요.',
  },
  hip_abduction: {
    name: '힙 어브덕션 (머신)',
    instructions: '무릎으로 패드를 바깥쪽으로 밀고 잠시 멈춘 뒤 천천히 돌아와요.',
    safetyNotes: '일정한 속도로 통제하세요.',
  },

  // ---------- 종아리 ----------
  standing_calf_raise: {
    name: '스탠딩 카프 레이즈',
    instructions: '발 앞꿈치를 발판에 올리고 뒤꿈치를 내려 늘린 뒤 최대한 높이 올라가요.',
    safetyNotes: '아래에서 튕기지 말고 잠시 멈추세요.',
  },
  seated_calf_raise: {
    name: '시티드 카프 레이즈',
    instructions: '무릎을 패드 아래에 두고 뒤꿈치를 내렸다가 최대한 높이 올려요.',
    safetyNotes: '아래에서 늘어나는 구간을 통제하세요.',
  },

  // ---------- 코어 ----------
  plank: {
    name: '플랭크',
    instructions: '팔뚝을 바닥에 대고 머리부터 발뒤꿈치까지 일직선을 유지해요. 일정하게 호흡하며 버텨요. 초를 반복 수로 기록하세요.',
    safetyNotes: '엉덩이를 수평으로 유지할 수 없으면 멈추세요.',
  },
  hanging_knee_raise: {
    name: '행잉 니 레이즈',
    instructions: '바에 매달려 골반을 말아 올리며 무릎을 가슴 쪽으로 들어 올린 뒤 천천히 내려요.',
    safetyNotes: '몸이 흔들리지 않게 하세요.',
  },
  cable_crunch: {
    name: '케이블 크런치',
    instructions: '무릎을 꿇고 로프를 머리 옆에 잡은 채 갈비뼈를 골반 쪽으로 말아 내린 뒤 돌아와요.',
    safetyNotes: '엉덩이가 아니라 척추를 말아서 움직이세요.',
  },
  ab_wheel: {
    name: '앱 롤아웃',
    instructions: '무릎을 꿇은 자세에서 코어에 힘을 준 채 앞으로 굴려 나간 뒤 다시 당겨 와요.',
    safetyNotes: '허리가 처지지 않는 곳까지만 굴려 나가세요.',
  },
  kb_swing: {
    name: '케틀벨 스윙',
    instructions: '엉덩이를 접으며 케틀벨을 다리 사이로 뒤로 보낸 뒤, 엉덩이를 힘차게 앞으로 밀어 가슴 높이까지 스윙해요.',
    safetyNotes: '스쿼트나 팔 들기가 아니라 힙 힌지 동작이에요.',
  },

  // ---------- 유산소 ----------
  running: {
    name: '러닝',
    instructions: '야외나 트레드밀에서 해요. 상체를 곧게 세우고 어깨에 힘을 뺀 채, 엉덩이 바로 아래로 부드럽게 착지하며 유지할 수 있는 페이스로 달려요. 시간(분)과, 알고 있다면 거리도 기록하세요.',
    safetyNotes: '시간과 거리는 점진적으로 늘리세요. 몇 분간 가볍게 조깅하거나 걸으며 워밍업하세요.',
  },
  incline_walk: {
    name: '트레드밀 인클라인 워킹',
    instructions: '경사와 빠르게 걷는 속도를 설정해요. 상체를 곧게 세우고 손잡이를 잡지 않은 채 팔을 자연스럽게 흔들어요.',
    safetyNotes: '손잡이를 잡아야 한다면 경사나 속도를 낮추세요. 안전 키를 옷에 꽂아 두세요.',
  },
  cycling: {
    name: '실내 자전거',
    instructions: '페달이 가장 아래에 있을 때 무릎이 살짝 굽혀지도록 안장을 맞춰요. 일정한 케이던스로 부드럽게 페달을 밟고, 강도에 맞게 저항을 조절해요.',
    safetyNotes: '안장이 너무 낮으면 무릎에 부담이 가요. 상체는 힘을 빼세요.',
  },
  rowing_machine: {
    name: '로잉 머신',
    instructions: '먼저 다리로 밀고, 상체를 살짝 뒤로 기울이며 손잡이를 아래쪽 갈비뼈 쪽으로 당겨요. 돌아갈 때는 반대 순서로 팔, 상체, 다리 순으로 움직여요.',
    safetyNotes: '등을 곧게 펴고 시작 자세에서 등이 굽지 않게 하세요. 힘의 대부분은 다리에서 나와요.',
  },
  elliptical: {
    name: '일립티컬',
    instructions: '곧게 서서 손잡이를 밀고 당기며 부드러운 보폭으로 페달을 움직여요. 더 힘들게 하려면 저항이나 경사를 높여요.',
    safetyNotes: '발바닥 전체를 페달에 붙이고 무릎은 살짝 굽힌 상태를 유지하세요.',
  },
  stair_climber: {
    name: '스텝밀',
    instructions: '각 계단에 발바닥 전체를 디디며 일정한 속도로 올라가요. 상체를 세우고 손잡이는 균형을 잡을 때만 사용해요.',
    safetyNotes: '천천히 시작하세요. 손잡이에 기대면 다리가 할 일이 줄어들어요.',
  },
  jump_rope: {
    name: '줄넘기',
    instructions: '팔꿈치를 몸에 가깝게 두고 손목으로 줄을 돌려요. 발 앞꿈치로 작고 빠르게 뛰어요.',
    safetyNotes: '충격을 흡수하는 바닥에서 뛰고, 종아리와 정강이를 보호하려면 시간을 천천히 늘리세요.',
  },
  swimming: {
    name: '수영',
    instructions: '어떤 영법이든 일정한 페이스로 해요. 리듬 있게 호흡하고 몸을 길게 펴서 수면 가까이 유지해요.',
    safetyNotes: '안전하고 관리자가 있는 곳에서 수영하고, 필요하면 언제든 벽에서 쉬세요.',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesKo: ExerciseTextMap = { ...core, ...exercisesMoreA_ko, ...exercisesMoreB_ko };
