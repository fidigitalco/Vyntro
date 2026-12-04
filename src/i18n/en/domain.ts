/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression = {
  noHistory: 'No previous sessions logged. Pick a load you can lift for {{repMin}}–{{repMax}} reps with good control.',
  topRangeHighEffort:
    'You reached the top of your rep range, but reported near-maximal effort. Repeat this load until it feels more manageable.',
  topRange: 'You reached the top of your target rep range in all sets last time.',
  topRangeAssisted: 'You reached the top of your target rep range in all sets last time. Try slightly less assistance.',
  twoSessionsBelow: 'Two sessions in a row mostly below your target range at this load. A small reduction may help you work back into range.',
  belowRange: 'Most sets fell below your target rep range. Repeat this load and aim to stay within range.',
  fewerReps: 'You did fewer total reps than the previous session at this load. Repeat it rather than adding load.',
  fewerSets: 'You completed {{done}} of {{target}} planned sets at this load. Repeat it and aim to complete every set.',
  addReps: 'Keep the same load and try to add a rep to your sets before increasing weight.',
};

export const summary = {
  setsAcross: '{{sets}} across {{exercises}}',
  inMinutes: 'in {{minutes}} min',
  volumeSame: 'Volume about the same as last time.',
  volumeUp: 'Volume up {{pct}}% vs last time.',
  volumeDown: 'Volume down {{pct}}% vs last time.',
  prs: { one: '{{count}} personal record.', other: '{{count}} personal records.' },
};

export const notifications = {
  channelReminders: 'Reminders',
  channelRest: 'Rest timer',
  trainingDayTitle: 'Training day',
  trainingDayBody: '{{name}} is planned for today.',
  weighInTitle: 'Weigh-in',
  weighInBody: 'Log your body weight if you’d like to track the trend.',
  foodLogTitle: 'Food log',
  foodLogBody: 'A quick reminder to log today’s meals, if you’re tracking.',
  restTitle: 'Rest finished',
  restBody: 'Ready for your next set.',
};

export const defaults = {
  workoutName: 'Workout',
  planName: 'My plan',
  dayName: 'Day {{n}}',
  copySuffix: '{{name}} (copy)',
};
