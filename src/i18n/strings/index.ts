import type { LangCode } from '../languages';
import { en } from './en';

export type StringDict = Record<string, string>;

export const STRINGS: Partial<Record<LangCode, StringDict>> = {
  en,
};
