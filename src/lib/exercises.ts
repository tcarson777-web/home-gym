import { isWeighted, type Capability, type Loading } from './equipment'

export type Pattern =
  | 'squat'
  | 'hinge'
  | 'hpush'
  | 'vpush'
  | 'hpull'
  | 'vpull'
  | 'single_leg'
  | 'core'
  | 'carry'
  | 'biceps'
  | 'triceps'
  | 'conditioning'
  | 'warmup'
  | 'yoga'
  | 'mobility'

export interface Exercise {
  id: string
  name: string
  pattern: Pattern
  loading: Loading
  requires: Capability[] // all of these must be available
  lowerBody?: boolean
  alternating?: boolean // one side per set: sets alternate Right / Left
  repsBased?: boolean // core move done for reps, not for time
  harderOf?: string // a progression of this exercise: only reached by progressing, never picked directly
  timed?: boolean // done for time even though it uses equipment (e.g. a suitcase hold)
  assistable?: boolean // can be done with a band for help (log which sets used it)
  cue: string
}

// Ordered so that, within each pattern, the best strength option comes first.
export const EXERCISES: Exercise[] = [
  // Squat
  { id: 'bb_back_squat', name: 'Barbell back squat', pattern: 'squat', loading: 'barbell', requires: ['barbell', 'rack'], lowerBody: true, cue: 'Brace, sit between your hips, knees track over toes, drive up.' },
  { id: 'lm_squat', name: 'Landmine squat', pattern: 'squat', loading: 'landmine', requires: ['barbell', 'landmine'], lowerBody: true, cue: 'Hold the bar end at your chest, lean into it slightly, sit straight down. Weight = plates on the end.' },
  { id: 'db_goblet_squat', name: 'Dumbbell goblet squat', pattern: 'squat', loading: 'dumbbell', requires: ['dumbbell'], lowerBody: true, cue: 'Hold the bell at your chest, elbows inside knees at the bottom.' },
  { id: 'kb_goblet_squat', name: 'Kettlebell goblet squat', pattern: 'squat', loading: 'kettlebell', requires: ['kettlebell'], lowerBody: true, cue: 'Hold the horns at your chest, chest tall, full depth.' },
  { id: 'bw_split_squat', name: 'Split squat', pattern: 'squat', loading: 'bodyweight', requires: [], lowerBody: true, cue: 'Long stance, back knee lowers straight down.' },
  // Hinge
  { id: 'bb_deadlift', name: 'Barbell deadlift', pattern: 'hinge', loading: 'barbell', requires: ['barbell', 'plates'], lowerBody: true, cue: 'Bar over mid-foot, flat back, push the floor away.' },
  { id: 'bb_rdl', name: 'Barbell Romanian deadlift', pattern: 'hinge', loading: 'barbell', requires: ['barbell'], lowerBody: true, cue: 'Start standing (take it from the rack), soft knees, push your hips back until you feel your hamstrings, bar close to your legs.' },
  { id: 'lm_rdl', name: 'Landmine Romanian deadlift', pattern: 'hinge', loading: 'landmine', requires: ['barbell', 'landmine'], lowerBody: true, cue: 'Straddle the bar, both hands on the end, hips back with a flat back. Weight = plates on the end.' },
  { id: 'db_rdl', name: 'Dumbbell Romanian deadlift', pattern: 'hinge', loading: 'dumbbell', requires: ['dumbbell'], lowerBody: true, cue: 'Soft knees, push hips back, bells slide down your thighs.' },
  { id: 'kb_rdl', name: 'Kettlebell Romanian deadlift', pattern: 'hinge', loading: 'kettlebell', requires: ['kettlebell'], lowerBody: true, cue: 'Hips back, flat back, stand tall and squeeze glutes.' },
  { id: 'bw_sl_glute_bridge', name: 'Single-leg glute bridge', pattern: 'hinge', loading: 'bodyweight', requires: [], lowerBody: true, cue: 'Drive through the heel, ribs down, pause at the top.' },
  // Horizontal push
  { id: 'bb_bench', name: 'Barbell bench press', pattern: 'hpush', loading: 'barbell', requires: ['barbell', 'bench', 'rack'], cue: 'Shoulder blades pinched, feet planted, bar to lower chest. Use safeties.' },
  { id: 'db_bench', name: 'Dumbbell bench press', pattern: 'hpush', loading: 'dumbbell', requires: ['dumbbell', 'bench'], cue: 'Elbows ~45°, lower under control, press up and slightly in.' },
  { id: 'db_floor_press', name: 'Dumbbell floor press', pattern: 'hpush', loading: 'dumbbell', requires: ['dumbbell'], cue: 'Lie on the floor, upper arms touch down softly, press.' },
  { id: 'bw_pushup', name: 'Push-up', pattern: 'hpush', loading: 'bodyweight', requires: [], cue: 'Body in a straight line, chest to just above the floor.' },
  // Vertical push
  { id: 'bb_ohp', name: 'Barbell overhead press', pattern: 'vpush', loading: 'barbell', requires: ['barbell', 'rack'], cue: 'Squeeze glutes, press the bar straight up, head through at the top.' },
  { id: 'lm_press', name: 'Half-kneeling landmine press', pattern: 'vpush', loading: 'landmine', requires: ['barbell', 'landmine'], cue: 'Kneel on the same side as the pressing arm, press up and forward, ribs down. Shoulder-friendly. Reps are per arm.' },
  { id: 'db_shoulder_press', name: 'Dumbbell shoulder press', pattern: 'vpush', loading: 'dumbbell', requires: ['dumbbell'], cue: 'Ribs down, press overhead without arching your back.' },
  { id: 'kb_press', name: 'Kettlebell overhead press', pattern: 'vpush', loading: 'kettlebell', requires: ['kettlebell'], cue: 'Bell rests on forearm, press straight up, one arm at a time.' },
  { id: 'bw_pike_pushup', name: 'Pike push-up', pattern: 'vpush', loading: 'bodyweight', requires: [], cue: 'Hips high, lower your head toward the floor between your hands.' },
  // Horizontal pull
  { id: 'bb_row', name: 'Barbell row', pattern: 'hpull', loading: 'barbell', requires: ['barbell', 'plates'], cue: 'Hinge to ~45°, pull the bar to your belly button.' },
  { id: 'lm_row', name: 'Landmine row (T-bar)', pattern: 'hpull', loading: 'landmine', requires: ['barbell', 'landmine'], cue: 'Straddle the bar, hinge to ~45°, pull the end to your chest with both hands (a towel or V-handle helps).' },
  { id: 'db_row', name: 'One-arm dumbbell row', pattern: 'hpull', loading: 'dumbbell', requires: ['dumbbell'], cue: 'Brace on a bench or knee, pull elbow to hip. Reps are per arm.' },
  { id: 'kb_row', name: 'Kettlebell row', pattern: 'hpull', loading: 'kettlebell', requires: ['kettlebell'], cue: 'Flat back, pull to hip, lower slowly. Reps are per arm.' },
  { id: 'ring_row', name: 'Ring / suspension row', pattern: 'hpull', loading: 'bodyweight', requires: ['rings'], cue: 'Body straight, pull chest to hands. Walk feet forward to make it harder.' },
  { id: 'band_row', name: 'Band row', pattern: 'hpull', loading: 'band', requires: ['band'], cue: 'Anchor the band, squeeze shoulder blades together.' },
  // Vertical pull
  { id: 'pullup', name: 'Pull-up', pattern: 'vpull', loading: 'bodyweight', requires: ['pullup_bar'], assistable: true, cue: 'Full hang to chin over bar. Use a band for help if needed.' },
  { id: 'band_pulldown', name: 'Band lat pulldown', pattern: 'vpull', loading: 'band', requires: ['band'], cue: 'Anchor high, pull elbows down to your ribs.' },
  // Single-leg accessories
  { id: 'db_reverse_lunge', name: 'Dumbbell reverse lunge', pattern: 'single_leg', loading: 'dumbbell', requires: ['dumbbell'], lowerBody: true, cue: 'Step back, both knees to 90°. Reps are per leg.' },
  { id: 'db_bulgarian', name: 'Dumbbell Bulgarian split squat', pattern: 'single_leg', loading: 'dumbbell', requires: ['dumbbell', 'bench'], lowerBody: true, cue: 'Back foot on the bench, front shin mostly vertical. Reps per leg.' },
  { id: 'bw_step_up', name: 'Step-up', pattern: 'single_leg', loading: 'bodyweight', requires: ['box'], lowerBody: true, cue: 'Drive through the top foot, control the way down. Reps per leg.' },
  { id: 'bw_reverse_lunge', name: 'Reverse lunge', pattern: 'single_leg', loading: 'bodyweight', requires: [], lowerBody: true, cue: 'Step back, both knees to 90°. Reps are per leg.' },
  // Arms (accessories). Bench/press already work triceps and rows/pull-ups biceps; these add direct work.
  { id: 'db_curl', name: 'Dumbbell curl', pattern: 'biceps', loading: 'dumbbell', requires: ['dumbbell'], cue: 'Elbows pinned to your sides, no swinging, lower slowly.' },
  { id: 'bb_curl', name: 'Barbell curl', pattern: 'biceps', loading: 'barbell', requires: ['barbell'], cue: 'Shoulder-width grip, elbows at your sides, no hip swing. Lower for 2–3 seconds.' },
  { id: 'band_curl', name: 'Band curl', pattern: 'biceps', loading: 'band', requires: ['band'], cue: 'Stand on the band, elbows pinned, squeeze at the top.' },
  { id: 'chinup', name: 'Chin-up (palms facing you)', pattern: 'biceps', loading: 'bodyweight', requires: ['pullup_bar'], assistable: true, cue: 'Palms toward you, shoulder-width, chin over the bar. Use a band if needed.' },
  { id: 'db_oh_extension', name: 'Dumbbell overhead triceps extension', pattern: 'triceps', loading: 'dumbbell', requires: ['dumbbell'], cue: 'Hold one bell overhead with both hands, lower behind your head, elbows pointing up.' },
  { id: 'band_pushdown', name: 'Band triceps pushdown', pattern: 'triceps', loading: 'band', requires: ['band'], cue: 'Anchor the band high (rack or pull-up bar), elbows at your sides, push down to straight arms.' },
  { id: 'diamond_pushup', name: 'Close-grip (diamond) push-up', pattern: 'triceps', loading: 'bodyweight', requires: [], cue: 'Hands close under your chest, elbows brushing your ribs. Knees down to make it easier.' },
  { id: 'bench_dip', name: 'Bench dip', pattern: 'triceps', loading: 'bodyweight', requires: ['bench'], cue: 'Hands on the bench edge, lower until elbows reach ~90°. Stop short if your shoulders complain.' },
  // Carry
  { id: 'db_farmer_carry', name: 'Farmer carry (dumbbells)', pattern: 'carry', loading: 'dumbbell', requires: ['dumbbell'], cue: 'Heavy bells, tall posture, short quick steps.' },
  { id: 'kb_farmer_carry', name: 'Farmer carry (kettlebells)', pattern: 'carry', loading: 'kettlebell', requires: ['kettlebell'], cue: 'Heavy bells, tall posture, short quick steps.' },
  // Core
  { id: 'lm_rotation', name: 'Landmine rotation', pattern: 'core', loading: 'landmine', requires: ['barbell', 'landmine'], cue: 'Arms long, swing the bar end hip to hip by turning your torso and pivoting your feet. Start light. Reps are per side.' },
  { id: 'cc_knee_raise', name: "Captain's chair knee raise", pattern: 'core', loading: 'bodyweight', requires: ['captains_chair'], repsBased: true, cue: 'Back against the pad, forearms down, curl your knees up toward your chest. No swinging; lower slowly.' },
  { id: 'band_pallof', name: 'Band Pallof press (hold)', pattern: 'core', loading: 'band', requires: ['band'], timed: true, alternating: true, cue: 'Band anchored at chest height to your side. Press it straight out and hold; don\'t let it twist you. Alternate sides each set.' },
  { id: 'kb_suitcase_hold', name: 'Suitcase hold', pattern: 'core', loading: 'kettlebell', requires: ['kettlebell'], timed: true, alternating: true, cue: 'Stand tall holding the bell in one hand; don\'t lean toward it. Alternate hands each set. Walk slowly if you like.' },
  // Harder versions the core exercises progress to
  { id: 'plank_reach', name: 'Plank with arm reach', pattern: 'core', loading: 'bodyweight', requires: [], alternating: true, harderOf: 'plank', cue: 'Forearm plank; slowly reach one arm forward and back, alternating, without your hips rocking.' },
  { id: 'side_plank_leg', name: 'Side plank with leg lift', pattern: 'core', loading: 'bodyweight', requires: [], alternating: true, harderOf: 'side_plank', cue: 'Side plank, then raise and hold the top leg. Hips stay high. Alternate sides each set.' },
  { id: 'dead_bug_long', name: 'Long-lever dead bug', pattern: 'core', loading: 'bodyweight', requires: [], alternating: true, harderOf: 'dead_bug', cue: 'Like a dead bug, but the extended leg stays straight and low. Low back stays pressed down.' },
  { id: 'hollow_rock', name: 'Hollow rock', pattern: 'core', loading: 'bodyweight', requires: [], harderOf: 'hollow_hold', cue: 'Hold the hollow shape and rock gently from shoulders to hips without losing it.' },
  { id: 'bird_dog_crunch', name: 'Bird dog with elbow-to-knee', pattern: 'core', loading: 'bodyweight', requires: [], alternating: true, harderOf: 'bird_dog', cue: 'Reach long, then bring elbow and opposite knee together under you. Slow. Alternate sides each set.' },
  { id: 'plank', name: 'Plank', pattern: 'core', loading: 'bodyweight', requires: [], cue: 'Squeeze glutes, ribs down, straight line head to heels.' },
  { id: 'dead_bug', name: 'Dead bug', pattern: 'core', loading: 'bodyweight', requires: [], alternating: true, cue: 'Low back pressed into the floor, slowly extend opposite arm and leg.' },
  { id: 'side_plank', name: 'Side plank', pattern: 'core', loading: 'bodyweight', requires: [], alternating: true, cue: 'Hips high, body straight. Alternate sides each set.' },
  { id: 'hollow_hold', name: 'Hollow body hold', pattern: 'core', loading: 'bodyweight', requires: [], cue: 'Low back flat, arms and legs long and just off the floor.' },
  { id: 'bird_dog', name: 'Bird dog', pattern: 'core', loading: 'bodyweight', requires: [], alternating: true, cue: 'Reach opposite arm and leg long without rocking your hips.' },
  { id: 'hanging_knee_raise', name: 'Hanging knee raise', pattern: 'core', loading: 'bodyweight', requires: ['pullup_bar'], repsBased: true, cue: 'No swinging; curl your pelvis up, not just your knees.' },
  // Conditioning
  { id: 'cardio_intervals', name: 'Rower / elliptical intervals', pattern: 'conditioning', loading: 'bodyweight', requires: ['cardio'], cue: 'Hard for the work time, then keep moving easy through the "rest". Hard = breathing heavily, can\'t talk.' },
  // Warm-up
  { id: 'wu_rope', name: 'Easy jump rope', pattern: 'warmup', loading: 'bodyweight', requires: ['jump_rope'], cue: 'Light and easy, just get warm.' },
  { id: 'wu_cardio', name: 'Easy bike / row', pattern: 'warmup', loading: 'bodyweight', requires: ['cardio'], cue: 'Conversational pace.' },
  { id: 'wu_jacks', name: 'Jumping jacks / marching', pattern: 'warmup', loading: 'bodyweight', requires: [], cue: 'Easy pace; march in place if you prefer low impact.' },
  { id: 'wu_cat_cow', name: 'Cat-cow', pattern: 'warmup', loading: 'bodyweight', requires: [], cue: 'Slowly round and arch your spine with your breath.' },
  { id: 'wu_wgs', name: "World's greatest stretch", pattern: 'warmup', loading: 'bodyweight', requires: [], cue: 'Lunge, elbow to instep, rotate and reach up. Alternate sides.' },
  { id: 'wu_glute_bridge', name: 'Glute bridge', pattern: 'warmup', loading: 'bodyweight', requires: [], cue: 'Squeeze at the top for a second.' },
  { id: 'wu_band_pullapart', name: 'Band pull-apart', pattern: 'warmup', loading: 'band', requires: ['band'], cue: 'Arms straight, pull the band to your chest.' },
  { id: 'wu_bw_squat', name: 'Bodyweight squat', pattern: 'warmup', loading: 'bodyweight', requires: [], cue: 'Slow, full depth, pause at the bottom.' },
  { id: 'wu_inchworm', name: 'Inchworm', pattern: 'warmup', loading: 'bodyweight', requires: [], cue: 'Walk hands out to a plank and back.' },
  { id: 'wu_arm_circles', name: 'Arm circles & shoulder rolls', pattern: 'warmup', loading: 'bodyweight', requires: [], cue: 'Small to big circles, both directions.' },
  // Yoga
  { id: 'yoga_forward_fold', name: 'Standing forward fold', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Soft knees, let your head and arms hang. Bend your knees as much as you need.' },
  { id: 'yoga_half_split', name: 'Half split', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'From a low lunge, shift hips back and straighten the front leg; fold over it. Per side.' },
  { id: 'yoga_thread_needle', name: 'Thread the needle', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'On hands and knees, slide one arm under your body and rest that shoulder down. Per side. Ease off if your shoulder complains.' },
  { id: 'yoga_breath', name: 'Seated breathing', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Slow nasal breaths: 4 seconds in, 6 out.' },
  { id: 'yoga_sun_salute', name: 'Sun salutation (slow)', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Move with the breath; repeat continuously.' },
  { id: 'yoga_down_dog', name: 'Downward dog', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Hips high, pedal the heels, long spine.' },
  { id: 'yoga_low_lunge', name: 'Low lunge', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Back knee down, hips forward. Time is per side.' },
  { id: 'yoga_warrior2', name: 'Warrior II', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Front knee over ankle, arms long. Per side.' },
  { id: 'yoga_triangle', name: 'Triangle pose', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Long side body, hand to shin. Per side.' },
  { id: 'yoga_pigeon', name: 'Pigeon pose', pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Square hips, fold forward if comfortable. Per side.' },
  { id: 'yoga_childs', name: "Child's pose", pattern: 'yoga', loading: 'bodyweight', requires: [], cue: 'Knees wide, breathe into your back.' },
  // Mobility / cool-down
  { id: 'mob_90_90', name: '90/90 hip switches', pattern: 'mobility', loading: 'bodyweight', requires: [], cue: 'Sit tall, rotate knees side to side slowly.' },
  { id: 'mob_thoracic', name: 'Open-book thoracic rotation', pattern: 'mobility', loading: 'bodyweight', requires: [], cue: 'Lie on your side, rotate your top arm open. Per side.' },
  { id: 'mob_hamstring', name: 'Hamstring stretch', pattern: 'mobility', loading: 'bodyweight', requires: [], cue: 'Lying down, use a band or towel. Per side.' },
  { id: 'mob_couch', name: 'Couch stretch', pattern: 'mobility', loading: 'bodyweight', requires: [], cue: 'Back knee against a wall, squeeze the glute. Per side.' },
  { id: 'mob_deep_squat', name: 'Deep squat hold', pattern: 'mobility', loading: 'bodyweight', requires: [], cue: 'Hold something for balance, relax into the bottom.' },
  { id: 'mob_band_passthrough', name: 'Band pass-through', pattern: 'mobility', loading: 'band', requires: ['band'], cue: 'Light band, wide grip, arms straight: slowly take it overhead and behind, then back. Widen the grip if anything pinches.' },
  { id: 'mob_wall_slide', name: 'Wall slide', pattern: 'mobility', loading: 'bodyweight', requires: [], cue: 'Back and forearms against a wall, slide your arms up and down slowly, keeping contact. Small range is fine.' },
  { id: 'mob_dead_hang', name: 'Dead hang', pattern: 'mobility', loading: 'bodyweight', requires: ['pullup_bar'], cue: 'Relax your shoulders and breathe.' },
]

export const EXERCISE_BY_ID = new Map(EXERCISES.map((e) => [e.id, e]))

export function canDo(ex: Exercise, caps: Set<Capability>, loadsAvailable: (l: Loading) => boolean): boolean {
  if (!ex.requires.every((c) => caps.has(c))) return false
  // A dumbbell exercise is useless if no dumbbell weights were entered, etc.
  if (isWeighted(ex.loading)) return loadsAvailable(ex.loading)
  return true
}

// Floor / stretch / core moves are done for time; core moves with repsBased are done for reps.
const TIMED_PATTERNS: Pattern[] = ['core', 'warmup', 'yoga', 'mobility']
export const isTimed = (ex: Exercise) => TIMED_PATTERNS.includes(ex.pattern) && !ex.repsBased && (ex.loading === 'bodyweight' || !!ex.timed)

/** base exercise id → its harder version */
export const HARDER = new Map(EXERCISES.filter((e) => e.harderOf).map((e) => [e.harderOf!, e.id]))
