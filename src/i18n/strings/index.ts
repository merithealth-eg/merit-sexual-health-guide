import type { LangCode } from '../languages';
import { en } from './en';
import { fr } from './fr';
import { es } from './es';
import { de } from './de';
import { tr } from './tr';
import { ur } from './ur';
import { zh } from './zh';
import { hi } from './hi';
import { sw } from './sw';

export type StringDict = Record<string, string>;

export const STRINGS: Partial<Record<LangCode, StringDict>> = {
  en,
  fr,
  es,
  de,
  tr,
  ur,
  zh,
  hi,
  sw,
};
