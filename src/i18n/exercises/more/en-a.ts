import type { ExerciseTextMap } from '../types';

/** English texts for the extended library, part A (see src/data/exercisesMore.ts). */
export const EXERCISE_TEXT_EN_MORE_A: ExerciseTextMap = {
  // ---------- Chest ----------
  decline_bench_press: {
    name: 'Decline Barbell Bench Press',
    instructions: 'Lie on a decline bench with your legs locked in. Lower the bar to the lower chest with control, then press it back up over the chest.',
    safetyNotes: 'Use a spotter or safety arms. Sit up slowly after the set so you do not get dizzy.',
  },
  decline_db_press: {
    name: 'Decline Dumbbell Press',
    instructions: 'Lie on a decline bench with your legs locked in and a dumbbell in each hand. Lower the weights to the sides of the lower chest, then press them up.',
    safetyNotes: 'Bring the dumbbells to your chest before you sit up. Keep your wrists straight.',
  },
  db_fly: {
    name: 'Dumbbell Fly',
    instructions: 'Lie on a flat bench with the dumbbells above your chest and a slight bend in the elbows. Open the arms wide until you feel a chest stretch, then bring them back together.',
    safetyNotes: 'Use light weights and do not lower the arms below the bench. Keep the elbows slightly bent.',
  },
  incline_db_fly: {
    name: 'Incline Dumbbell Fly',
    instructions: 'Lie on a bench set to a low incline with the dumbbells above your chest. Keep the elbows slightly bent, open the arms in a wide arc, then squeeze them back up.',
    safetyNotes: 'Stop at a comfortable stretch. Going too deep can strain the front of the shoulder.',
  },
  high_low_cable_fly: {
    name: 'High-to-Low Cable Fly',
    instructions: 'Set both pulleys high and stand in the middle with one foot forward. With soft elbows, pull the handles down and together in front of your hips, then return slowly.',
    safetyNotes: 'Keep your chest up and do not let the cables pull your arms too far back.',
  },
  low_high_cable_fly: {
    name: 'Low-to-High Cable Fly',
    instructions: 'Set both pulleys low and stand in the middle. With soft elbows, lift the handles up and together to chest or chin height, then lower them slowly.',
    safetyNotes: 'Use a light weight and do not arch your lower back as you lift.',
  },
  pec_deck: {
    name: 'Pec Deck Fly',
    instructions: 'Sit with your back flat against the pad and the handles at chest height. Bring the handles together in front of you, squeeze the chest, then open them slowly.',
    safetyNotes: 'Set the seat so the handles start level with your chest. Do not let the weight pull your arms too far back.',
  },
  incline_machine_press: {
    name: 'Incline Machine Press',
    instructions: 'Sit with your back against the pad and the handles at upper-chest height. Press the handles forward and up until your arms are almost straight, then return slowly.',
    safetyNotes: 'Keep your shoulder blades back and your back on the pad. Do not lock the elbows hard.',
  },
  smith_bench_press: {
    name: 'Smith Machine Bench Press',
    instructions: 'Set the bench so the bar lines up with your mid-chest. Unhook the bar, lower it to the chest with control, then press it back up.',
    safetyNotes: 'Set the safety stops before you start. Always twist the bar to lock it back on the hooks.',
  },
  wide_push_up: {
    name: 'Wide Push-Up',
    instructions: 'Start in a push-up position with your hands wider than shoulder width. Keep your body in a straight line, lower your chest toward the floor, then push back up.',
    safetyNotes: 'Do not let the hips sag. Do not go so wide that the shoulders hurt.',
  },
  incline_push_up: {
    name: 'Incline Push-Up',
    instructions: 'Put your hands on a bench, box or table and step your feet back. Keep your body straight, lower your chest to the edge, then push back up.',
    safetyNotes: 'Make sure the surface is stable and will not slide. Keep your core tight.',
  },
  decline_push_up: {
    name: 'Decline Push-Up',
    instructions: 'Put your feet on a bench or box and your hands on the floor under your shoulders. Keep your body straight, lower your chest toward the floor, then push up.',
    safetyNotes: 'Do not let your lower back sag. Start with a low box if this is new to you.',
  },
  knee_push_up: {
    name: 'Knee Push-Up',
    instructions: 'Start on your hands and knees, with the hands a little wider than the shoulders. Keep a straight line from head to knees, lower your chest, then push back up.',
    safetyNotes: 'Use a mat or towel under the knees. Do not let the hips bend.',
  },
  wall_push_up: {
    name: 'Wall Push-Up',
    instructions: 'Stand an arm’s length from a wall and put your hands on it at shoulder height. Bend your elbows to bring your chest toward the wall, then push back.',
    safetyNotes: 'Wear shoes that do not slip. Step closer to the wall to make it easier.',
  },
  archer_push_up: {
    name: 'Archer Push-Up',
    instructions: 'Set your hands very wide. Lower your body toward one hand while the other arm stays almost straight, then push back up. Switch sides each rep or each set.',
    safetyNotes: 'Master regular push-ups first. Do not let your hips twist or sag.',
  },
  diamond_push_up: {
    name: 'Diamond Push-Up',
    instructions: 'Put your hands close together under your chest, with thumbs and index fingers making a diamond shape. Keep the elbows close to your body as you lower and push up.',
    safetyNotes: 'Move your hands a little apart if your wrists or elbows hurt.',
  },

  // ---------- Back: lats ----------
  chin_up: {
    name: 'Chin-Up',
    instructions: 'Hang from the bar with palms facing you, about shoulder-width apart. Pull up until your chin is over the bar, then lower yourself all the way with control.',
    safetyNotes: 'Do not swing or kick. Lower slowly to protect the elbows.',
  },
  wide_pull_up: {
    name: 'Wide-Grip Pull-Up',
    instructions: 'Hang from the bar with palms facing away and hands wider than your shoulders. Pull your chest toward the bar, then lower yourself slowly to a full hang.',
    safetyNotes: 'Use a grip width that feels good for your shoulders. Avoid swinging.',
  },
  close_grip_pulldown: {
    name: 'Close-Grip Lat Pulldown',
    instructions: 'Sit at the pulldown with your thighs under the pad and a close grip on the bar or V-handle. Pull it to your upper chest, then let it rise slowly.',
    safetyNotes: 'Lean back only a little. Do not use your body weight to yank the bar.',
  },
  neutral_grip_pulldown: {
    name: 'Neutral-Grip Lat Pulldown',
    instructions: 'Sit at the pulldown and hold a handle with palms facing each other. Drive the elbows down to pull the handle to your upper chest, then return slowly.',
    safetyNotes: 'Keep the chest up and the shoulders down. Control the weight on the way up.',
  },
  single_arm_pulldown: {
    name: 'Single-Arm Lat Pulldown',
    instructions: 'Hold a single handle on a high cable. Pull your elbow down toward your side until the hand is near the shoulder, then let the arm rise slowly. Do both sides.',
    safetyNotes: 'Do not twist your body to move the weight. Use a load you can control.',
  },
  straight_arm_pulldown: {
    name: 'Straight-Arm Pulldown',
    instructions: 'Stand facing a high cable and hold a bar or rope with straight arms. Hinge forward a little and pull the handle down to your thighs, then let it rise slowly.',
    safetyNotes: 'Keep a small bend in the elbows. Do not round your back.',
  },
  db_pullover: {
    name: 'Dumbbell Pullover',
    instructions: 'Lie across or along a bench and hold one dumbbell above your chest with both hands. Lower it in an arc behind your head, then pull it back over your chest.',
    safetyNotes: 'Use a light weight and stop at a comfortable stretch. Hold the dumbbell firmly.',
  },
  machine_pullover: {
    name: 'Machine Pullover',
    instructions: 'Sit in the machine and set the seat so your shoulders line up with the pivot. Push the bar down and around toward your stomach, then return slowly.',
    safetyNotes: 'Start with a light weight. Stop if you feel pain at the top of the movement.',
  },

  // ---------- Back: rows ----------
  pendlay_row: {
    name: 'Pendlay Row',
    instructions: 'Bend over with your back flat and close to parallel to the floor. Pull the bar from the floor to your lower chest, then put it back down on the floor each rep.',
    safetyNotes: 'Keep your back flat. Do not lift your torso to move the weight.',
  },
  t_bar_row: {
    name: 'T-Bar Row',
    instructions: 'Stand over the bar and hold the handle with a hinge in the hips and a flat back. Pull the weight toward your chest, squeeze your back, then lower it slowly.',
    safetyNotes: 'Keep your back flat and knees slightly bent. Do not jerk the weight up.',
  },
  machine_row: {
    name: 'Machine Row',
    instructions: 'Sit with your chest against the pad and hold the handles. Pull the handles back while you squeeze your shoulder blades together, then return slowly.',
    safetyNotes: 'Keep your chest on the pad. Do not lean back to move the weight.',
  },
  meadows_row: {
    name: 'Meadows Row',
    instructions: 'Stand side-on to a landmine bar and hold the end of the bar with one hand. Brace on your knee and pull the bar up toward your hip, then lower it. Do both sides.',
    safetyNotes: 'Keep your back flat. Use straps if your grip fails before your back.',
  },
  trx_row: {
    name: 'TRX Row (Suspension Trainer)',
    instructions: 'Hold the handles and lean back with straight arms and a straight body. Pull your chest up to your hands, then lower slowly. Walk your feet forward to make it harder.',
    safetyNotes: 'Check the anchor point before you start. Keep your hips from dropping.',
  },
  band_row: {
    name: 'Resistance Band Row',
    instructions: 'Anchor the band at chest height or loop it around your feet while sitting. Pull the ends toward your stomach, squeeze your shoulder blades, then return slowly.',
    safetyNotes: 'Check the band for cracks and make sure the anchor is secure.',
  },

  // ---------- Back: traps and upper back ----------
  db_shrug: {
    name: 'Shrug (Dumbbell)',
    instructions: 'Stand tall with a dumbbell in each hand at your sides. Lift your shoulders straight up toward your ears, pause briefly, then lower them slowly.',
    safetyNotes: 'Do not roll the shoulders. Keep your neck relaxed and your head still.',
  },
  barbell_shrug: {
    name: 'Shrug (Barbell)',
    instructions: 'Stand tall and hold the bar in front of your thighs with a shoulder-width grip. Lift your shoulders straight up, pause, then lower them slowly.',
    safetyNotes: 'Keep your arms straight and your neck relaxed. Do not jerk the weight.',
  },
  cable_shrug: {
    name: 'Shrug (Cable)',
    instructions: 'Stand facing a low cable with a bar or two handles. Lift your shoulders straight up toward your ears, pause, then lower them slowly.',
    safetyNotes: 'Stand close to the stack and keep your back straight.',
  },
  prone_y_raise: {
    name: 'Prone Y Raise',
    instructions: 'Lie face down on the floor or an incline bench. With thumbs up, lift your arms forward in a Y shape, pause, then lower slowly.',
    safetyNotes: 'Use no weight or very light weight. Lift only as high as feels comfortable.',
  },
  prone_t_raise: {
    name: 'Prone T Raise',
    instructions: 'Lie face down on the floor or an incline bench. Lift your arms out to the sides in a T shape, squeeze your shoulder blades together, then lower slowly.',
    safetyNotes: 'Keep the neck neutral and look down. Use very light weight or none.',
  },
  prone_w_raise: {
    name: 'Prone W Raise',
    instructions: 'Lie face down with your elbows bent and close to your sides, making a W shape. Lift your arms off the floor, squeeze your shoulder blades, then lower slowly.',
    safetyNotes: 'Move slowly and do not shrug. Keep your forehead near the floor.',
  },
  reverse_snow_angel: {
    name: 'Reverse Snow Angel',
    instructions: 'Lie face down with your arms by your sides, just off the floor. Sweep your arms in a wide arc up over your head, then back down to your hips.',
    safetyNotes: 'Keep the arms low and the movement slow. Stop if your shoulders pinch.',
  },
  farmers_carry: {
    name: 'Farmer’s Carry',
    instructions: 'Pick up a heavy dumbbell in each hand and stand tall. Walk with short, steady steps, keeping your shoulders back and core tight. Log the seconds you carry.',
    safetyNotes: 'Lift and put down the weights with a flat back. Clear the path first.',
  },

  // ---------- Back: lower back ----------
  rack_pull: {
    name: 'Rack Pull',
    instructions: 'Set the bar on rack pins or blocks around knee height. Grip it, brace your core and stand up by driving your hips forward, then lower it back to the pins.',
    safetyNotes: 'Keep your back flat for the whole lift. Do not lean back at the top.',
  },
  back_extension: {
    name: 'Back Extension (Hyperextension)',
    instructions: 'Set the pad just below your hips and hook your feet in. Lower your upper body by bending at the hips, then rise until your body is in a straight line.',
    safetyNotes: 'Do not swing up or arch past a straight line. Hold a plate to add load.',
  },
  good_morning: {
    name: 'Good Morning',
    instructions: 'Hold the bar on your upper back like a squat. With soft knees and a flat back, push your hips back and lower your chest, then stand back up.',
    safetyNotes: 'Start very light. Stop the hinge before your back starts to round.',
  },
  superman: {
    name: 'Superman',
    instructions: 'Lie face down with your arms stretched out in front. Lift your arms, chest and legs a little off the floor, pause, then lower slowly.',
    safetyNotes: 'Lift only a small amount and keep your neck long. Do not force the arch.',
  },
  reverse_hyper: {
    name: 'Reverse Hyperextension',
    instructions: 'Lie face down on the reverse hyper bench with your hips at the edge and hold the handles. Lift your legs behind you to hip height, then lower them with control.',
    safetyNotes: 'Do not swing the weight. Start light and control the way down.',
  },

  // ---------- Shoulders ----------
  arnold_press: {
    name: 'Arnold Press',
    instructions: 'Sit with the dumbbells in front of your shoulders, palms facing you. Press up while turning your palms to face forward, then reverse the turn on the way down.',
    safetyNotes: 'Keep your back against the bench and do not lock the elbows hard.',
  },
  front_raise: {
    name: 'Dumbbell Front Raise',
    instructions: 'Stand with a dumbbell in each hand in front of your thighs. Lift the arms forward to shoulder height with a small elbow bend, then lower slowly.',
    safetyNotes: 'Do not swing your body to lift the weight. Stop at shoulder height.',
  },
  cable_front_raise: {
    name: 'Cable Front Raise',
    instructions: 'Stand facing away from a low cable with the handle between your legs, or hold a bar. Lift your arm forward to shoulder height, then lower it slowly.',
    safetyNotes: 'Keep your core tight and avoid leaning back as the arm rises.',
  },
  machine_shoulder_press: {
    name: 'Machine Shoulder Press',
    instructions: 'Sit with your back against the pad and the handles at shoulder height. Press the handles up until your arms are almost straight, then lower slowly.',
    safetyNotes: 'Set the seat so the handles start at shoulder level. Do not arch your back.',
  },
  landmine_press: {
    name: 'Landmine Press',
    instructions: 'Hold the end of a landmine bar at your shoulder, standing or kneeling. Press it up and forward until your arm is straight, then lower it with control. Do both sides.',
    safetyNotes: 'Brace your core and do not lean back. Make sure the bar end is secure.',
  },
  leaning_cable_lateral: {
    name: 'Leaning Cable Lateral Raise',
    instructions: 'Hold a fixed post with one hand and lean away from it. With the other hand, raise a low cable handle out to the side to shoulder height, then lower it slowly.',
    safetyNotes: 'Hold the post firmly. Use a light weight and avoid shrugging.',
  },
  machine_lateral_raise: {
    name: 'Machine Lateral Raise',
    instructions: 'Sit in the machine with your arms against the pads. Raise your arms out to the sides to shoulder height, pause briefly, then lower slowly.',
    safetyNotes: 'Line up your shoulders with the machine pivot. Do not shrug.',
  },
  upright_row: {
    name: 'Upright Row',
    instructions: 'Hold a barbell in front of your thighs with a grip about shoulder-width apart. Lift it up along your body, leading with the elbows, to lower-chest height, then lower slowly.',
    safetyNotes: 'Do not pull higher than the lower chest. Use a wider grip if your shoulders pinch.',
  },
  lu_raise: {
    name: 'Lu Raise',
    instructions: 'Hold light dumbbells or plates with thumbs up and arms straight. Raise your arms forward and up, in a slight V, until they are overhead, then lower slowly.',
    safetyNotes: 'Use very light weight. Do not arch your back to get the arms up.',
  },
  bent_over_reverse_fly: {
    name: 'Bent-Over Reverse Fly',
    instructions: 'Hinge forward with a flat back and hold the dumbbells below your chest. Raise your arms out to the sides with a small elbow bend, then lower slowly.',
    safetyNotes: 'Keep your back flat and neck neutral. Use light weights.',
  },
  cable_rear_delt_fly: {
    name: 'Cable Rear Delt Fly',
    instructions: 'Set two cables at shoulder height and cross the cables, holding the left cable in your right hand and the right cable in your left hand. Pull your arms out and back, then return slowly.',
    safetyNotes: 'Keep a small bend in the elbows. Do not shrug or lean back.',
  },
  rear_delt_row: {
    name: 'Rear Delt Row',
    instructions: 'Lie face down on an incline bench with a dumbbell in each hand. Row the weights up with your elbows wide, out at shoulder level, then lower slowly.',
    safetyNotes: 'Use a light weight and keep your chest on the bench.',
  },
  pike_push_up: {
    name: 'Pike Push-Up',
    instructions: 'Start in a push-up position, then walk your feet in and lift your hips high. Bend your elbows to lower your head toward the floor, then press back up.',
    safetyNotes: 'Go down slowly and do not land on your head. Use a soft surface.',
  },

  // ---------- Shoulders: rotator cuff ----------
  external_rotation: {
    name: 'Band External Rotation',
    instructions: 'Anchor the band at elbow height and stand side-on. Keep your elbow at your side, bent to 90 degrees, and turn your forearm outward, then return slowly. Do both sides.',
    safetyNotes: 'Use a light band. Keep the elbow pressed to your side.',
  },
  internal_rotation: {
    name: 'Band Internal Rotation',
    instructions: 'Anchor the band at elbow height and stand side-on. Keep your elbow at your side, bent to 90 degrees, and turn your forearm in toward your stomach, then return slowly.',
    safetyNotes: 'Use a light band and move slowly. Do not let the elbow drift away from your body.',
  },
  cable_external_rotation: {
    name: 'Cable External Rotation',
    instructions: 'Set a cable at elbow height and stand side-on. Keep your elbow at your side, bent to 90 degrees, and turn your forearm outward, then return slowly. Do both sides.',
    safetyNotes: 'Use the lightest weight. A rolled towel under the elbow helps keep it in place.',
  },
  side_lying_external_rotation: {
    name: 'Side-Lying External Rotation',
    instructions: 'Lie on your side with a light dumbbell in your top hand and the elbow at your side, bent to 90 degrees. Rotate your forearm up, then lower slowly.',
    safetyNotes: 'Use a very light weight. Keep the elbow against your side.',
  },
  band_pull_apart: {
    name: 'Band Pull-Apart',
    instructions: 'Hold a band in front of you at shoulder height with straight arms. Pull your hands apart until the band touches your chest, then return slowly.',
    safetyNotes: 'Keep your shoulders down and do not arch your back. Check the band for damage.',
  },
  cuban_rotation: {
    name: 'Cuban Rotation',
    instructions: 'Hold light dumbbells with your upper arms out to the sides and elbows bent to 90 degrees, hands pointing down. Rotate your forearms up until the hands point up, then lower slowly.',
    safetyNotes: 'Use very light weights. Move slowly and stop if you feel pain.',
  },

  // ---------- Biceps ----------
  ez_bar_curl: {
    name: 'EZ-Bar Curl',
    instructions: 'Stand tall and hold an EZ bar on the angled grips. Keep your elbows at your sides and curl the bar up toward your chest, then lower it slowly.',
    safetyNotes: 'Do not swing your body. Keep the elbows still at your sides.',
  },
  alternating_db_curl: {
    name: 'Alternating Dumbbell Curl',
    instructions: 'Stand with a dumbbell in each hand, palms forward. Curl one dumbbell up while the other stays down, lower it slowly, then switch arms.',
    safetyNotes: 'Keep your upper arms still. Do not lean back to lift the weight.',
  },
  cross_body_hammer_curl: {
    name: 'Cross-Body Hammer Curl',
    instructions: 'Stand with dumbbells at your sides, palms facing in. Curl one dumbbell up and across your body toward the opposite shoulder, then lower slowly. Switch arms.',
    safetyNotes: 'Avoid swinging the weight. Keep the wrist straight and the upper arm still.',
  },
  incline_db_curl: {
    name: 'Incline Dumbbell Curl',
    instructions: 'Sit back on an incline bench with your arms hanging straight down. Curl the dumbbells up without moving your upper arms, then lower them all the way slowly.',
    safetyNotes: 'Use lighter weights than usual. The stretch at the bottom is strong.',
  },
  preacher_curl: {
    name: 'Preacher Curl',
    instructions: 'Sit at a preacher bench with the backs of your upper arms on the pad. Curl the bar up, then lower it slowly until the arms are almost straight.',
    safetyNotes: 'Do not drop the weight at the bottom. Keep a small bend in the elbows.',
  },
  concentration_curl: {
    name: 'Concentration Curl',
    instructions: 'Sit on a bench and rest the back of your upper arm against your inner thigh. Curl the dumbbell up toward your shoulder, then lower it slowly. Do both arms.',
    safetyNotes: 'Keep the upper arm still and do not rock your body.',
  },
  bayesian_curl: {
    name: 'Bayesian Cable Curl',
    instructions: 'Stand facing away from a low cable with the handle in one hand and your arm a little behind your body. Curl the handle up, then lower slowly. Do both arms.',
    safetyNotes: 'Keep the elbow still. Use a load you can control in the stretched position.',
  },
  spider_curl: {
    name: 'Spider Curl',
    instructions: 'Lie face down on an incline bench with your arms hanging straight down. Curl the dumbbells up, squeeze at the top, then lower them slowly.',
    safetyNotes: 'Keep your chest on the bench and your upper arms still.',
  },
  machine_curl: {
    name: 'Machine Curl',
    instructions: 'Sit at the curl machine with your upper arms on the pad and elbows at the pivot. Curl the handles up, then lower them slowly.',
    safetyNotes: 'Set the seat so your elbows line up with the pivot. Do not let the weight drop.',
  },
  zottman_curl: {
    name: 'Zottman Curl',
    instructions: 'Curl the dumbbells up with palms facing up. At the top, turn your palms to face down, then lower the weights slowly with palms down.',
    safetyNotes: 'Use a lighter weight because the way down is harder. Keep the elbows still.',
  },
  band_curl: {
    name: 'Resistance Band Curl',
    instructions: 'Stand on the middle of the band and hold the ends, palms forward. Keep your elbows at your sides and curl your hands up, then lower slowly.',
    safetyNotes: 'Keep the band firmly under your feet. Check the band for cracks.',
  },

  // ---------- Triceps ----------
  rope_pushdown: {
    name: 'Rope Pushdown',
    instructions: 'Hold a rope on a high cable with elbows at your sides. Push the rope down and spread the ends at the bottom, then let it rise slowly.',
    safetyNotes: 'Keep the elbows still and do not lean over the rope.',
  },
  straight_bar_pushdown: {
    name: 'Straight-Bar Pushdown',
    instructions: 'Hold a straight bar on a high cable with palms down and elbows at your sides. Push the bar down until your arms are straight, then let it rise slowly.',
    safetyNotes: 'Do not use your body weight to push. Keep the wrists straight.',
  },
  reverse_grip_pushdown: {
    name: 'Reverse-Grip Pushdown',
    instructions: 'Hold a bar on a high cable with palms facing up and elbows at your sides. Push the bar down until your arms are straight, then let it rise slowly.',
    safetyNotes: 'Use a lighter weight than a normal pushdown. Keep the wrists firm.',
  },
  single_arm_cable_ext: {
    name: 'Single-Arm Cable Triceps Extension',
    instructions: 'Hold a single handle on a high cable with one hand and your elbow at your side. Straighten your arm down, then let it bend back slowly. Do both arms.',
    safetyNotes: 'Keep the elbow still. Do not twist your body to move the weight.',
  },
  lying_triceps_ext: {
    name: 'Lying Dumbbell Triceps Extension',
    instructions: 'Lie on a bench with the dumbbells above your chest, palms facing in. Bend your elbows to lower the weights beside your head, then straighten your arms.',
    safetyNotes: 'Keep the elbows pointing up. Lower slowly so the weights stay away from your face.',
  },
  db_overhead_ext: {
    name: 'Dumbbell Overhead Triceps Extension',
    instructions: 'Sit or stand and hold one dumbbell overhead with both hands. Bend your elbows to lower it behind your head, then straighten your arms.',
    safetyNotes: 'Keep your elbows close to your head and do not arch your back.',
  },
  triceps_kickback: {
    name: 'Triceps Kickback',
    instructions: 'Hinge forward with a flat back and keep your upper arm next to your body. Straighten your elbow to push the dumbbell back, then bend it slowly.',
    safetyNotes: 'Use a light weight. Do not swing the arm to move the dumbbell.',
  },
  bench_dip: {
    name: 'Bench Dip',
    instructions: 'Sit on the edge of a bench, hands next to your hips, and slide forward off it. Bend your elbows to lower your hips, then press back up.',
    safetyNotes: 'Lower only until your upper arms are parallel to the floor. Keep your back close to the bench.',
  },
  band_triceps_ext: {
    name: 'Band Triceps Extension',
    instructions: 'Anchor the band high or hold it overhead with one hand behind your back. Keep your elbows still and straighten your arms against the band, then return slowly.',
    safetyNotes: 'Make sure the anchor is secure. Check the band for cracks.',
  },

  // ---------- Forearms ----------
  wrist_curl: {
    name: 'Wrist Curl',
    instructions: 'Sit and rest your forearms on your thighs or a bench, palms up, with your wrists past the edge. Curl the dumbbells up with your wrists, then lower slowly.',
    safetyNotes: 'Use light weights and a full, slow range of motion.',
  },
  reverse_wrist_curl: {
    name: 'Reverse Wrist Curl',
    instructions: 'Sit and rest your forearms on your thighs or a bench, palms down, with your wrists past the edge. Lift the backs of your hands up, then lower slowly.',
    safetyNotes: 'Use very light weights and move slowly. Stop if your wrists hurt.',
  },
  reverse_curl: {
    name: 'Reverse Curl',
    instructions: 'Hold a barbell with palms facing down, about shoulder-width apart. Keep your elbows at your sides and curl the bar up, then lower slowly.',
    safetyNotes: 'Use a lighter weight than a normal curl. Keep the wrists straight.',
  },
  plate_pinch: {
    name: 'Plate Pinch',
    instructions: 'Pinch two weight plates together, smooth sides out, between your fingers and thumb. Stand tall and hold them at your side. Log the seconds you hold.',
    safetyNotes: 'Hold the plates low and keep your feet clear in case they slip.',
  },
  dead_hang: {
    name: 'Dead Hang',
    instructions: 'Grip a pull-up bar about shoulder-width apart and hang with your arms straight and feet off the floor. Keep your body still and breathe steadily. Log the seconds you hold.',
    safetyNotes: 'Step down with control; do not drop. Stop if your shoulders hurt.',
  },
  wrist_roller: {
    name: 'Wrist Roller',
    instructions: 'Hold the wrist roller in front of you with straight arms. Turn the handle with your wrists to roll the weight up, then unroll it slowly to lower it.',
    safetyNotes: 'Start with a light weight. Keep the weight away from your feet.',
  },
  finger_curl: {
    name: 'Barbell Finger Curl',
    instructions: 'Hold a barbell with palms up, sitting or standing. Let the bar roll down to your fingertips, then curl your fingers to roll it back into your palms.',
    safetyNotes: 'Use a light weight and keep a firm hold so the bar does not slip.',
  },
  grip_squeeze: {
    name: 'Grip Squeeze (Hand Gripper)',
    instructions: 'Hold a hand gripper or stress ball in one hand. Squeeze it as hard as you can, hold for a moment, then open your hand slowly. Do both hands.',
    safetyNotes: 'Pick a gripper you can close fully. Stop if your fingers or wrist hurt.',
  },
};
