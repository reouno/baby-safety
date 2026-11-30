import type { Topic } from '../types';
import { validateTopics } from '../validate';
import { accidents } from './accidents';
import { allergy } from './allergy';
import { babyGear } from './baby-gear';
import { carseat } from './carseat';
import { checkups } from './checkups';
import { choking } from './choking';
import { crying } from './crying';
import { daycare } from './daycare';
import { drowning } from './drowning';
import { feeding } from './feeding';
import { fever } from './fever';
import { headShape } from './head-shape';
import { heatstroke } from './heatstroke';
import { honey } from './honey';
import { screen } from './screen';
import { sleep } from './sleep';
import { sleepDaycare } from './sleep-daycare';
import { sleepTraining } from './sleep-training';
import { smoking } from './smoking';
import { teeth } from './teeth';
import { vaccines } from './vaccines';
import { vitamins } from './vitamins';
import { burns } from './burns';
import { earlyEducation } from './early-education';
import { eczema } from './eczema';
import { falls } from './falls';
import { febrileSeizure } from './febrile-seizure';
import { gastroenteritis } from './gastroenteritis';
import { headInjury } from './head-injury';
import { poisoning } from './poisoning';
import { punishment } from './punishment';
import { stoolColor } from './stool-color';
import { sugar } from './sugar';
import { traffic } from './traffic';
import { vaccineAutism } from './vaccine-autism';
import { developmentalCauses } from './developmental-causes';

export const topics: Topic[] = [
  sleep,
  sleepDaycare,
  accidents,
  choking,
  drowning,
  carseat,
  vaccines,
  crying,
  screen,
  checkups,
  daycare,
  allergy,
  fever,
  heatstroke,
  honey,
  babyGear,
  feeding,
  sleepTraining,
  headShape,
  vitamins,
  smoking,
  teeth,
  traffic,
  falls,
  poisoning,
  burns,
  headInjury,
  febrileSeizure,
  eczema,
  gastroenteritis,
  vaccineAutism,
  developmentalCauses,
  earlyEducation,
  sugar,
  punishment,
  stoolColor,
].sort((a, b) => a.order - b.order);

// 出典の参照・日付・重複などを検査し、問題があればビルドを止める
validateTopics(topics);
