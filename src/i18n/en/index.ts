import type { Paths, Shape } from '../types';
import { common } from './common';
import { defaults, notifications, progression, summary } from './domain';
import { errors } from './errors';
import { pro } from './pro';
import { templates } from './templates';
import { onboarding } from './screens/onboarding';
import { today } from './screens/today';
import { profile } from './screens/profile';
import { logWeight } from './screens/logWeight';
import { layout } from './screens/layout';
import { tabs } from './screens/tabs';
import { train } from './screens/train';
import { plans } from './screens/plans';
import { exercises } from './screens/exercises';
import { workout } from './screens/workout';
import { history } from './screens/history';
import { progress } from './screens/progress';
import { volume } from './screens/volume';
import { measurements } from './screens/measurements';
import { photos } from './screens/photos';
import { nutrition } from './screens/nutrition';
import { food } from './screens/food';
import { paywall } from './screens/paywall';
import { reminders } from './screens/reminders';
import { data } from './screens/data';
import { health } from './screens/health';
import { privacy } from './screens/privacy';
import { components } from './screens/components';
import { tour } from './screens/tour';
import { water } from './screens/water';
import { me } from './screens/me';
import { calendar, program } from './screens/calendar';
import { account } from './screens/account';
import { intro } from './screens/intro';
import { report } from './screens/report';
import { insights } from './screens/insights';

/** English is the source of truth: every other locale must have exactly these keys (checked by TypeScript). */
export const en = {
  common,
  errors,
  progression,
  summary,
  notifications,
  defaults,
  templates,
  pro,
  onboarding,
  today,
  profile,
  logWeight,
  layout,
  tabs,
  train,
  plans,
  exercises,
  workout,
  history,
  progress,
  volume,
  measurements,
  photos,
  nutrition,
  food,
  paywall,
  reminders,
  data,
  health,
  privacy,
  components,
  tour,
  water,
  me,
  calendar,
  program,
  account,
  intro,
  report,
  insights,
};

export type Translation = Shape<typeof en>;
export type TKey = Paths<typeof en>;
