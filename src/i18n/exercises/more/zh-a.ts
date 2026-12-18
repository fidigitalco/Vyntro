import type { ExerciseTextMap } from '../types';

/** 扩展动作库的中文文本，A 部分（见 src/data/exercisesMore.ts）。 */
export const exercisesMoreA_zh: ExerciseTextMap = {
  // ---------- 胸部 ----------
  decline_bench_press: {
    name: '下斜杠铃卧推',
    instructions: '躺在下斜凳上，双腿固定好。有控制地将杠铃下放到下胸部，然后推回胸部上方。',
    safetyNotes: '请使用保护者或安全杠。组间结束后慢慢坐起，以免头晕。',
  },
  decline_db_press: {
    name: '下斜哑铃卧推',
    instructions: '躺在下斜凳上，双腿固定好，双手各持一只哑铃。将哑铃下放到下胸部两侧，然后向上推起。',
    safetyNotes: '坐起前先把哑铃收到胸前。保持手腕伸直。',
  },
  db_fly: {
    name: '哑铃飞鸟',
    instructions: '平躺在卧推凳上，哑铃位于胸部上方，肘部微屈。双臂向两侧打开，直到胸部有拉伸感，然后合拢回到起始位置。',
    safetyNotes: '使用较轻的重量，手臂不要低于凳面。肘部始终保持微屈。',
  },
  incline_db_fly: {
    name: '上斜哑铃飞鸟',
    instructions: '躺在低角度的上斜凳上，哑铃位于胸部上方。肘部保持微屈，双臂以大弧线打开，然后挤压胸部合拢回到上方。',
    safetyNotes: '拉伸到舒适的位置即可。下放过深可能拉伤肩部前侧。',
  },
  high_low_cable_fly: {
    name: '高位绳索夹胸（由上至下）',
    instructions: '将两侧滑轮调到高位，站在中间，一只脚在前。肘部微屈，将把手向下拉并在髋部前方合拢，然后缓慢还原。',
    safetyNotes: '保持挺胸，不要让绳索把手臂向后拉得过远。',
  },
  low_high_cable_fly: {
    name: '低位绳索夹胸（由下至上）',
    instructions: '将两侧滑轮调到低位，站在中间。肘部微屈，将把手向上提起并合拢到胸部或下巴高度，然后缓慢放下。',
    safetyNotes: '使用较轻的重量，上提时不要让下背部过度反弓。',
  },
  pec_deck: {
    name: '蝴蝶机夹胸',
    instructions: '坐下，背部贴紧靠垫，把手与胸部齐高。在身体前方将把手合拢，挤压胸肌，然后缓慢打开。',
    safetyNotes: '调整座椅，使把手起始位置与胸部齐平。不要让重量把手臂向后拉得过远。',
  },
  incline_machine_press: {
    name: '上斜器械推胸',
    instructions: '坐下，背部贴紧靠垫，把手位于上胸部高度。将把手向前上方推，直到手臂接近伸直，然后缓慢还原。',
    safetyNotes: '肩胛骨保持后收，背部贴紧靠垫。不要用力锁死肘部。',
  },
  smith_bench_press: {
    name: '史密斯机卧推',
    instructions: '调整卧推凳位置，使杠铃对准胸部中间。解锁杠铃，有控制地下放到胸部，然后推起。',
    safetyNotes: '开始前先设置好安全挡块。结束时务必转动杠铃，将其挂回挂钩锁定。',
  },
  wide_push_up: {
    name: '宽距俯卧撑',
    instructions: '以俯卧撑姿势开始，双手距离宽于肩。身体保持一条直线，胸部向地面下降，然后推起。',
    safetyNotes: '不要让髋部下塌。双手不要宽到让肩部疼痛。',
  },
  incline_push_up: {
    name: '上斜俯卧撑',
    instructions: '双手撑在凳子、跳箱或桌子上，双脚向后退。身体保持笔直，胸部下降到边缘附近，然后推起。',
    safetyNotes: '确保支撑面稳固、不会滑动。核心保持收紧。',
  },
  decline_push_up: {
    name: '下斜俯卧撑',
    instructions: '双脚放在凳子或跳箱上，双手撑地并位于肩部正下方。身体保持笔直，胸部向地面下降，然后推起。',
    safetyNotes: '不要让下背部塌陷。初次练习可先用较低的跳箱。',
  },
  knee_push_up: {
    name: '跪姿俯卧撑',
    instructions: '双手双膝着地，双手略宽于肩。从头到膝保持一条直线，胸部下降，然后推起。',
    safetyNotes: '膝盖下垫上垫子或毛巾。不要屈髋。',
  },
  wall_push_up: {
    name: '靠墙俯卧撑',
    instructions: '站在距墙约一臂远的位置，双手与肩同高撑在墙上。屈肘让胸部靠近墙面，然后推回。',
    safetyNotes: '穿防滑的鞋。站得离墙更近可以降低难度。',
  },
  archer_push_up: {
    name: '弓箭手俯卧撑',
    instructions: '双手撑得很宽。身体向一侧手下降，另一侧手臂几乎保持伸直，然后推起。每次或每组交替两侧。',
    safetyNotes: '先熟练掌握标准俯卧撑。不要让髋部扭转或下塌。',
  },
  diamond_push_up: {
    name: '钻石俯卧撑',
    instructions: '双手在胸部下方靠拢，拇指和食指围成菱形。下降和推起时肘部贴近身体。',
    safetyNotes: '如果手腕或肘部疼痛，把双手稍微分开一些。',
  },

  // ---------- 背部：背阔肌 ----------
  chin_up: {
    name: '反手引体向上',
    instructions: '掌心朝向自己，握距约与肩同宽悬挂在单杠上。向上拉起直到下巴超过横杠，然后有控制地完全下放。',
    safetyNotes: '不要摆动或踢腿借力。缓慢下放以保护肘部。',
  },
  wide_pull_up: {
    name: '宽握引体向上',
    instructions: '掌心朝前，双手宽于肩悬挂在单杠上。将胸部拉向横杠，然后缓慢下放至完全悬垂。',
    safetyNotes: '选择让肩部感觉舒适的握距。避免摆动。',
  },
  close_grip_pulldown: {
    name: '窄握高位下拉',
    instructions: '坐在下拉器上，大腿压在挡垫下，窄握横杆或 V 形把手。将其拉到上胸部，然后让它缓慢上升。',
    safetyNotes: '身体只略微后仰。不要借助体重猛拉横杆。',
  },
  neutral_grip_pulldown: {
    name: '对握高位下拉',
    instructions: '坐在下拉器上，掌心相对握住把手。肘部向下发力，将把手拉到上胸部，然后缓慢还原。',
    safetyNotes: '保持挺胸沉肩。上升过程中控制好重量。',
  },
  single_arm_pulldown: {
    name: '单臂高位下拉',
    instructions: '握住高位绳索的单柄把手。肘部向下拉向体侧，直到手接近肩部，然后让手臂缓慢上升。两侧都要做。',
    safetyNotes: '不要扭转身体来移动重量。使用能控制住的负荷。',
  },
  straight_arm_pulldown: {
    name: '直臂下压',
    instructions: '面向高位绳索站立，双臂伸直握住横杆或绳索。身体略微前倾，将把手下压到大腿处，然后缓慢还原。',
    safetyNotes: '肘部保持微屈。不要弓背。',
  },
  db_pullover: {
    name: '哑铃仰卧上拉',
    instructions: '横躺或纵躺在凳子上，双手握住一只哑铃置于胸部上方。沿弧线将哑铃下放到头后方，然后拉回胸部上方。',
    safetyNotes: '使用较轻的重量，拉伸到舒适位置即停。牢牢握住哑铃。',
  },
  machine_pullover: {
    name: '器械上拉',
    instructions: '坐进器械，调整座椅使肩部与转轴对齐。将横杆向下并沿弧线推向腹部，然后缓慢还原。',
    safetyNotes: '从轻重量开始。如果动作顶端感到疼痛，请停止。',
  },

  // ---------- 背部：划船 ----------
  pendlay_row: {
    name: '彭德雷划船',
    instructions: '俯身，背部平直，接近与地面平行。将杠铃从地面拉到下胸部，每次都把杠铃放回地面。',
    safetyNotes: '保持背部平直。不要抬起上身来拉动重量。',
  },
  t_bar_row: {
    name: 'T 杠划船',
    instructions: '跨站在杠铃上方，屈髋、背部平直地握住把手。将重量拉向胸部，挤压背部，然后缓慢放下。',
    safetyNotes: '背部保持平直，膝盖微屈。不要猛拉重量。',
  },
  machine_row: {
    name: '器械划船',
    instructions: '坐下，胸部贴住靠垫并握住把手。向后拉动把手，同时夹紧肩胛骨，然后缓慢还原。',
    safetyNotes: '胸部始终贴住靠垫。不要靠身体后仰来拉动重量。',
  },
  meadows_row: {
    name: '梅多斯划船',
    instructions: '侧身站在地雷架杠铃旁，单手握住杠铃末端。另一手撑在膝盖上，将杠铃拉向髋部，然后放下。两侧都要做。',
    safetyNotes: '保持背部平直。如果握力先于背部力竭，可使用助力带。',
  },
  trx_row: {
    name: 'TRX 划船（悬挂训练带）',
    instructions: '握住把手，手臂伸直、身体挺直向后倾。将胸部拉向双手，然后缓慢放下。双脚向前走可以增加难度。',
    safetyNotes: '开始前检查固定点。不要让髋部下坠。',
  },
  band_row: {
    name: '弹力带划船',
    instructions: '将弹力带固定在胸部高度，或坐姿时绕过双脚。将两端拉向腹部，夹紧肩胛骨，然后缓慢还原。',
    safetyNotes: '检查弹力带有无裂口，并确保固定牢靠。',
  },

  // ---------- 背部：斜方肌与上背 ----------
  db_shrug: {
    name: '耸肩（哑铃）',
    instructions: '站直，双手各持一只哑铃垂于体侧。双肩垂直向耳朵方向提起，稍作停顿，然后缓慢放下。',
    safetyNotes: '不要绕肩转动。颈部放松，头部保持不动。',
  },
  barbell_shrug: {
    name: '耸肩（杠铃）',
    instructions: '站直，以与肩同宽的握距将杠铃持于大腿前方。双肩垂直向上提起，停顿，然后缓慢放下。',
    safetyNotes: '手臂保持伸直，颈部放松。不要猛拉重量。',
  },
  cable_shrug: {
    name: '耸肩（绳索）',
    instructions: '面向低位绳索站立，握住横杆或两个把手。双肩垂直向耳朵方向提起，停顿，然后缓慢放下。',
    safetyNotes: '站得靠近配重片，背部保持挺直。',
  },
  prone_y_raise: {
    name: '俯卧 Y 字上举',
    instructions: '俯卧在地面或上斜凳上。拇指朝上，双臂向前呈 Y 字形抬起，停顿，然后缓慢放下。',
    safetyNotes: '不负重或只用很轻的重量。只抬到感觉舒适的高度。',
  },
  prone_t_raise: {
    name: '俯卧 T 字上举',
    instructions: '俯卧在地面或上斜凳上。双臂向两侧呈 T 字形抬起，夹紧肩胛骨，然后缓慢放下。',
    safetyNotes: '颈部保持中立，目视下方。使用很轻的重量或不负重。',
  },
  prone_w_raise: {
    name: '俯卧 W 字上举',
    instructions: '俯卧，屈肘并贴近体侧，呈 W 字形。手臂离地抬起，夹紧肩胛骨，然后缓慢放下。',
    safetyNotes: '动作缓慢，不要耸肩。额头保持靠近地面。',
  },
  reverse_snow_angel: {
    name: '反向雪天使',
    instructions: '俯卧，双臂放在体侧并略微离地。双臂以大弧线划过头顶，然后划回髋部。',
    safetyNotes: '手臂保持低位，动作放慢。如果肩部有夹挤感，请停止。',
  },
  farmers_carry: {
    name: '农夫行走',
    instructions: '双手各提起一只重哑铃并站直。以小而稳的步伐行走，肩膀后收、核心收紧。记录负重行走的秒数。',
    safetyNotes: '提起和放下重量时保持背部平直。先清理好行走路线。',
  },

  // ---------- 背部：下背 ----------
  rack_pull: {
    name: '架上硬拉',
    instructions: '将杠铃放在约膝盖高度的保护杆或垫块上。握杠、收紧核心，髋部向前推站起，然后放回保护杆上。',
    safetyNotes: '整个动作中背部保持平直。顶端不要向后仰。',
  },
  back_extension: {
    name: '山羊挺身（背部伸展）',
    instructions: '将靠垫调到髋部稍下方，双脚勾住挡垫。屈髋放低上身，然后抬起直到身体成一条直线。',
    safetyNotes: '不要甩动起身，也不要反弓超过直线。可抱一片杠铃片增加负荷。',
  },
  good_morning: {
    name: '早安式体前屈',
    instructions: '像深蹲一样将杠铃扛在上背部。膝盖微屈、背部平直，髋部向后推、胸部下降，然后站起。',
    safetyNotes: '从很轻的重量开始。在背部开始弯曲之前停止前屈。',
  },
  superman: {
    name: '超人式',
    instructions: '俯卧，双臂向前伸直。将手臂、胸部和双腿稍微抬离地面，停顿，然后缓慢放下。',
    safetyNotes: '只抬起一点点，颈部保持延展。不要强行反弓。',
  },
  reverse_hyper: {
    name: '反向山羊挺身',
    instructions: '俯卧在反向挺身凳上，髋部位于边缘，双手握住把手。双腿向后抬到髋部高度，然后有控制地放下。',
    safetyNotes: '不要甩动重量。从轻重量开始，控制好下放过程。',
  },

  // ---------- 肩部 ----------
  arnold_press: {
    name: '阿诺德推举',
    instructions: '坐姿，哑铃位于肩部前方，掌心朝向自己。向上推起的同时旋转手掌朝前，下放时反向旋转。',
    safetyNotes: '背部贴紧靠背，不要用力锁死肘部。',
  },
  front_raise: {
    name: '哑铃前平举',
    instructions: '站立，双手各持一只哑铃置于大腿前方。肘部微屈，双臂向前抬到肩部高度，然后缓慢放下。',
    safetyNotes: '不要摆动身体借力。抬到肩部高度即停。',
  },
  cable_front_raise: {
    name: '绳索前平举',
    instructions: '背对低位绳索站立，把手位于两腿之间，或握住横杆。手臂向前抬到肩部高度，然后缓慢放下。',
    safetyNotes: '核心收紧，手臂上抬时避免身体后仰。',
  },
  machine_shoulder_press: {
    name: '器械肩推',
    instructions: '坐下，背部贴紧靠垫，把手位于肩部高度。向上推把手直到手臂接近伸直，然后缓慢放下。',
    safetyNotes: '调整座椅，使把手起始位置与肩齐平。不要反弓背部。',
  },
  landmine_press: {
    name: '地雷架推举',
    instructions: '站姿或跪姿，将地雷架杠铃末端握在肩部。向上并向前推直到手臂伸直，然后有控制地放下。两侧都要做。',
    safetyNotes: '收紧核心，不要后仰。确保杠铃末端固定牢靠。',
  },
  leaning_cable_lateral: {
    name: '侧倾绳索侧平举',
    instructions: '一只手抓住固定立柱，身体向外侧倾。另一只手将低位绳索把手向侧面抬到肩部高度，然后缓慢放下。',
    safetyNotes: '牢牢抓住立柱。使用较轻的重量，避免耸肩。',
  },
  machine_lateral_raise: {
    name: '器械侧平举',
    instructions: '坐进器械，手臂贴住靠垫。双臂向两侧抬到肩部高度，稍作停顿，然后缓慢放下。',
    safetyNotes: '肩部与器械转轴对齐。不要耸肩。',
  },
  upright_row: {
    name: '直立划船',
    instructions: '以约与肩同宽的握距将杠铃持于大腿前方。以肘部带动，沿身体将杠铃提到下胸部高度，然后缓慢放下。',
    safetyNotes: '不要拉到高于下胸部。如果肩部有夹挤感，请加宽握距。',
  },
  lu_raise: {
    name: '吕小军上举',
    instructions: '拇指朝上、手臂伸直，握住轻哑铃或杠铃片。双臂呈轻微 V 字形向前上方举起至头顶，然后缓慢放下。',
    safetyNotes: '使用很轻的重量。不要靠反弓背部把手臂举上去。',
  },
  bent_over_reverse_fly: {
    name: '俯身反向飞鸟',
    instructions: '背部平直、屈髋前倾，哑铃垂于胸部下方。肘部微屈，双臂向两侧抬起，然后缓慢放下。',
    safetyNotes: '背部保持平直，颈部中立。使用较轻的重量。',
  },
  cable_rear_delt_fly: {
    name: '绳索反向飞鸟',
    instructions: '将两侧绳索调到肩部高度并交叉，右手握左侧绳索，左手握右侧绳索。双臂向外向后拉开，然后缓慢还原。',
    safetyNotes: '肘部保持微屈。不要耸肩或后仰。',
  },
  rear_delt_row: {
    name: '三角肌后束划船',
    instructions: '俯卧在上斜凳上，双手各持一只哑铃。肘部向外张开，在肩部高度将哑铃向上划起，然后缓慢放下。',
    safetyNotes: '使用较轻的重量，胸部贴住凳面。',
  },
  pike_push_up: {
    name: '屈体俯卧撑',
    instructions: '以俯卧撑姿势开始，双脚向手的方向走近，髋部高高抬起。屈肘让头部向地面下降，然后推起。',
    safetyNotes: '缓慢下降，不要让头部撞地。在柔软的表面上练习。',
  },

  // ---------- 肩部：肩袖 ----------
  external_rotation: {
    name: '弹力带肩外旋',
    instructions: '将弹力带固定在肘部高度，侧身站立。肘部贴住体侧并弯曲 90 度，前臂向外旋转，然后缓慢还原。两侧都要做。',
    safetyNotes: '使用较轻的弹力带。肘部始终贴紧体侧。',
  },
  internal_rotation: {
    name: '弹力带肩内旋',
    instructions: '将弹力带固定在肘部高度，侧身站立。肘部贴住体侧并弯曲 90 度，前臂向内旋向腹部，然后缓慢还原。',
    safetyNotes: '使用较轻的弹力带，动作缓慢。不要让肘部离开身体。',
  },
  cable_external_rotation: {
    name: '绳索肩外旋',
    instructions: '将绳索调到肘部高度，侧身站立。肘部贴住体侧并弯曲 90 度，前臂向外旋转，然后缓慢还原。两侧都要做。',
    safetyNotes: '使用最轻的重量。在肘部下夹一条卷起的毛巾有助于固定位置。',
  },
  side_lying_external_rotation: {
    name: '侧卧肩外旋',
    instructions: '侧卧，上方手持一只轻哑铃，肘部贴住体侧并弯曲 90 度。前臂向上旋转，然后缓慢放下。',
    safetyNotes: '使用很轻的重量。肘部贴紧体侧。',
  },
  band_pull_apart: {
    name: '弹力带拉开',
    instructions: '双臂伸直，在肩部高度于身前握住弹力带。双手向两侧拉开，直到弹力带碰到胸部，然后缓慢还原。',
    safetyNotes: '沉肩，不要反弓背部。检查弹力带有无损坏。',
  },
  cuban_rotation: {
    name: '古巴旋转',
    instructions: '手持轻哑铃，上臂向两侧抬起，肘部弯曲 90 度，双手朝下。前臂向上旋转直到双手朝上，然后缓慢放下。',
    safetyNotes: '使用很轻的重量。动作缓慢，感到疼痛时停止。',
  },

  // ---------- 肱二头肌 ----------
  ez_bar_curl: {
    name: 'EZ 杠弯举',
    instructions: '站直，握住 EZ 杠的弯曲握把。肘部贴住体侧，将杠铃向胸部弯举，然后缓慢放下。',
    safetyNotes: '不要摆动身体。肘部固定在体侧。',
  },
  alternating_db_curl: {
    name: '哑铃交替弯举',
    instructions: '站立，双手各持一只哑铃，掌心朝前。一侧哑铃向上弯举，另一侧保持在下方，缓慢放下后换手。',
    safetyNotes: '上臂保持不动。不要后仰借力。',
  },
  cross_body_hammer_curl: {
    name: '交叉锤式弯举',
    instructions: '站立，哑铃垂于体侧，掌心相对。将一只哑铃向上并斜过身体弯举至对侧肩部，然后缓慢放下。换手。',
    safetyNotes: '避免甩动重量。手腕保持伸直，上臂保持不动。',
  },
  incline_db_curl: {
    name: '上斜哑铃弯举',
    instructions: '靠坐在上斜凳上，双臂自然垂直向下。上臂不动，将哑铃向上弯举，然后缓慢完全放下。',
    safetyNotes: '使用比平时更轻的重量。最低点的拉伸感很强。',
  },
  preacher_curl: {
    name: '牧师凳弯举',
    instructions: '坐在牧师凳上，上臂后侧贴住靠垫。将杠铃向上弯举，然后缓慢放下，直到手臂接近伸直。',
    safetyNotes: '不要在底部让重量掉下去。肘部保持微屈。',
  },
  concentration_curl: {
    name: '集中弯举',
    instructions: '坐在凳子上，上臂后侧抵住大腿内侧。将哑铃向肩部弯举，然后缓慢放下。两侧手臂都要做。',
    safetyNotes: '上臂保持不动，身体不要摇晃。',
  },
  bayesian_curl: {
    name: '贝叶斯绳索弯举',
    instructions: '背对低位绳索站立，单手握住把手，手臂略微位于身体后方。将把手向上弯举，然后缓慢放下。两侧手臂都要做。',
    safetyNotes: '肘部保持不动。使用在拉伸位置也能控制住的负荷。',
  },
  spider_curl: {
    name: '蜘蛛弯举',
    instructions: '俯卧在上斜凳上，双臂垂直向下。将哑铃向上弯举，在顶端挤压，然后缓慢放下。',
    safetyNotes: '胸部贴住凳面，上臂保持不动。',
  },
  machine_curl: {
    name: '器械弯举',
    instructions: '坐在弯举器上，上臂贴住靠垫，肘部对准转轴。将把手向上弯举，然后缓慢放下。',
    safetyNotes: '调整座椅使肘部与转轴对齐。不要让重量直接落下。',
  },
  zottman_curl: {
    name: '佐特曼弯举',
    instructions: '掌心朝上将哑铃向上弯举。在顶端将手掌翻转朝下，然后掌心朝下缓慢放下。',
    safetyNotes: '下放阶段更难，因此请使用较轻的重量。肘部保持不动。',
  },
  band_curl: {
    name: '弹力带弯举',
    instructions: '踩住弹力带中间，握住两端，掌心朝前。肘部贴住体侧，双手向上弯举，然后缓慢放下。',
    safetyNotes: '用脚牢牢踩住弹力带。检查弹力带有无裂口。',
  },

  // ---------- 肱三头肌 ----------
  rope_pushdown: {
    name: '绳索下压（绳索把手）',
    instructions: '在高位绳索上握住绳索把手，肘部贴住体侧。向下压绳并在底部将两端分开，然后缓慢还原。',
    safetyNotes: '肘部保持不动，不要俯身压在绳索上方。',
  },
  straight_bar_pushdown: {
    name: '直杆下压',
    instructions: '在高位绳索上掌心朝下握住直杆，肘部贴住体侧。向下压直到手臂伸直，然后缓慢还原。',
    safetyNotes: '不要用体重下压。手腕保持伸直。',
  },
  reverse_grip_pushdown: {
    name: '反握下压',
    instructions: '在高位绳索上掌心朝上握住横杆，肘部贴住体侧。向下压直到手臂伸直，然后缓慢还原。',
    safetyNotes: '使用比普通下压更轻的重量。手腕保持稳定。',
  },
  single_arm_cable_ext: {
    name: '单臂绳索臂屈伸',
    instructions: '单手握住高位绳索的单柄把手，肘部贴住体侧。手臂向下伸直，然后缓慢弯曲还原。两侧手臂都要做。',
    safetyNotes: '肘部保持不动。不要扭转身体来移动重量。',
  },
  lying_triceps_ext: {
    name: '仰卧哑铃臂屈伸',
    instructions: '躺在凳子上，哑铃位于胸部上方，掌心相对。屈肘将哑铃下放到头部两侧，然后伸直手臂。',
    safetyNotes: '肘部始终朝上。缓慢下放，让哑铃远离面部。',
  },
  db_overhead_ext: {
    name: '哑铃过头臂屈伸',
    instructions: '坐姿或站姿，双手握住一只哑铃举过头顶。屈肘将其下放到头后方，然后伸直手臂。',
    safetyNotes: '肘部靠近头部，不要反弓背部。',
  },
  triceps_kickback: {
    name: '哑铃俯身臂屈伸',
    instructions: '背部平直、屈髋前倾，上臂贴近身体。伸直肘部将哑铃向后推，然后缓慢弯曲还原。',
    safetyNotes: '使用较轻的重量。不要甩动手臂来移动哑铃。',
  },
  bench_dip: {
    name: '凳上臂屈伸',
    instructions: '坐在凳子边缘，双手放在髋部两侧，身体向前滑离凳面。屈肘降低髋部，然后撑起。',
    safetyNotes: '下降到上臂与地面平行即可。背部保持靠近凳子。',
  },
  band_triceps_ext: {
    name: '弹力带臂屈伸',
    instructions: '将弹力带固定在高处，或一手在背后、一手在头顶握住弹力带。肘部不动，对抗弹力带伸直手臂，然后缓慢还原。',
    safetyNotes: '确保固定牢靠。检查弹力带有无裂口。',
  },

  // ---------- 前臂 ----------
  wrist_curl: {
    name: '腕弯举',
    instructions: '坐下，前臂放在大腿或凳子上，掌心朝上，手腕伸出边缘。用手腕将哑铃向上弯举，然后缓慢放下。',
    safetyNotes: '使用较轻的重量，以完整、缓慢的幅度进行。',
  },
  reverse_wrist_curl: {
    name: '反向腕弯举',
    instructions: '坐下，前臂放在大腿或凳子上，掌心朝下，手腕伸出边缘。将手背向上抬起，然后缓慢放下。',
    safetyNotes: '使用很轻的重量，动作缓慢。手腕疼痛时停止。',
  },
  reverse_curl: {
    name: '反握弯举',
    instructions: '掌心朝下，以约与肩同宽的握距握住杠铃。肘部贴住体侧，将杠铃向上弯举，然后缓慢放下。',
    safetyNotes: '使用比普通弯举更轻的重量。手腕保持伸直。',
  },
  plate_pinch: {
    name: '杠铃片捏握',
    instructions: '将两片杠铃片光滑面朝外并拢，用手指和拇指捏住。站直，将其持于体侧。记录坚持的秒数。',
    safetyNotes: '将杠铃片保持在低处，双脚避开，以防滑落。',
  },
  dead_hang: {
    name: '直臂悬垂',
    instructions: '以约与肩同宽的握距抓住单杠，手臂伸直、双脚离地悬挂。身体保持不动，平稳呼吸。记录坚持的秒数。',
    safetyNotes: '有控制地下来，不要直接掉落。肩部疼痛时停止。',
  },
  wrist_roller: {
    name: '腕力卷绳',
    instructions: '双臂伸直，在身前握住卷绳器。用手腕转动把手将重物卷起，然后缓慢反向放下。',
    safetyNotes: '从轻重量开始。重物远离双脚。',
  },
  finger_curl: {
    name: '杠铃手指弯举',
    instructions: '坐姿或站姿，掌心朝上握住杠铃。让杠铃滚到指尖，然后弯曲手指将其卷回掌心。',
    safetyNotes: '使用较轻的重量并握牢，以免杠铃滑脱。',
  },
  grip_squeeze: {
    name: '握力器训练',
    instructions: '单手握住握力器或减压球。尽全力握紧，保持片刻，然后缓慢松开。两只手都要做。',
    safetyNotes: '选择能完全握合的握力器。手指或手腕疼痛时停止。',
  },
};
