import type { ExerciseTextMap } from '../types';

/** 扩展动作库的中文文本，B 部分（见 src/data/exercisesMore.ts）。 */
export const exercisesMoreB_zh: ExerciseTextMap = {
  // ── 核心 ──
  crunch: {
    name: '卷腹',
    instructions: '仰卧，屈膝，双脚平放。将肩部卷离地面，让肋骨靠向髋部，然后缓慢放下。',
    safetyNotes: '不要用手拉扯头部。下巴微收。',
  },
  decline_crunch: {
    name: '下斜卷腹',
    instructions: '躺在下斜凳上，双脚勾在挡垫下。将上身向膝盖方向卷起，然后有控制地放下。',
    safetyNotes: '从较小的下斜角度开始。动作放慢，避免猛地起身。',
  },
  reverse_crunch: {
    name: '反向卷腹',
    instructions: '仰卧，屈膝，髋部呈 90 度。将髋部卷离地面，让膝盖靠向胸部，然后缓慢放下。',
    safetyNotes: '用腹肌发力，而不是靠惯性。下背部保持受控。',
  },
  hanging_leg_raise: {
    name: '悬垂举腿',
    instructions: '双臂伸直悬挂在单杠上。双腿伸直，抬到髋部高度或更高，然后缓慢放下，不要摆动。',
    safetyNotes: '避免摆动。如果下背部开始反弓，稍微屈膝。',
  },
  captains_chair_raise: {
    name: '罗马椅举腿',
    instructions: '前臂放在扶垫上，背部贴住靠背。将膝盖或伸直的双腿抬向胸部，然后缓慢放下。',
    safetyNotes: '背部始终贴紧靠垫。不要甩腿下落。',
  },
  lying_leg_raise: {
    name: '仰卧举腿',
    instructions: '仰卧，双腿伸直，双手垫在髋部下方。将双腿抬至垂直，然后缓慢向地面放下。',
    safetyNotes: '下背部保持贴地。如果下背开始离地，就停止下放。',
  },
  v_up: {
    name: 'V 字两头起',
    instructions: '平躺，双臂伸过头顶。同时抬起手臂和伸直的双腿形成 V 字，用手去够脚尖，然后缓慢放下。',
    safetyNotes: '如果无法控制，可以屈膝完成。不要快速摔回地面。',
  },
  sit_up: {
    name: '仰卧起坐',
    instructions: '仰卧，屈膝，双脚固定或平放。向上卷起直到胸部接近膝盖，然后缓慢躺回。',
    safetyNotes: '不要拉扯颈部。脊柱逐节卷起和放下。',
  },
  machine_crunch: {
    name: '卷腹（器械）',
    instructions: '坐进器械，将靠垫调到胸部或肩部高度。让肋骨靠向髋部，向前卷腹，然后缓慢还原。',
    safetyNotes: '选择能控制住的重量。用脊柱带动动作，而不是用手臂推。',
  },
  flutter_kick: {
    name: '交替踢腿',
    instructions: '仰卧，双手垫在髋部下方，双腿伸直略离地面。双腿以小幅度快速上下交替踢动。记录持续的秒数。',
    safetyNotes: '下背部保持贴地。如果下背开始反弓，把腿抬高一些。',
  },
  scissor_kick: {
    name: '剪刀腿',
    instructions: '仰卧，双腿伸直并略微抬离地面。双腿以稳定的节奏左右交叉。记录持续的秒数。',
    safetyNotes: '下背部紧贴地面。失去控制时停止。',
  },
  russian_twist: {
    name: '俄罗斯转体',
    instructions: '屈膝坐下，背部挺直并略微后倾。躯干左右转动，每次触碰髋部旁边的地面或重物。',
    safetyNotes: '从肋骨处转动，而不只是转动手臂。如果背部弯曲，把双脚放在地上。',
  },
  bicycle_crunch: {
    name: '自行车卷腹',
    instructions: '仰卧，双手轻放在头部两侧。一侧肘部靠向对侧膝盖，同时伸直另一条腿，然后换边。',
    safetyNotes: '缓慢有控制地进行，不要用手拉扯颈部。',
  },
  side_plank: {
    name: '侧平板支撑',
    instructions: '侧卧，肘部位于肩部正下方。抬起髋部，使身体从头到脚成一条直线并保持。记录坚持的秒数。',
    safetyNotes: '髋部保持高位，不要下塌。姿势变形时停止。',
  },
  cable_woodchopper: {
    name: '绳索伐木（由上至下）',
    instructions: '将绳索调到高位，侧身站立。转动躯干，将把手向下斜拉过身体至对侧髋部，然后缓慢还原。',
    safetyNotes: '转体时后脚随之转动。手臂保持伸展，背部保持中立。',
  },
  low_high_woodchopper: {
    name: '绳索伐木（由下至上）',
    instructions: '将绳索调到低位，侧身站立。转动躯干，将把手向上斜拉过身体至对侧肩部上方，然后缓慢还原。',
    safetyNotes: '髋部与躯干同步转动。使用较轻的重量以保持控制。',
  },
  side_bend: {
    name: '哑铃体侧屈',
    instructions: '站直，单手持一只哑铃。身体向正侧方弯曲，让哑铃沿腿下滑，然后用对侧发力回到直立。',
    safetyNotes: '只向侧面弯曲，不要前倾或后仰。使用适中的重量。',
  },
  heel_touch: {
    name: '仰卧摸脚跟',
    instructions: '仰卧，屈膝，肩部抬离地面。左右交替伸手，用同侧手触碰同侧脚跟。',
    safetyNotes: '颈部放松，下巴微收。不要拉扯头部。',
  },
  dead_bug: {
    name: '死虫式',
    instructions: '仰卧，双臂向上伸直，膝盖位于髋部正上方。缓慢将对侧手臂和腿向地面放低，还原后换边。',
    safetyNotes: '下背部紧贴地面。动作缓慢，伸展时呼气。',
  },
  bird_dog: {
    name: '鸟狗式',
    instructions: '双手双膝着地。一侧手臂向前、对侧腿向后伸直，停顿，然后还原并换边。',
    safetyNotes: '髋部保持水平，背部平直。腿不要抬得过高。',
  },
  hollow_hold: {
    name: '空心支撑',
    instructions: '仰卧，下背部压向地面，将手臂、肩部和双腿略微抬离地面。记录坚持的秒数。',
    safetyNotes: '如果下背部离地，就屈膝或把腿抬高。姿势变形时停止。',
  },
  stomach_vacuum: {
    name: '腹部真空',
    instructions: '空腹进行这项呼吸练习。完全呼气，然后将肚脐向脊柱方向收紧，轻轻呼吸并保持。记录坚持的秒数。',
    safetyNotes: '不要长时间屏气。感到头晕或眩晕时停止。',
  },
  bear_hold: {
    name: '熊爬静态支撑',
    instructions: '双手双膝着地，双手位于肩部正下方。将膝盖抬离地面几厘米，背部保持平直。记录坚持的秒数。',
    safetyNotes: '背部保持平直，平稳呼吸。姿势走样时将膝盖放下。',
  },
  pallof_press: {
    name: '帕洛夫推',
    instructions: '侧身站在调到胸部高度的绳索旁，把手握在胸前。将其向正前方推出，保持片刻不转体，然后收回。',
    safetyNotes: '不要让绳索把身体拉转。双脚与髋同宽站立以保持平衡。',
  },
  ball_rollout: {
    name: '瑞士球前滚',
    instructions: '跪姿，前臂放在瑞士球上。将球向前滚动，身体伸展到能控制的最远处，然后拉回起始位置。',
    safetyNotes: '髋部保持在一条线上，下背部不要塌陷。从小幅度开始。',
  },
  plank_shoulder_tap: {
    name: '平板支撑触肩',
    instructions: '以高位平板支撑开始，双脚宽于髋。抬起一只手触碰对侧肩膀，放回后换边。',
    safetyNotes: '髋部保持稳定、水平。如果身体左右晃动，把双脚分得更开。',
  },
  mountain_climber: {
    name: '登山跑',
    instructions: '以高位平板支撑开始，双手位于肩部正下方。将一侧膝盖向胸部提起，然后以跑步节奏快速换腿。记录持续的秒数。',
    safetyNotes: '髋部保持低位，肩部位于双手上方。姿势变形时放慢速度。',
  },
  suitcase_carry: {
    name: '单侧负重行走',
    instructions: '单手提一只重哑铃于体侧。身体保持直立行走，不要向重物一侧倾斜，然后换手。记录负重行走的秒数。',
    safetyNotes: '站直，不要倾斜。提起和放下重量时背部保持挺直。',
  },

  // ── 臀部 ──
  smith_hip_thrust: {
    name: '臀推（史密斯机）',
    instructions: '上背部靠在凳子上，史密斯杠铃位于髋部上方并加上护垫。髋部向上推起直到身体成一条直线，夹紧臀部，然后放下。',
    safetyNotes: '使用杠铃护垫。下巴微收，顶端不要让下背部反弓。',
  },
  db_hip_thrust: {
    name: '哑铃臀推',
    instructions: '上背部靠在凳子上，哑铃放在髋部。髋部向上推起，直到从膝盖到肩部成一条直线，夹紧臀部，然后放下。',
    safetyNotes: '双手稳住哑铃。下背部不要过度反弓。',
  },
  single_leg_glute_bridge: {
    name: '单腿臀桥',
    instructions: '仰卧，一侧屈膝，另一条腿抬起。用着地的脚跟发力抬起髋部，夹紧臀部，然后缓慢放下。',
    safetyNotes: '髋部保持水平。用髋部发力，而不是用下背部。',
  },
  sumo_deadlift: {
    name: '相扑硬拉',
    instructions: '宽站距，脚尖外展，双手在膝盖内侧握杠。像把地面推开一样站直，然后有控制地放下杠铃。',
    safetyNotes: '背部保持中立，杠铃贴近身体。膝盖向外推，与脚尖方向一致。',
  },
  machine_glute_kickback: {
    name: '臀部后踢（器械）',
    instructions: '在器械上就位，一只脚踩在踏板或靠垫上。夹紧臀部将腿向后上方推，然后缓慢还原。',
    safetyNotes: '不要靠反弓下背部来推动重量。保持受控的节奏。',
  },
  donkey_kick: {
    name: '驴踢',
    instructions: '双手双膝着地。一侧膝盖保持 90 度弯曲，夹紧臀部将该脚向天花板抬起，然后放下。',
    safetyNotes: '背部保持平直，髋部端正。不要甩腿。',
  },
  standing_kickback: {
    name: '站姿臀部后踢',
    instructions: '站直，扶住墙壁或支撑物。夹紧臀部将一条腿向正后方推，停顿，然后缓慢还原。',
    safetyNotes: '上身保持不动。不要为了踢得更高而反弓下背部。',
  },
  frog_pump: {
    name: '青蛙臀桥',
    instructions: '仰卧，双脚脚掌相对，膝盖向两侧大幅打开。夹紧臀部将髋部向上推起，然后放下。',
    safetyNotes: '用髋部发力，而不是下背部。动作保持流畅。',
  },
  reverse_lunge: {
    name: '后撤弓步',
    instructions: '站直，一只脚向后迈。后侧膝盖向地面下降，然后用前脚跟发力回到站立。',
    safetyNotes: '前侧膝盖与脚尖方向一致。如需保持平衡，可扶住支撑物。',
  },
  step_up: {
    name: '登阶',
    instructions: '将一只脚放在稳固的跳箱或凳子上。用该脚跟发力站上去，然后有控制地缓慢走下。',
    safetyNotes: '使用稳固的跳箱。用上方的腿发力，不要用下方的脚蹬地跳起。',
  },
  lateral_step_up: {
    name: '侧向登阶',
    instructions: '侧身站在跳箱旁，将靠近的一只脚放到箱上。用该脚发力站起，然后缓慢下来。',
    safetyNotes: '使用稳固且较低的跳箱。膝盖与脚尖方向保持一致。',
  },
  curtsy_lunge: {
    name: '屈膝礼弓步',
    instructions: '站直，一条腿向后斜跨到另一条腿后方。双膝弯曲下蹲，然后推回站立。',
    safetyNotes: '前侧膝盖位于脚尖上方。先用小步幅找到平衡。',
  },
  clamshell: {
    name: '蚌式开合',
    instructions: '将弹力带套在膝盖上方，屈膝侧卧。双脚并拢，打开上方膝盖，然后缓慢合上。',
    safetyNotes: '髋部不要向后翻转。动作幅度小而受控。',
  },
  fire_hydrant: {
    name: '消防栓式',
    instructions: '双手双膝着地。将一侧弯曲的膝盖向侧面尽量抬高，身体不要倾斜，然后缓慢放下。',
    safetyNotes: '背部保持平直，重量均匀分布在双手上。',
  },
  banded_lateral_walk: {
    name: '弹力带侧向行走',
    instructions: '将弹力带套在膝盖上方或脚踝处。膝盖微屈，保持弹力带张力向侧面迈步。每侧的步数计为次数。',
    safetyNotes: '膝盖保持向外推。双脚不要完全并拢。',
  },
  monster_walk: {
    name: '怪兽走',
    instructions: '将弹力带套在膝盖上方或脚踝处。保持半蹲姿势，以宽幅的斜向步伐向前走，保持弹力带张力。',
    safetyNotes: '膝盖向外推，背部挺直。步幅小而受控。',
  },

  // ── 股四头肌 ──
  smith_squat: {
    name: '史密斯机深蹲',
    instructions: '将杠铃扛在上背部，双脚略站在杠铃前方。下蹲至大腿接近平行于地面，然后蹲起。',
    safetyNotes: '设置好安全挡块。膝盖与脚尖方向一致。',
  },
  narrow_leg_press: {
    name: '窄距腿举',
    instructions: '坐在腿举机上，双脚并拢放在踏板中间。下放踏板直到膝盖弯曲，然后推回。',
    safetyNotes: '顶端不要锁死膝盖。下背部贴紧靠垫。',
  },
  forward_lunge: {
    name: '前跨弓步',
    instructions: '站直，一只脚向前迈出。后侧膝盖向地面下降，然后用前脚蹬地回到站立。',
    safetyNotes: '步幅要足够大，使前侧膝盖保持在脚的上方。',
  },
  sissy_squat: {
    name: '西斯深蹲',
    instructions: '扶住支撑物，踮起前脚掌。身体后倾，下蹲时让膝盖向前移动，然后推回起始位置。',
    safetyNotes: '初期使用较小的幅度。膝盖疼痛时停止。',
  },
  wall_sit: {
    name: '靠墙静蹲',
    instructions: '背部靠墙，向下滑动直到膝盖弯曲接近 90 度。双脚平放并保持。记录坚持的秒数。',
    safetyNotes: '膝盖位于脚踝上方。如果膝盖疼痛，蹲得高一些。',
  },
  spanish_squat: {
    name: '西班牙深蹲',
    instructions: '将一条结实的弹力带固定在立柱上，套在膝盖后方。身体靠向弹力带，上身保持直立下蹲，然后站起。',
    safetyNotes: '后倾之前确保弹力带固定牢靠。',
  },
  jump_squat: {
    name: '深蹲跳',
    instructions: '双脚与肩同宽站立。下蹲，然后爆发式向上跳起。屈膝轻柔落地，接着进入下一次。',
    safetyNotes: '用前脚掌轻声落地。膝盖与脚尖方向一致。',
  },
  chair_squat: {
    name: '椅子深蹲',
    instructions: '站在一把稳固的椅子前。向后向下坐，直到轻轻碰到椅面，然后用脚跟发力站起。',
    safetyNotes: '使用不会滑动的稳固椅子。不要重重坐到椅子上。',
  },
  burpee: {
    name: '波比跳',
    instructions: '从站姿下蹲，双手撑地。双脚向后跳成平板支撑，再跳回，然后站起或向上跳起。',
    safetyNotes: '平板支撑时髋部不要下塌。想降低难度可以用后撤步代替跳跃。',
  },

  // ── 腘绳肌 ──
  stiff_leg_deadlift: {
    name: '直腿硬拉',
    instructions: '杠铃置于大腿前方，膝盖几乎伸直站立。屈髋将杠铃沿腿下放，然后站起。',
    safetyNotes: '背部保持中立。下放幅度以腘绳肌允许的范围为限。',
  },
  standing_leg_curl: {
    name: '站姿腿弯举',
    instructions: '站在器械中，挡垫位于一侧脚踝后方。将脚跟向臀部弯举，挤压，然后缓慢放下。',
    safetyNotes: '髋部贴住靠垫保持不动。不要甩腿。',
  },
  nordic_curl: {
    name: '北欧挺',
    instructions: '跪姿，脚踝被牢牢固定。从膝盖到头部保持一条直线，尽可能缓慢地向前倒下，然后推回。',
    safetyNotes: '用双手接住自己。从小幅度开始，逐步增加。',
  },
  glute_ham_raise: {
    name: '臀腿抬升（GHD）',
    instructions: '在 GHD 上就位，双脚固定，膝盖放在靠垫上。有控制地将身体向前放低，然后用腘绳肌发力卷回。',
    safetyNotes: '调整靠垫以适合腿长。身体保持一条直线。',
  },
  single_leg_rdl: {
    name: '单腿罗马尼亚硬拉',
    instructions: '手持一只哑铃，单腿站立。屈髋前倾，让悬空的腿向后伸，直到身体接近水平，然后站起。',
    safetyNotes: '髋部保持端正，背部平直。如需保持平衡，可扶住支撑物。',
  },
  cable_pull_through: {
    name: '绳索后拉',
    instructions: '背对低位绳索，绳索把手位于两腿之间。屈髋向后，然后髋部向前推站直并夹紧臀部。',
    safetyNotes: '背部保持中立。用髋部发力，而不是用手臂拉。',
  },
  ball_hamstring_curl: {
    name: '瑞士球腿弯举',
    instructions: '仰卧，脚跟放在瑞士球上并抬起髋部。用脚跟将球向身体方向勾回，然后推出去。',
    safetyNotes: '整组过程中髋部保持抬起。先用双腿练习，再尝试单腿。',
  },
  slider_hamstring_curl: {
    name: '滑盘腿弯举',
    instructions: '仰卧，脚跟放在滑盘或光滑地面的毛巾上。抬起髋部，缓慢将脚跟向外滑出，然后拉回。',
    safetyNotes: '缓慢滑出。髋部保持抬起，腘绳肌抽筋时停止。',
  },
  inchworm: {
    name: '尺蠖爬行',
    instructions: '站直，屈髋前倾将双手放到地面。双手向前爬到平板支撑姿势，然后双脚走向双手并站起。',
    safetyNotes: '根据需要屈膝。平板支撑时髋部不要下塌。',
  },

  // ── 内收肌 ──
  hip_adduction: {
    name: '髋内收（器械）',
    instructions: '坐进器械，靠垫位于膝盖内侧。双腿向内夹紧，停顿，然后缓慢打开。',
    safetyNotes: '从感觉舒适的幅度开始。不要让重量猛地把双腿拉开。',
  },
  cable_adduction: {
    name: '绳索髋内收',
    instructions: '在低位绳索上挂上脚踝带，侧身站立。将靠近的一条腿拉过另一条腿的前方，然后缓慢还原。',
    safetyNotes: '扶住支撑物保持平衡。上身保持不动。',
  },
  side_lying_adduction: {
    name: '侧卧髋内收',
    instructions: '侧卧，上方腿弯曲，脚放在前方。将伸直的下方腿抬离地面，然后缓慢放下。',
    safetyNotes: '身体保持一条直线。动作缓慢，不要向后翻。',
  },
  copenhagen_plank: {
    name: '哥本哈根平板支撑',
    instructions: '侧卧，上方腿放在凳子上，肘部位于肩部正下方。抬起髋部使身体成一条直线并保持。记录坚持的秒数。',
    safetyNotes: '先把膝盖而不是脚放在凳子上。腹股沟疼痛时停止。',
  },
  sumo_squat: {
    name: '相扑深蹲',
    instructions: '宽站距，脚尖外展。膝盖向外推着下蹲，保持挺胸，然后站起。',
    safetyNotes: '膝盖与脚尖方向一致。不要蹲得比舒适范围更深。',
  },
  cossack_squat: {
    name: '哥萨克深蹲',
    instructions: '以很宽的站距站立。将重心移到一侧腿上下蹲，另一条腿伸直、脚尖朝上，然后换边。',
    safetyNotes: '只蹲到能控制的深度。弯曲腿的脚跟保持着地。',
  },
  lateral_lunge: {
    name: '侧弓步',
    instructions: '站直，向侧面迈一大步。该侧膝盖弯曲、髋部向后坐，另一条腿保持伸直，然后推回。',
    safetyNotes: '弯曲的膝盖位于脚尖上方，保持挺胸。',
  },
  band_adduction: {
    name: '弹力带髋内收',
    instructions: '将弹力带低位固定在立柱上，套住靠近的脚踝。将腿向内拉过身体，然后缓慢还原。',
    safetyNotes: '检查弹力带是否固定牢靠。扶住支撑物保持平衡。',
  },

  // ── 外展肌 ──
  cable_abduction: {
    name: '绳索髋外展',
    instructions: '在低位绳索上挂上脚踝带，侧身站立，将远侧的腿套上。将该腿向侧面抬起，然后缓慢还原。',
    safetyNotes: '扶住支撑物，上身保持直立。不要为了抬得更高而倾斜身体。',
  },
  side_lying_leg_raise: {
    name: '侧卧抬腿',
    instructions: '侧卧，双腿伸直并叠放。将上方腿向上抬起，脚尖朝前，然后缓慢放下。',
    safetyNotes: '髋部不要向后翻。动作缓慢且受控。',
  },
  side_plank_abduction: {
    name: '侧平板支撑抬腿',
    instructions: '以肘撑做侧平板支撑，身体保持笔直。将上方腿抬起再放下，髋部始终保持抬起。',
    safetyNotes: '髋部保持高位。如果完整版本太难，可以改为跪膝支撑。',
  },
  band_abduction: {
    name: '弹力带髋外展',
    instructions: '将弹力带套在膝盖上方。坐姿或站姿，膝盖对抗弹力带向外推，停顿，然后缓慢还原。',
    safetyNotes: '动作保持受控。不要让弹力带把膝盖快速拉回。',
  },

  // ── 小腿 ──
  leg_press_calf_raise: {
    name: '腿举机提踵',
    instructions: '坐在腿举机上，前脚掌踩在踏板下缘。绷脚尖推动踏板，然后缓慢放低脚跟。',
    safetyNotes: '保持安全锁开启，膝盖微屈。确保双脚不会滑脱。',
  },
  smith_calf_raise: {
    name: '提踵（史密斯机）',
    instructions: '站在杠铃下方，前脚掌踩在台阶上。尽量抬高脚跟，然后缓慢降到台阶以下。',
    safetyNotes: '使用稳固的台阶并设置好安全挡块。控制好底部的拉伸。',
  },
  single_leg_calf_raise: {
    name: '单腿提踵',
    instructions: '单脚站在台阶上，扶墙保持平衡。脚跟降到台阶以下，然后尽量向上抬起。',
    safetyNotes: '扶住支撑物保持平衡。控制好底部的拉伸。',
  },
  donkey_calf_raise: {
    name: '驴式提踵',
    instructions: '在器械上屈髋就位，前脚掌踩在踏台上。放低脚跟，然后尽量抬高。',
    safetyNotes: '背部保持平直。控制好底部的拉伸。',
  },
  bodyweight_calf_raise: {
    name: '徒手提踵',
    instructions: '双脚与髋同宽站在地面或台阶上。尽量踮起前脚掌，停顿，然后缓慢放下。',
    safetyNotes: '如有需要，扶墙保持平衡。动作缓慢，不要弹震。',
  },
  tibialis_raise: {
    name: '胫骨前肌勾脚',
    instructions: '背靠墙站立，脚跟在身前约一步远。将脚尖尽量向上勾起，然后缓慢放下。',
    safetyNotes: '脚跟离墙更近可以降低难度。动作保持流畅。',
  },
  farmers_walk_toes: {
    name: '踮脚农夫行走',
    instructions: '双手各持一只哑铃于体侧。踮起前脚掌，以小步伐行走，脚跟保持抬起。记录负重行走的秒数。',
    safetyNotes: '选择畅通平整的路线。脚跟落下或握力不足时，放下重量。',
  },

  // ── 颈部 ──
  neck_flexion: {
    name: '颈部屈曲',
    instructions: '坐直或站直。以小幅度缓慢将下巴向胸部低下，然后还原。最多只在额头上用手施加轻微阻力。',
    safetyNotes: '动作缓慢，切勿使用大重量。感到疼痛、头晕或刺麻时停止。',
  },
  neck_extension: {
    name: '颈部伸展',
    instructions: '坐直或站直。以小幅度缓慢将头向后仰，然后回到中立位。最多只在后脑用手施加轻微阻力。',
    safetyNotes: '保持小幅度，切勿大负荷。感到疼痛、头晕或刺麻时停止。',
  },
  lateral_neck_flexion: {
    name: '颈部侧屈',
    instructions: '坐直或站直。以小幅度缓慢将一侧耳朵向肩部倾斜，然后还原并换边。最多只用手施加轻微阻力。',
    safetyNotes: '沉肩，动作轻柔。感到疼痛、头晕或刺麻时停止。',
  },
  neck_isometric: {
    name: '颈部等长收缩',
    instructions: '坐直，将一只手放在额头、后脑或头部侧面。头部不动，轻轻向手的方向用力。记录坚持的秒数。',
    safetyNotes: '只用轻微的力量，保持呼吸。感到疼痛、头晕或刺麻时停止。',
  },
  neck_rotation: {
    name: '颈部旋转',
    instructions: '坐直或站直。在舒适范围内缓慢转头，看向一侧肩膀后方，回到正中，然后转向另一侧。',
    safetyNotes: '动作缓慢，不要强行转到极限。感到疼痛、头晕或刺麻时停止。',
  },
  chin_tuck: {
    name: '收下巴',
    instructions: '坐直或站直，目视前方。轻轻将下巴向正后方收，做出双下巴，保持片刻，然后放松。',
    safetyNotes: '动作轻柔，不要低头。感到疼痛、头晕或刺麻时停止。',
  },

  // ── 体能 ──
  jumping_jack: {
    name: '开合跳',
    instructions: '双脚并拢站立，双臂放在体侧。跳开双脚，同时双臂举过头顶，然后跳回。记录持续的秒数。',
    safetyNotes: '用前脚掌轻柔落地。想降低冲击，可以用迈步代替跳跃。',
  },
  high_knees: {
    name: '高抬腿',
    instructions: '原地跑步，将膝盖抬到髋部高度，同时摆动手臂。保持前脚掌着地。记录持续的秒数。',
    safetyNotes: '轻柔落地，身体保持直立。节奏乱了就放慢速度。',
  },
  bear_crawl: {
    name: '熊爬',
    instructions: '双手双脚着地，膝盖略离地面。对侧手脚同时移动向前爬，背部保持平直。记录持续的秒数。',
    safetyNotes: '髋部保持低而水平。选择畅通的路线，步幅要小。',
  },
};
