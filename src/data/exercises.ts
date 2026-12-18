import type { Exercise } from '../domain/models';
import { EXERCISE_SEED_MORE } from './exercisesMore';

/**
 * Curated starter library. IDs are stable strings so plans/templates can
 * reference them and future migrations can update entries in place.
 * Instructions are general cues, not a substitute for in-person coaching.
 */
type Seed = Omit<Exercise, 'isCustom' | 'imageRef'>;

const BB = 2.5; // barbell / machine / cable increment (kg)
const DB = 2; // dumbbell increment per hand (kg)

const CORE_SEED: Seed[] = [
  // ---------- Chest ----------
  {
    id: 'bench_press', name: 'Barbell Bench Press', primaryMuscle: 'chest', secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Lie on the bench with eyes under the bar. Grip slightly wider than shoulders, shoulder blades pulled back. Lower the bar to mid-chest with control, then press up and slightly back.',
    safetyNotes: 'Use a spotter or safety arms when training close to failure. Keep feet planted and avoid bouncing the bar off the chest.',
  },
  {
    id: 'incline_db_press', name: 'Incline Dumbbell Press', primaryMuscle: 'chest', secondaryMuscles: ['shoulders', 'triceps'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Set the bench to about 30°. Press the dumbbells up over the upper chest, then lower them to the sides of the chest with elbows slightly tucked.',
    safetyNotes: 'Bring the dumbbells to your chest before lying back and before sitting up.',
  },
  {
    id: 'db_bench_press', name: 'Dumbbell Bench Press', primaryMuscle: 'chest', secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Lie flat, dumbbells above the chest. Lower under control until you feel a stretch in the chest, then press back up.',
    safetyNotes: 'Control the bottom position; avoid letting the elbows drop far below the bench.',
  },
  {
    id: 'incline_bench_press', name: 'Incline Barbell Bench Press', primaryMuscle: 'chest', secondaryMuscles: ['shoulders', 'triceps'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'On an incline bench, lower the bar to the upper chest and press back up over the shoulders.',
    safetyNotes: 'Use safety arms or a spotter when close to failure.',
  },
  {
    id: 'machine_chest_press', name: 'Machine Chest Press', primaryMuscle: 'chest', secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'machine', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Adjust the seat so handles are at mid-chest height. Press forward until arms are nearly straight, then return slowly.',
    safetyNotes: 'Keep your back against the pad throughout.',
  },
  {
    id: 'cable_fly', name: 'Cable Fly', primaryMuscle: 'chest', secondaryMuscles: ['shoulders'],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'With a slight bend in the elbows, bring the handles together in a wide arc in front of the chest, then open back up under control.',
    safetyNotes: 'Keep the elbow angle fixed; don’t turn it into a press.',
  },
  {
    id: 'push_up', name: 'Push-Up', primaryMuscle: 'chest', secondaryMuscles: ['triceps', 'shoulders', 'core'],
    equipment: 'bodyweight', loadType: 'bodyweight', mechanic: 'compound', weightIncrementKg: 2.5,
    instructions: 'Hands slightly wider than shoulders, body in a straight line. Lower the chest toward the floor and push back up.',
    safetyNotes: 'Elevate the hands to make it easier. Keep hips from sagging.',
  },
  {
    id: 'dip', name: 'Dip', primaryMuscle: 'chest', secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'bodyweight', loadType: 'bodyweight', mechanic: 'compound', weightIncrementKg: 2.5,
    instructions: 'Support yourself on parallel bars, lean slightly forward and lower until the shoulders are just below the elbows, then press up.',
    safetyNotes: 'Only go as deep as is comfortable for your shoulders.',
  },
  {
    id: 'assisted_dip', name: 'Assisted Dip (Machine)', primaryMuscle: 'chest', secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'machine', loadType: 'assisted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Kneel on the assist pad and perform a dip. More assistance makes it easier.',
    safetyNotes: 'Step on and off the pad carefully.',
  },

  // ---------- Back ----------
  {
    id: 'deadlift', name: 'Deadlift', primaryMuscle: 'back', secondaryMuscles: ['hamstrings', 'glutes', 'core'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Bar over mid-foot. Hinge to grip it, brace, and push the floor away while keeping the bar close. Stand tall, then lower with control.',
    safetyNotes: 'Keep a neutral spine and the bar close to the body. Learn the movement with light loads first.',
  },
  {
    id: 'barbell_row', name: 'Barbell Row', primaryMuscle: 'back', secondaryMuscles: ['biceps', 'shoulders'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Hinge forward with a flat back. Pull the bar toward the lower ribs, squeezing the shoulder blades, then lower under control.',
    safetyNotes: 'Keep the torso angle steady; avoid jerking the weight up.',
  },
  {
    id: 'db_row', name: 'One-Arm Dumbbell Row', primaryMuscle: 'back', secondaryMuscles: ['biceps', 'shoulders'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Support yourself on a bench. Pull the dumbbell toward the hip, then lower until the arm is straight.',
    safetyNotes: 'Keep the back flat and avoid twisting the torso.',
  },
  {
    id: 'lat_pulldown', name: 'Lat Pulldown', primaryMuscle: 'back', secondaryMuscles: ['biceps'],
    equipment: 'cable', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Grip the bar slightly wider than shoulders. Pull it to the upper chest by driving the elbows down, then return slowly.',
    safetyNotes: 'Avoid leaning far back or pulling behind the neck.',
  },
  {
    id: 'pull_up', name: 'Pull-Up', primaryMuscle: 'back', secondaryMuscles: ['biceps', 'core'],
    equipment: 'bodyweight', loadType: 'bodyweight', mechanic: 'compound', weightIncrementKg: 2.5,
    instructions: 'Hang with an overhand grip. Pull until the chin clears the bar, then lower to a full hang under control.',
    safetyNotes: 'Use the assisted variation or bands if you can’t yet do full reps.',
  },
  {
    id: 'assisted_pull_up', name: 'Assisted Pull-Up (Machine)', primaryMuscle: 'back', secondaryMuscles: ['biceps'],
    equipment: 'machine', loadType: 'assisted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Kneel or stand on the assist platform and perform a pull-up. More assistance makes it easier.',
    safetyNotes: 'Step on and off the platform carefully.',
  },
  {
    id: 'seated_cable_row', name: 'Seated Cable Row', primaryMuscle: 'back', secondaryMuscles: ['biceps', 'shoulders'],
    equipment: 'cable', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Sit tall, pull the handle to the stomach while squeezing the shoulder blades, then let the arms extend fully.',
    safetyNotes: 'Keep the torso mostly still; avoid rocking.',
  },
  {
    id: 'chest_supported_row', name: 'Chest-Supported Row', primaryMuscle: 'back', secondaryMuscles: ['biceps', 'shoulders'],
    equipment: 'machine', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Chest against the pad, pull the handles back until elbows pass the torso, then return slowly.',
    safetyNotes: 'Keep your chest in contact with the pad.',
  },
  {
    id: 'inverted_row', name: 'Inverted Row', primaryMuscle: 'back', secondaryMuscles: ['biceps', 'core'],
    equipment: 'bodyweight', loadType: 'bodyweight', mechanic: 'compound', weightIncrementKg: 2.5,
    instructions: 'Hang under a bar or rings with a straight body. Pull the chest to the bar, then lower under control.',
    safetyNotes: 'Bend the knees to make it easier.',
  },

  // ---------- Shoulders ----------
  {
    id: 'overhead_press', name: 'Overhead Press', primaryMuscle: 'shoulders', secondaryMuscles: ['triceps', 'core'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Standing, bar at the front of the shoulders. Brace and press overhead, moving the head back slightly to clear the bar, then lower.',
    safetyNotes: 'Avoid excessive lower-back arching; squeeze the glutes.',
  },
  {
    id: 'db_shoulder_press', name: 'Dumbbell Shoulder Press', primaryMuscle: 'shoulders', secondaryMuscles: ['triceps'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Seated or standing, press the dumbbells from shoulder height to overhead, then lower with control.',
    safetyNotes: 'Use a back-supported bench if you tend to arch.',
  },
  {
    id: 'lateral_raise', name: 'Dumbbell Lateral Raise', primaryMuscle: 'shoulders', secondaryMuscles: [],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: 1,
    instructions: 'With a slight elbow bend, raise the dumbbells out to the sides to about shoulder height, then lower slowly.',
    safetyNotes: 'Use light weights; avoid swinging.',
  },
  {
    id: 'cable_lateral_raise', name: 'Cable Lateral Raise', primaryMuscle: 'shoulders', secondaryMuscles: [],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: 1.25,
    instructions: 'Stand side-on to a low pulley, raise the handle out to the side to shoulder height, then lower slowly.',
    safetyNotes: 'Keep the movement smooth and controlled.',
  },
  {
    id: 'face_pull', name: 'Face Pull', primaryMuscle: 'shoulders', secondaryMuscles: ['back'],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'With a rope at face height, pull toward the face while spreading the rope and rotating the hands back.',
    safetyNotes: 'Use moderate loads and keep the shoulders down.',
  },
  {
    id: 'rear_delt_fly', name: 'Reverse Pec Deck', primaryMuscle: 'shoulders', secondaryMuscles: ['back'],
    equipment: 'machine', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Facing the pad, move the handles back in a wide arc, leading with the elbows, then return slowly.',
    safetyNotes: 'Keep the chest on the pad.',
  },

  // ---------- Biceps ----------
  {
    id: 'barbell_curl', name: 'Barbell Curl', primaryMuscle: 'biceps', secondaryMuscles: [],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Elbows at your sides, curl the bar up toward the shoulders, then lower fully.',
    safetyNotes: 'Avoid swinging the torso to lift the weight.',
  },
  {
    id: 'db_curl', name: 'Dumbbell Curl', primaryMuscle: 'biceps', secondaryMuscles: [],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: DB,
    instructions: 'Curl the dumbbells while turning palms up, then lower under control to full extension.',
    safetyNotes: 'Keep elbows close to the body.',
  },
  {
    id: 'hammer_curl', name: 'Hammer Curl', primaryMuscle: 'biceps', secondaryMuscles: [],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: DB,
    instructions: 'With palms facing each other, curl the dumbbells up and lower slowly.',
    safetyNotes: 'Avoid swinging.',
  },
  {
    id: 'cable_curl', name: 'Cable Curl', primaryMuscle: 'biceps', secondaryMuscles: [],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Facing a low pulley, curl the bar or handle up, then lower slowly.',
    safetyNotes: 'Keep the elbows still.',
  },

  // ---------- Triceps ----------
  {
    id: 'triceps_pushdown', name: 'Triceps Pushdown', primaryMuscle: 'triceps', secondaryMuscles: [],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Elbows at your sides, push the bar or rope down until the arms are straight, then return slowly.',
    safetyNotes: 'Keep elbows pinned; don’t lean over the weight.',
  },
  {
    id: 'overhead_triceps_ext', name: 'Overhead Cable Triceps Extension', primaryMuscle: 'triceps', secondaryMuscles: [],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Facing away from the pulley, extend the arms overhead from a bent-elbow position, then return slowly.',
    safetyNotes: 'Use a staggered stance for balance.',
  },
  {
    id: 'skull_crusher', name: 'EZ-Bar Skull Crusher', primaryMuscle: 'triceps', secondaryMuscles: [],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Lying on a bench, lower the bar toward the forehead or behind the head by bending the elbows, then extend.',
    safetyNotes: 'Use moderate loads and control the lowering phase.',
  },
  {
    id: 'close_grip_bench', name: 'Close-Grip Bench Press', primaryMuscle: 'triceps', secondaryMuscles: ['chest', 'shoulders'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Bench press with hands about shoulder-width apart, keeping the elbows closer to the body.',
    safetyNotes: 'Use a spotter or safety arms near failure.',
  },

  // ---------- Quads ----------
  {
    id: 'back_squat', name: 'Barbell Back Squat', primaryMuscle: 'quads', secondaryMuscles: ['glutes', 'core'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Bar on the upper back, feet about shoulder-width. Brace, sit down between the hips to a comfortable depth, then stand up.',
    safetyNotes: 'Squat inside a rack with safety bars set just below your bottom position.',
  },
  {
    id: 'front_squat', name: 'Front Squat', primaryMuscle: 'quads', secondaryMuscles: ['glutes', 'core'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Bar resting on the front of the shoulders, elbows high. Squat down keeping the torso upright, then stand.',
    safetyNotes: 'Use safety bars. Drop the bar forward if you lose position.',
  },
  {
    id: 'goblet_squat', name: 'Goblet Squat', primaryMuscle: 'quads', secondaryMuscles: ['glutes', 'core'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Hold a dumbbell at the chest. Squat down between the knees with an upright torso, then stand.',
    safetyNotes: 'Keep the heels down.',
  },
  {
    id: 'leg_press', name: 'Leg Press', primaryMuscle: 'quads', secondaryMuscles: ['glutes'],
    equipment: 'machine', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: 5,
    instructions: 'Feet shoulder-width on the platform. Lower until the knees are well bent without the lower back lifting, then press.',
    safetyNotes: 'Don’t lock the knees hard at the top; keep the lower back on the pad.',
  },
  {
    id: 'hack_squat', name: 'Hack Squat (Machine)', primaryMuscle: 'quads', secondaryMuscles: ['glutes'],
    equipment: 'machine', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: 5,
    instructions: 'Back against the pad, squat down to a comfortable depth, then drive back up.',
    safetyNotes: 'Engage the safety handles before stepping out.',
  },
  {
    id: 'leg_extension', name: 'Leg Extension', primaryMuscle: 'quads', secondaryMuscles: [],
    equipment: 'machine', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Extend the knees until the legs are straight, pause briefly, then lower slowly.',
    safetyNotes: 'Align the knee with the machine’s pivot point.',
  },
  {
    id: 'bulgarian_split_squat', name: 'Bulgarian Split Squat', primaryMuscle: 'quads', secondaryMuscles: ['glutes'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Rear foot on a bench, lower the back knee toward the floor, then drive up through the front foot.',
    safetyNotes: 'Start with bodyweight to find your balance.',
  },
  {
    id: 'walking_lunge', name: 'Walking Lunge', primaryMuscle: 'quads', secondaryMuscles: ['glutes'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Step forward and lower the back knee toward the floor, then step through into the next rep.',
    safetyNotes: 'Make sure you have a clear path.',
  },
  {
    id: 'bodyweight_squat', name: 'Bodyweight Squat', primaryMuscle: 'quads', secondaryMuscles: ['glutes'],
    equipment: 'bodyweight', loadType: 'bodyweight', mechanic: 'compound', weightIncrementKg: 2.5,
    instructions: 'Feet shoulder-width, sit down between the hips and stand back up.',
    safetyNotes: 'Hold onto support if balance is an issue.',
  },

  // ---------- Hamstrings ----------
  {
    id: 'romanian_deadlift', name: 'Romanian Deadlift', primaryMuscle: 'hamstrings', secondaryMuscles: ['glutes', 'back'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Soft knees, push the hips back and lower the bar along the legs until you feel a hamstring stretch, then stand up.',
    safetyNotes: 'Keep a neutral spine; only go as low as you can without rounding.',
  },
  {
    id: 'db_romanian_deadlift', name: 'Dumbbell Romanian Deadlift', primaryMuscle: 'hamstrings', secondaryMuscles: ['glutes', 'back'],
    equipment: 'dumbbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: DB,
    instructions: 'Hinge at the hips with dumbbells close to the legs until you feel a stretch, then return to standing.',
    safetyNotes: 'Keep the back neutral.',
  },
  {
    id: 'lying_leg_curl', name: 'Lying Leg Curl', primaryMuscle: 'hamstrings', secondaryMuscles: [],
    equipment: 'machine', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Curl the pad toward the glutes, then lower slowly to full extension.',
    safetyNotes: 'Keep hips down on the pad.',
  },
  {
    id: 'seated_leg_curl', name: 'Seated Leg Curl', primaryMuscle: 'hamstrings', secondaryMuscles: [],
    equipment: 'machine', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Curl the pad down and back, then return slowly.',
    safetyNotes: 'Adjust the thigh pad so you stay seated firmly.',
  },

  // ---------- Glutes ----------
  {
    id: 'hip_thrust', name: 'Barbell Hip Thrust', primaryMuscle: 'glutes', secondaryMuscles: ['hamstrings'],
    equipment: 'barbell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: BB,
    instructions: 'Upper back on a bench, bar over the hips. Drive the hips up until the body is straight from shoulders to knees, then lower.',
    safetyNotes: 'Use a pad on the bar. Avoid over-arching at the top.',
  },
  {
    id: 'glute_bridge', name: 'Glute Bridge', primaryMuscle: 'glutes', secondaryMuscles: ['hamstrings'],
    equipment: 'bodyweight', loadType: 'bodyweight', mechanic: 'compound', weightIncrementKg: 2.5,
    instructions: 'Lying on your back, knees bent, drive the hips up and squeeze the glutes, then lower.',
    safetyNotes: 'Keep the movement in the hips, not the lower back.',
  },
  {
    id: 'cable_kickback', name: 'Cable Glute Kickback', primaryMuscle: 'glutes', secondaryMuscles: [],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: 1.25,
    instructions: 'With an ankle strap, kick the leg back and slightly up while keeping the torso still.',
    safetyNotes: 'Hold the machine for balance.',
  },
  {
    id: 'hip_abduction', name: 'Hip Abduction (Machine)', primaryMuscle: 'glutes', secondaryMuscles: [],
    equipment: 'machine', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Push the pads outward with the knees, pause, then return slowly.',
    safetyNotes: 'Use a controlled tempo.',
  },

  // ---------- Calves ----------
  {
    id: 'standing_calf_raise', name: 'Standing Calf Raise', primaryMuscle: 'calves', secondaryMuscles: [],
    equipment: 'machine', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: 5,
    instructions: 'Balls of the feet on the step, lower the heels for a stretch, then rise as high as possible.',
    safetyNotes: 'Pause at the bottom instead of bouncing.',
  },
  {
    id: 'seated_calf_raise', name: 'Seated Calf Raise', primaryMuscle: 'calves', secondaryMuscles: [],
    equipment: 'machine', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: 5,
    instructions: 'Knees under the pad, lower the heels then raise them as high as you can.',
    safetyNotes: 'Control the stretch at the bottom.',
  },

  // ---------- Core ----------
  {
    id: 'plank', name: 'Plank', primaryMuscle: 'core', secondaryMuscles: [],
    equipment: 'bodyweight', loadType: 'timed', mechanic: 'isolation', weightIncrementKg: 2.5,
    instructions: 'Forearms on the floor, body straight from head to heels. Hold while breathing steadily. Log the seconds you hold.',
    safetyNotes: 'Stop when you can’t keep the hips level.',
  },
  {
    id: 'hanging_knee_raise', name: 'Hanging Knee Raise', primaryMuscle: 'core', secondaryMuscles: [],
    equipment: 'bodyweight', loadType: 'bodyweight', mechanic: 'isolation', weightIncrementKg: 2.5,
    instructions: 'Hang from a bar and raise the knees toward the chest, curling the pelvis up, then lower slowly.',
    safetyNotes: 'Avoid swinging.',
  },
  {
    id: 'cable_crunch', name: 'Cable Crunch', primaryMuscle: 'core', secondaryMuscles: [],
    equipment: 'cable', loadType: 'weighted', mechanic: 'isolation', weightIncrementKg: BB,
    instructions: 'Kneeling, hold the rope by your head and crunch the ribs toward the hips, then return.',
    safetyNotes: 'Move through the spine, not the hips.',
  },
  {
    id: 'ab_wheel', name: 'Ab Wheel Rollout', primaryMuscle: 'core', secondaryMuscles: ['shoulders'],
    equipment: 'other', loadType: 'bodyweight', mechanic: 'compound', weightIncrementKg: 2.5,
    instructions: 'From the knees, roll forward while keeping the core braced, then pull back.',
    safetyNotes: 'Only roll out as far as you can without the lower back sagging.',
  },
  {
    id: 'kb_swing', name: 'Kettlebell Swing', primaryMuscle: 'glutes', secondaryMuscles: ['hamstrings', 'core'],
    equipment: 'kettlebell', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: 4,
    instructions: 'Hinge and hike the bell back, then snap the hips forward to swing it to chest height.',
    safetyNotes: 'It’s a hip hinge, not a squat or arm raise.',
  },

  // ---------- Cardio (logged as minutes + optional distance) ----------
  {
    id: 'running', name: 'Running', primaryMuscle: 'quads', secondaryMuscles: ['hamstrings', 'calves', 'glutes'],
    equipment: 'bodyweight', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Outdoors or on a treadmill. Run tall with relaxed shoulders, land softly under your hips and keep a pace you can hold. Log minutes and, if you know it, the distance.',
    safetyNotes: 'Build time and distance gradually. Warm up with a few minutes of easy jogging or walking.',
  },
  {
    id: 'incline_walk', name: 'Incline Treadmill Walk', primaryMuscle: 'glutes', secondaryMuscles: ['quads', 'calves'],
    equipment: 'machine', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Set an incline and a brisk walking speed. Stand tall and swing the arms naturally, without holding the rails.',
    safetyNotes: 'Lower the incline or the speed if you need to hold on. Clip the safety key to your clothes.',
  },
  {
    id: 'cycling', name: 'Cycling (Stationary Bike)', primaryMuscle: 'quads', secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    equipment: 'machine', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Set the seat so the knee is slightly bent at the bottom of the pedal stroke. Pedal smoothly at a steady cadence and adjust the resistance to your effort.',
    safetyNotes: 'A seat that is too low strains the knees. Keep the upper body relaxed.',
  },
  {
    id: 'rowing_machine', name: 'Rowing Machine', primaryMuscle: 'back', secondaryMuscles: ['quads', 'glutes', 'biceps', 'core'],
    equipment: 'machine', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Push with the legs first, then lean back slightly and pull the handle to the lower ribs. Return in reverse order: arms, body, then legs.',
    safetyNotes: 'Keep the back straight and avoid rounding at the catch. Most of the power comes from the legs.',
  },
  {
    id: 'elliptical', name: 'Elliptical Trainer', primaryMuscle: 'quads', secondaryMuscles: ['glutes', 'hamstrings'],
    equipment: 'machine', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Stand tall, push and pull the handles while moving the pedals in a smooth stride. Raise the resistance or the incline to work harder.',
    safetyNotes: 'Keep your whole foot on the pedals and the knees soft.',
  },
  {
    id: 'stair_climber', name: 'Stair Climber', primaryMuscle: 'glutes', secondaryMuscles: ['quads', 'calves'],
    equipment: 'machine', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Step at a steady pace with the whole foot on each step. Stay upright and use the rails only for balance.',
    safetyNotes: 'Start slowly; leaning on the rails takes the work away from the legs.',
  },
  {
    id: 'jump_rope', name: 'Jump Rope', primaryMuscle: 'calves', secondaryMuscles: ['quads', 'shoulders'],
    equipment: 'other', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Turn the rope with the wrists, elbows close to the body. Make small, quick jumps on the balls of the feet.',
    safetyNotes: 'Jump on a forgiving surface and build up the time slowly to spare the calves and shins.',
  },
  {
    id: 'swimming', name: 'Swimming', primaryMuscle: 'back', secondaryMuscles: ['shoulders', 'core', 'triceps'],
    equipment: 'bodyweight', loadType: 'cardio', mechanic: 'compound', weightIncrementKg: 0.5,
    instructions: 'Any stroke at a steady pace. Breathe rhythmically and keep the body long and close to the surface.',
    safetyNotes: 'Swim where it is safe and supervised, and rest at the wall whenever you need to.',
  },
];

/** The whole built-in library: the starter set above plus the extended one. */
export const EXERCISE_SEED: Seed[] = [...CORE_SEED, ...EXERCISE_SEED_MORE];
