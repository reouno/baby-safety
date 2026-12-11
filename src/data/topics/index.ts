import type { Topic } from '../types';
import { validateTopics } from '../validate';
import { accidents } from './accidents';
import { allergy } from './allergy';
import { allergenLabeling } from './allergen-labeling';
import { allergyTests } from './allergy-tests';
import { anaphylaxis } from './anaphylaxis';
import { daycareAllergy } from './daycare-allergy';
import { babyGear } from './baby-gear';
import { carrierStrollerTime } from './carrier-stroller-time';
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
import { sofaSleep } from './sofa-sleep';
import { pillowCushionSleep } from './pillow-cushion-sleep';
import { bottlePropping } from './bottle-propping';
import { sleepTraining } from './sleep-training';
import { cribMobile } from './crib-mobile';
import { clothingHandsFeet } from './clothing-hands-feet';
import { hairTourniquet } from './hair-tourniquet';
import { smoking } from './smoking';
import { teeth } from './teeth';
import { vaccines } from './vaccines';
import { afterVaccination } from './after-vaccination';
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
import { cords } from './cords';
import { toothbrush } from './toothbrush';
import { electric } from './electric';
import { ironMilk } from './iron-milk';
import { waterJuice } from './water-juice';
import { nasal } from './nasal';
import { mouthBreathing } from './mouth-breathing';
import { tongueTie } from './tongue-tie';
import { fluEncephalopathy } from './flu-encephalopathy';
import { rsv } from './rsv';
import { disaster } from './disaster';
import { sunscreen } from './sunscreen';
import { myopia } from './myopia';
import { speech } from './speech';
import { bilingual } from './bilingual';
import { praise } from './praise';
import { breastfeedingMedicine } from './breastfeeding-medicine';
import { hip } from './hip';
import { hygiene } from './hygiene';
import { arsenicMercury } from './arsenic-mercury';
import { formulaWater } from './formula-water';
import { additives } from './additives';
import { bicycle } from './bicycle';
import { kickScooter } from './kick-scooter';
import { playground } from './playground';
import { pacifier } from './pacifier';
import { constipation } from './constipation';
import { daycareInjuries } from './daycare-injuries';
import { pinching } from './pinching';
import { carbonMonoxide } from './carbon-monoxide';
import { skinPool } from './skin-pool';
import { supplements } from './supplements';
import { coldMedicine } from './cold-medicine';
import { englishEarlyStart } from './english-early-start';
import { englishVideoApps } from './english-video-apps';
import { bilingualJapanese } from './bilingual-japanese';
import { childAllowance } from './child-allowance';
import { childbirthCosts } from './childbirth-costs';
import { familyTaxDeductions } from './family-tax-deductions';
import { usCitizenChildMoney } from './us-citizen-child-money';
import { childAccountGifts } from './child-account-gifts';
import { kodomoNisa } from './kodomo-nisa';
import { giftTaxExemptions } from './gift-tax-exemptions';
import { childMedicalInsurance } from './child-medical-insurance';
import { educationInsurance } from './education-insurance';
import { educationCosts } from './education-costs';

export const topics: Topic[] = [
  sleep,
  sofaSleep,
  pillowCushionSleep,
  sleepDaycare,
  accidents,
  choking,
  drowning,
  carseat,
  vaccines,
  afterVaccination,
  crying,
  screen,
  checkups,
  daycare,
  allergy,
  anaphylaxis,
  allergyTests,
  allergenLabeling,
  daycareAllergy,
  fever,
  heatstroke,
  honey,
  babyGear,
  carrierStrollerTime,
  feeding,
  bottlePropping,
  sleepTraining,
  cribMobile,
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
  cords,
  toothbrush,
  electric,
  ironMilk,
  waterJuice,
  nasal,
  mouthBreathing,
  tongueTie,
  fluEncephalopathy,
  rsv,
  disaster,
  sunscreen,
  myopia,
  speech,
  bilingual,
  praise,
  breastfeedingMedicine,
  hip,
  hygiene,
  arsenicMercury,
  formulaWater,
  additives,
  bicycle,
  kickScooter,
  playground,
  pacifier,
  constipation,
  daycareInjuries,
  pinching,
  carbonMonoxide,
  skinPool,
  supplements,
  coldMedicine,
  englishEarlyStart,
  englishVideoApps,
  bilingualJapanese,
  childAllowance,
  childbirthCosts,
  familyTaxDeductions,
  usCitizenChildMoney,
  childAccountGifts,
  kodomoNisa,
  giftTaxExemptions,
  childMedicalInsurance,
  educationInsurance,
  educationCosts,
  clothingHandsFeet,
  hairTourniquet,
].sort((a, b) => a.order - b.order);

// 出典の参照・日付・重複などを検査し、問題があればビルドを止める
validateTopics(topics);
