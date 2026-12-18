import type { ExerciseTextMap } from './types';
import { exercisesMoreA_zh } from './more/zh-a';
import { exercisesMoreB_zh } from './more/zh-b';

/** Built-in exercise texts in this language, keyed by exercise id (see src/data/exercises.ts). */
const core: ExerciseTextMap = {
  // ---------- 胸部 ----------
  bench_press: {
    name: '杠铃卧推',
    instructions: '躺在卧推凳上，眼睛位于杠铃正下方。握距略宽于肩，肩胛骨向后收紧。有控制地将杠铃下放到胸部中间，然后向上并略向后推起。',
    safetyNotes: '接近力竭训练时，请使用保护者或安全杠。双脚稳踩地面，不要让杠铃在胸口反弹。',
  },
  incline_db_press: {
    name: '上斜哑铃卧推',
    instructions: '将凳子调到约 30°。将哑铃推到上胸部上方，然后肘部略向内收，把哑铃下放到胸部两侧。',
    safetyNotes: '躺下之前和坐起之前，先把哑铃收到胸前。',
  },
  db_bench_press: {
    name: '哑铃卧推',
    instructions: '平躺，哑铃位于胸部上方。有控制地下放，直到胸部有拉伸感，然后推回起始位置。',
    safetyNotes: '控制好最低点，不要让肘部远低于凳面。',
  },
  incline_bench_press: {
    name: '上斜杠铃卧推',
    instructions: '在上斜凳上将杠铃下放到上胸部，然后推回肩膀上方。',
    safetyNotes: '接近力竭时，请使用安全杠或保护者。',
  },
  machine_chest_press: {
    name: '器械推胸',
    instructions: '调整座椅，使把手与胸部中间齐高。向前推，直到手臂接近伸直，然后缓慢回到起始位置。',
    safetyNotes: '整个过程中背部始终贴紧靠垫。',
  },
  cable_fly: {
    name: '绳索夹胸',
    instructions: '肘部保持微屈，以大弧线将把手在胸前合拢，然后有控制地打开。',
    safetyNotes: '保持肘部角度不变，不要变成推的动作。',
  },
  push_up: {
    name: '俯卧撑',
    instructions: '双手略宽于肩，身体保持一条直线。胸部向地面下降，然后推起。',
    safetyNotes: '将双手放在较高的平面上可降低难度。不要让髋部下塌。',
  },
  dip: {
    name: '双杠臂屈伸',
    instructions: '双手撑在双杠上，身体略微前倾，下降到肩膀略低于肘部，然后撑起。',
    safetyNotes: '下降深度以肩膀感觉舒适为限。',
  },
  assisted_dip: {
    name: '助力臂屈伸（器械）',
    instructions: '跪在助力垫上完成臂屈伸。助力越大，动作越轻松。',
    safetyNotes: '上下助力垫时要小心。',
  },
  // ---------- 背部 ----------
  deadlift: {
    name: '硬拉',
    instructions: '杠铃位于脚掌中部上方。屈髋握杠，收紧核心，像把地面推开一样发力，同时让杠铃贴近身体。站直后有控制地放下。',
    safetyNotes: '保持脊柱中立，杠铃贴近身体。先用轻重量学习动作。',
  },
  barbell_row: {
    name: '杠铃划船',
    instructions: '背部挺直，屈髋前倾。将杠铃拉向下肋，挤压肩胛骨，然后有控制地放下。',
    safetyNotes: '保持躯干角度稳定，不要猛拉借力。',
  },
  db_row: {
    name: '单臂哑铃划船',
    instructions: '用凳子支撑身体。将哑铃拉向髋部，然后下放至手臂伸直。',
    safetyNotes: '保持背部平直，避免躯干扭转。',
  },
  lat_pulldown: {
    name: '高位下拉',
    instructions: '握距略宽于肩。以肘部向下带动，将横杆拉到上胸部，然后缓慢还原。',
    safetyNotes: '不要过度后仰，也不要拉到颈后。',
  },
  pull_up: {
    name: '引体向上',
    instructions: '正握悬垂。向上拉直到下巴超过横杆，然后有控制地下放至完全悬垂。',
    safetyNotes: '如果还做不了完整次数，请使用助力版本或弹力带。',
  },
  assisted_pull_up: {
    name: '助力引体向上（器械）',
    instructions: '跪或站在助力平台上完成引体向上。助力越大，动作越轻松。',
    safetyNotes: '上下助力平台时要小心。',
  },
  seated_cable_row: {
    name: '坐姿绳索划船',
    instructions: '挺直坐好，将把手拉向腹部并挤压肩胛骨，然后让手臂完全伸展。',
    safetyNotes: '躯干基本保持不动，避免前后摇晃。',
  },
  chest_supported_row: {
    name: '俯身支撑划船',
    instructions: '胸部贴住靠垫，向后拉把手，直到肘部超过躯干，然后缓慢还原。',
    safetyNotes: '胸部始终贴住靠垫。',
  },
  inverted_row: {
    name: '反式划船',
    instructions: '身体挺直，悬挂在横杆或吊环下方。将胸部拉向横杆，然后有控制地下放。',
    safetyNotes: '屈膝可以降低难度。',
  },
  // ---------- 肩部 ----------
  overhead_press: {
    name: '站姿推举',
    instructions: '站立，杠铃置于肩部前侧。收紧核心向头顶推起，头部稍向后让开杠铃，然后放下。',
    safetyNotes: '避免下背部过度反弓；收紧臀部。',
  },
  db_shoulder_press: {
    name: '哑铃肩推',
    instructions: '坐姿或站姿，将哑铃从肩部高度推至头顶，然后有控制地放下。',
    safetyNotes: '如果容易反弓，请使用带靠背的凳子。',
  },
  lateral_raise: {
    name: '哑铃侧平举',
    instructions: '肘部微屈，将哑铃向两侧举到约与肩同高，然后缓慢放下。',
    safetyNotes: '使用轻重量，避免甩动。',
  },
  cable_lateral_raise: {
    name: '绳索侧平举',
    instructions: '侧身站在低位滑轮旁，将把手向侧面举到肩高，然后缓慢放下。',
    safetyNotes: '动作保持平稳、可控。',
  },
  face_pull: {
    name: '面拉',
    instructions: '绳索位于面部高度，向面部拉，同时将绳索分开并让双手向后旋转。',
    safetyNotes: '使用中等重量，保持肩膀下沉。',
  },
  rear_delt_fly: {
    name: '反向蝴蝶机飞鸟',
    instructions: '面向靠垫，以肘部带动，将把手沿大弧线向后打开，然后缓慢还原。',
    safetyNotes: '胸部贴住靠垫。',
  },
  // ---------- 手臂 ----------
  barbell_curl: {
    name: '杠铃弯举',
    instructions: '肘部贴在身体两侧，将杠铃向肩膀方向弯举，然后完全放下。',
    safetyNotes: '避免摆动躯干借力。',
  },
  db_curl: {
    name: '哑铃弯举',
    instructions: '弯举哑铃时将掌心转向上方，然后有控制地下放至手臂完全伸直。',
    safetyNotes: '肘部贴近身体。',
  },
  hammer_curl: {
    name: '锤式弯举',
    instructions: '掌心相对，向上弯举哑铃，然后缓慢放下。',
    safetyNotes: '避免甩动。',
  },
  cable_curl: {
    name: '绳索弯举',
    instructions: '面向低位滑轮，向上弯举横杆或把手，然后缓慢放下。',
    safetyNotes: '肘部保持不动。',
  },
  triceps_pushdown: {
    name: '绳索下压',
    instructions: '肘部贴在身体两侧，将横杆或绳索向下压至手臂伸直，然后缓慢还原。',
    safetyNotes: '肘部固定；不要俯身压在重量上方。',
  },
  overhead_triceps_ext: {
    name: '绳索过头臂屈伸',
    instructions: '背对滑轮，从屈肘姿势将手臂向头顶上方伸直，然后缓慢还原。',
    safetyNotes: '采用前后分腿站姿以保持平衡。',
  },
  skull_crusher: {
    name: 'EZ 杠仰卧臂屈伸',
    instructions: '躺在凳上，屈肘将杠铃下放到额头前方或头后方，然后伸直手臂。',
    safetyNotes: '使用中等重量，控制下放过程。',
  },
  close_grip_bench: {
    name: '窄握卧推',
    instructions: '双手约与肩同宽进行卧推，肘部更贴近身体。',
    safetyNotes: '接近力竭时，请使用保护者或安全杠。',
  },
  // ---------- 腿部 ----------
  back_squat: {
    name: '杠铃颈后深蹲',
    instructions: '杠铃置于上背部，双脚约与肩同宽。收紧核心，在两髋之间向下坐到舒适深度，然后站起。',
    safetyNotes: '在深蹲架内训练，并将安全杠设在最低点稍下方。',
  },
  front_squat: {
    name: '前蹲',
    instructions: '杠铃放在肩部前侧，肘部抬高。保持躯干直立下蹲，然后站起。',
    safetyNotes: '使用安全杠。如果姿势失控，将杠铃向前丢下。',
  },
  goblet_squat: {
    name: '高脚杯深蹲',
    instructions: '将哑铃抱在胸前。躯干直立，在两膝之间下蹲，然后站起。',
    safetyNotes: '脚跟保持着地。',
  },
  leg_press: {
    name: '腿举',
    instructions: '双脚与肩同宽放在踏板上。下放至膝盖充分弯曲且下背部不离开靠垫，然后推起。',
    safetyNotes: '顶部不要猛力锁死膝盖；下背部贴住靠垫。',
  },
  hack_squat: {
    name: '哈克深蹲（器械）',
    instructions: '背部贴住靠垫，下蹲到舒适深度，然后发力推起。',
    safetyNotes: '离开器械前先扣好安全把手。',
  },
  leg_extension: {
    name: '腿屈伸',
    instructions: '伸展膝盖直到双腿伸直，短暂停顿，然后缓慢放下。',
    safetyNotes: '让膝盖与器械的转轴对齐。',
  },
  bulgarian_split_squat: {
    name: '保加利亚分腿蹲',
    instructions: '后脚放在凳子上，后膝向地面下降，然后用前脚发力站起。',
    safetyNotes: '先用自重找到平衡。',
  },
  walking_lunge: {
    name: '行走弓步',
    instructions: '向前迈步，后膝向地面下降，然后向前迈出进入下一次。',
    safetyNotes: '确保前方通道畅通。',
  },
  bodyweight_squat: {
    name: '徒手深蹲',
    instructions: '双脚与肩同宽，在两髋之间向下坐，然后站起。',
    safetyNotes: '如果平衡不好，可以扶住支撑物。',
  },
  romanian_deadlift: {
    name: '罗马尼亚硬拉',
    instructions: '膝盖微屈，髋部向后推，杠铃沿双腿下放，直到腘绳肌有拉伸感，然后站起。',
    safetyNotes: '保持脊柱中立；只下放到背部不弯曲的深度。',
  },
  db_romanian_deadlift: {
    name: '哑铃罗马尼亚硬拉',
    instructions: '哑铃贴近双腿，屈髋前倾直到有拉伸感，然后回到站立姿势。',
    safetyNotes: '保持背部中立。',
  },
  lying_leg_curl: {
    name: '俯卧腿弯举',
    instructions: '将滚垫向臀部方向弯举，然后缓慢放下至完全伸直。',
    safetyNotes: '髋部紧贴靠垫。',
  },
  seated_leg_curl: {
    name: '坐姿腿弯举',
    instructions: '将滚垫向下向后弯举，然后缓慢还原。',
    safetyNotes: '调整大腿垫，确保稳稳坐住。',
  },
  // ---------- 臀部 ----------
  hip_thrust: {
    name: '杠铃臀推',
    instructions: '上背部靠在凳子上，杠铃位于髋部上方。向上推髋，直到肩到膝成一条直线，然后放下。',
    safetyNotes: '在杠铃上使用护垫。顶部避免过度反弓。',
  },
  glute_bridge: {
    name: '臀桥',
    instructions: '仰卧屈膝，向上推髋并收紧臀部，然后放下。',
    safetyNotes: '用髋部发力，而不是下背部。',
  },
  cable_kickback: {
    name: '绳索后踢腿',
    instructions: '戴上脚踝绑带，将腿向后并略向上踢，同时保持躯干不动。',
    safetyNotes: '扶住器械以保持平衡。',
  },
  hip_abduction: {
    name: '髋外展（器械）',
    instructions: '用膝盖将靠垫向外推开，停顿，然后缓慢还原。',
    safetyNotes: '保持节奏可控。',
  },
  // ---------- 小腿 ----------
  standing_calf_raise: {
    name: '站姿提踵',
    instructions: '前脚掌踩在台阶上，脚跟下沉拉伸，然后尽可能高地踮起。',
    safetyNotes: '在底部停顿，不要反弹。',
  },
  seated_calf_raise: {
    name: '坐姿提踵',
    instructions: '膝盖位于靠垫下方，脚跟下沉，然后尽可能高地抬起。',
    safetyNotes: '控制底部的拉伸。',
  },
  // ---------- 核心 ----------
  plank: {
    name: '平板支撑',
    instructions: '前臂撑地，身体从头到脚跟保持一条直线。保持姿势并平稳呼吸。以秒数作为次数记录。',
    safetyNotes: '髋部无法保持水平时就停止。',
  },
  hanging_knee_raise: {
    name: '悬垂举膝',
    instructions: '悬挂在横杆上，将膝盖抬向胸部并向上卷起骨盆，然后缓慢放下。',
    safetyNotes: '避免摆动。',
  },
  cable_crunch: {
    name: '绳索卷腹',
    instructions: '跪姿，双手握住绳索置于头部两侧，将肋骨向髋部卷曲，然后还原。',
    safetyNotes: '用脊柱卷曲，而不是屈髋。',
  },
  ab_wheel: {
    name: '健腹轮',
    instructions: '跪姿开始，保持核心收紧向前滚出，然后拉回。',
    safetyNotes: '只滚到下背部不塌陷的距离。',
  },
  kb_swing: {
    name: '壶铃摆荡',
    instructions: '屈髋将壶铃向后摆，然后髋部快速前送，将壶铃摆到胸部高度。',
    safetyNotes: '这是屈髋动作，不是深蹲或用手臂上举。',
  },

  // ---------- 有氧 ----------
  running: {
    name: '跑步',
    instructions: '在户外或跑步机上进行。身体挺直、肩膀放松，脚轻轻落在髋部正下方，保持能持续的配速。记录分钟数，知道的话也记录距离。',
    safetyNotes: '逐步增加时间和距离。先用几分钟慢跑或步行热身。',
  },
  incline_walk: {
    name: '跑步机坡度走',
    instructions: '设置坡度和快走速度。身体挺直，手臂自然摆动，不要扶扶手。',
    safetyNotes: '如果需要扶着，就降低坡度或速度。把安全夹夹在衣服上。',
  },
  cycling: {
    name: '健身车',
    instructions: '调整座椅，使踏板踩到最低点时膝盖微屈。以稳定的踏频顺畅踩踏，并根据用力程度调节阻力。',
    safetyNotes: '座椅过低会给膝盖带来压力。保持上半身放松。',
  },
  rowing_machine: {
    name: '划船机',
    instructions: '先用腿蹬出，然后上身稍向后仰，把手柄拉向下肋。按相反顺序回到起点：手臂、躯干，最后是腿。',
    safetyNotes: '保持背部挺直，起始阶段不要弓背。大部分力量来自腿部。',
  },
  elliptical: {
    name: '椭圆机',
    instructions: '身体挺直，推拉扶手的同时以流畅的步伐踩动踏板。提高阻力或坡度来增加强度。',
    safetyNotes: '整个脚掌踩在踏板上，膝盖保持微屈。',
  },
  stair_climber: {
    name: '爬楼机',
    instructions: '以稳定的节奏迈步，每一步都用整个脚掌踩上台阶。保持身体直立，扶手只用于保持平衡。',
    safetyNotes: '从慢速开始；倚靠扶手会减轻腿部的负荷。',
  },
  jump_rope: {
    name: '跳绳',
    instructions: '用手腕摇绳，肘部贴近身体。用前脚掌做小而快的跳跃。',
    safetyNotes: '在有缓冲的地面上跳，并逐步增加时间，以保护小腿和胫骨。',
  },
  swimming: {
    name: '游泳',
    instructions: '任意泳姿，保持稳定节奏。有节奏地呼吸，身体伸展并贴近水面。',
    safetyNotes: '在安全且有人看护的地方游泳，需要时随时在池边休息。',
  },
};

/** Core library plus the extended library (src/data/exercisesMore.ts). */
export const exercisesZh: ExerciseTextMap = { ...core, ...exercisesMoreA_zh, ...exercisesMoreB_zh };
