import type { GuideSection } from '../types';
import { introSection } from './intro';
import { sexualHealthSection } from './sexual-health';
import { stiStdSection } from './sti-std';
import { oralSection } from './oral';
import { conscriptionExemptionSection } from './conscription-exemption';
import { hivSection } from './hiv';
import { livingWithHivUuSection } from './living-with-hiv-uu';
import { havSection } from './hav';
import { hbvSection } from './hbv';
import { hcvSection } from './hcv';
import { mpoxSection } from './mpox';
import { syphilisSection } from './syphilis';
import { hpvSection } from './hpv';
import { herpesSection } from './herpes';
import { genitalHerpesSection } from './genital-herpes';
import { chlamydiaSection } from './chlamydia';
import { gonorrheaSection } from './gonorrhea';
import { mgenSection } from './mgen';
import { chancroidSection } from './chancroid';
import { lgvSection } from './lgv';
import { trichSection } from './trich';
import { otherSection } from './other';
import { lookalikesSection } from './lookalikes';
import { analFissureHemorrhoidsSection } from './anal-fissure-hemorrhoids';
import { hormonesTransgenderSection } from './hormones-transgender';
import { vaginalHealthSection } from './vaginal-health';
import { positiveSexualHealthSection } from './positive-sexual-health';
import { femaleGenitalMutilationSection } from './female-genital-mutilation';
import { menstrualCycleMoodSection } from './menstrual-cycle-mood';
import { beautyStandardsSection } from './beauty-standards';
import { childMarriageSection } from './child-marriage';
import { gynecologistVisitSection } from './gynecologist-visit';
import { contraceptionChoicesSection } from './contraception-choices';

export { CATEGORY_META, SYMPTOM_FILTER_CHIPS } from './meta';

export const GUIDE_SECTIONS: GuideSection[] = [
  introSection,
  sexualHealthSection,
  stiStdSection,
  oralSection,
  conscriptionExemptionSection,
  hivSection,
  livingWithHivUuSection,
  havSection,
  hbvSection,
  hcvSection,
  mpoxSection,
  syphilisSection,
  hpvSection,
  herpesSection,
  genitalHerpesSection,
  chlamydiaSection,
  gonorrheaSection,
  mgenSection,
  chancroidSection,
  lgvSection,
  trichSection,
  otherSection,
  lookalikesSection,
  analFissureHemorrhoidsSection,
  hormonesTransgenderSection,
  vaginalHealthSection,
  positiveSexualHealthSection,
  femaleGenitalMutilationSection,
  menstrualCycleMoodSection,
  beautyStandardsSection,
  childMarriageSection,
  gynecologistVisitSection,
  contraceptionChoicesSection,
];

export const GUIDE_MAP: Record<string, GuideSection> = Object.fromEntries(
  GUIDE_SECTIONS.map((s) => [s.slug, s]),
);
