import { APPOINTMENT_HOURS } from '../config/booking';
import { AppointmentTimePicker } from '../components/ui/AppointmentTimePicker';
import { appointmentTimes, clinicNow } from '../utils/bookingTime';
import { ReservationNotice } from '../components/ui/ReservationNotice';
import { FormEvent, useState, useId } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Check, MessageCircle, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { TELEGRAM_CONFIRM_READY } from '../config/booking';
import TelegramConfirm from '../components/booking/TelegramConfirm';
import type { TelegramBookingPayload } from '../utils/bookingTelegram';

export type ContactMethod = 'whatsapp' | 'telegram' | 'signal';
export interface BookingValues {
  name: string; age: string; contactMethod: ContactMethod; countryCode: string; contact: string;
  services: number[]; date: string; time: string; date2: string; time2: string; comeTwice: boolean;
  // legacy aliases kept for assistant/tests
  phone?: string;
}
export const emptyBooking: BookingValues = { name:'', age:'', contactMethod:'whatsapp', countryCode:'+20', contact:'', services:[], date:'', time:'', date2:'', time2:'', comeTwice:false };
const DAYS_AHEAD = 60;
const WORKING: number[] = [...APPOINTMENT_HOURS.workingDays]; // Sunday-Thursday
export const WORKING_DAYS = WORKING;
/** Days each service runs (0=Sunday). Daily services = all working days. */
export const SERVICE_DAYS: Record<number, number[]> = {
  0: WORKING,        // PEP daily
  1: [3],            // PrEP Wednesday
  2: WORKING, 3: WORKING, 4: WORKING, 5: WORKING, 6: WORKING,
  7: [0],            // dermatology Sunday
  8: [1],            // internal Monday
  9: [2,4],          // psych Tue/Thu
  10: WORKING,       // lab discount
};
function isoDay(d: Date): string { return `${d.getFullYear()}-${`${d.getMonth()+1}`.padStart(2,'0')}-${`${d.getDate()}`.padStart(2,'0')}`; }
export function todayIso(today = clinicNow()): string { return isoDay(today); }
export function maxIso(today = clinicNow()): string { const d=new Date(today.getTime()); d.setDate(d.getDate()+DAYS_AHEAD); return isoDay(d); }
export function normalizeDigits(raw: string): string {
  return raw.replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) - (c >= '۰' ? 1776 : 1632)));
}
export function canCoverInTwoVisits(services: number[]): boolean {
  return WORKING.some(a => WORKING.some(b => services.every(s =>
    (SERVICE_DAYS[s] ?? []).includes(a) || (SERVICE_DAYS[s] ?? []).includes(b))));
}
export function normalizePhone(raw: string): string {
  const c=normalizeDigits(raw||'').replace(/[^\d+]/g,''); if(!c) return '';
  if(c.startsWith('+')) return c; if(c.startsWith('00')) return `+${c.slice(2)}`;
  if(c.startsWith('0')) return `+20${c.slice(1)}`; if(c.startsWith('20')) return `+${c}`; return c;
}
/** Dialling codes offered beside the contact number (Egypt first). */
export const COUNTRY_CODES: { code: string; label: string }[] = [
  { code:'+20', label:'مصر' }, { code:'+966', label:'السعودية' }, { code:'+971', label:'الإمارات' },
  { code:'+965', label:'الكويت' }, { code:'+974', label:'قطر' }, { code:'+973', label:'البحرين' },
  { code:'+968', label:'عُمان' }, { code:'+962', label:'الأردن' }, { code:'+970', label:'فلسطين' },
  { code:'+961', label:'لبنان' }, { code:'+963', label:'سوريا' }, { code:'+964', label:'العراق' },
  { code:'+967', label:'اليمن' }, { code:'+218', label:'ليبيا' }, { code:'+249', label:'السودان' },
  { code:'+212', label:'المغرب' }, { code:'+213', label:'الجزائر' }, { code:'+216', label:'تونس' },
  { code:'+90', label:'تركيا' }, { code:'+44', label:'بريطانيا' }, { code:'+1', label:'أمريكا / كندا' },
  { code:'+49', label:'ألمانيا' }, { code:'+33', label:'فرنسا' }, { code:'+39', label:'إيطاليا' },
  { code:'+34', label:'إسبانيا' }, { code:'+31', label:'هولندا' },
];
/**
 * '' when the number is fine, 'international' when it looks international but
 * does not match the chosen dialling code («دا لو رقم دولي اختار المفتاح»),
 * 'phone' when it is simply not a correct number.
 */
export function validatePhone(raw: string, countryCode = '+20', method: ContactMethod = 'whatsapp'): '' | 'international' | 'phone' {
  const contact = normalizeDigits(raw || '').trim();
  if (method === 'telegram' && /^@?[A-Za-z][A-Za-z0-9_]{3,31}$/.test(contact)) return '';
  const cleaned = contact.replace(/[\s()-]/g, '');
  const code = (countryCode || '+20').replace(/\D/g, '');
  if (!cleaned || !/^\+?\d+$/.test(cleaned)) return 'phone';
  if (cleaned.startsWith('+') || cleaned.startsWith('00')) {
    const intl = cleaned.replace(/^\+/, '').replace(/^00/, '');
    if (!intl.startsWith(code)) return 'international';
    const national = intl.slice(code.length).replace(/^0/, '');
    return national.length >= 6 && intl.length <= 15 && (code !== '20' || /^1[0125]\d{8}$/.test(national)) ? '' : 'phone';
  }
  const digits = cleaned;
  // Written with a country code but no + / 00: looks international.
  if (!digits.startsWith('0') && digits.length > 10 && COUNTRY_CODES.some((c) => digits.startsWith(c.code.slice(1)) && digits.length - c.code.length + 1 >= 9)) return 'international';
  if (code === '20') return /^01[0125]\d{8}$/.test(digits) ? '' : 'phone';
  const national = digits.replace(/^0/, '');
  return national.length >= 6 && national.length <= 12 ? '' : 'phone';
}
/** Contact as written in the WhatsApp message, with its dialling code. */
export function displayContact(v: Pick<BookingValues,'contact'|'countryCode'|'contactMethod'>): string {
  const contact = normalizeDigits(v.contact || '').trim();
  if (v.contactMethod === 'telegram' && /^@?[A-Za-z]/.test(contact)) return contact.startsWith('@') ? contact : `@${contact}`;
  const cleaned = contact.replace(/[\s()-]/g, '');
  if (cleaned.startsWith('+')) return cleaned;
  if (cleaned.startsWith('00')) return `+${cleaned.slice(2)}`;
  return `${v.countryCode || '+20'}${cleaned.replace(/^0/, '')}`;
}
export function weekdayOf(date: string): number { return new Date(`${date}T12:00:00`).getDay(); }
export function isWorkingDay(date: string): boolean { return /^\d{4}-\d{2}-\d{2}$/.test(date||'') && WORKING.includes(weekdayOf(date)); }
/** Services conflict when no single working day covers all of them. */
export function servicesConflict(services: number[]): boolean {
  if (services.length < 2) return false;
  return !WORKING.some((d) => services.every((s) => (SERVICE_DAYS[s] ?? WORKING).includes(d)));
}
/** Weekdays on which every selected service can be done in one visit. */
export function serviceWeekdays(services: number[]): number[] {
  if (!services.length) return [...WORKING];
  return WORKING.filter((d) => services.every((x) => (SERVICE_DAYS[x] ?? WORKING).includes(d)));
}
/** Weekdays selectable for a visit: all services together, or (two visits) any of them. */
export function visitWeekdays(services: number[], comeTwice = false): number[] {
  if (!services.length) return [...WORKING];
  return comeTwice
    ? WORKING.filter((d) => services.some((x) => (SERVICE_DAYS[x] ?? WORKING).includes(d)))
    : serviceWeekdays(services);
}
export function isBookingDateAvailable(date: string, services: number[], comeTwice = false, today = clinicNow()): boolean {
  return dateOk(date, today) && appointmentTimes(date,today).length>0 && visitWeekdays(services, comeTwice).includes(weekdayOf(date));
}
/** Calendar cells from the Sunday of the current week, `count` days. */
export function calendarDates(today = clinicNow(), count = 35): string[] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
  return Array.from({length: count}, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return isoDay(d); });
}
function dateOk(date:string, today:Date){ return /^\d{4}-\d{2}-\d{2}$/.test(date||'') && isoDay(new Date(date+'T12:00:00'))===date && date>=todayIso(today) && date<=maxIso(today) && isWorkingDay(date); }
export function validateBooking(v: Partial<BookingValues> & {phone?:string}, today = clinicNow()): Record<string,string> {
  const errors: Record<string,string> = {};
  const name=(v.name || '').trim();
  if (/\p{N}/u.test(name)) errors.name='nameNumber';
  else if (name && (name.match(/\p{L}/gu)?.length ?? 0)<2) errors.name='nameShort';
  else if (!name || name.length>100 || !/^[\p{L}\p{M} '’-]+$/u.test(name)) errors.name='name';
  { const age=normalizeDigits(v.age||''); const a=Number(age); if(!/^\d{1,3}$/.test(age) || a<17 || a>120) errors.age=/^\d{1,3}$/.test(age) && a<17 ? 'ageMinimum' : 'age'; }
  const contact = (v.contact ?? v.phone ?? '').trim();
  if(v.contactMethod && !['whatsapp','telegram','signal'].includes(v.contactMethod)) errors.contact='phone';
  if(v.countryCode && !COUNTRY_CODES.some(c=>c.code===v.countryCode))errors.contact='international';
  const phoneError = validatePhone(contact, v.countryCode || '+20', v.contactMethod || 'whatsapp');
  if (phoneError) errors.contact = phoneError;
  if (!v.services?.length || v.services.some(s=>!Number.isInteger(s)||!SERVICE_DAYS[s]) || new Set(v.services).size!==v.services.length || !canCoverInTwoVisits(v.services)) errors.services='services';
  if (!dateOk(v.date||'', today)) errors.date='date';
  else if (v.services?.length && !(v.comeTwice
      ? v.services.some((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date!)))
      : v.services.every((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date!))))) errors.date='closed';
  if (!appointmentTimes(v.date||'',today).includes(v.time||'')) errors.time='time';
  if (v.comeTwice) {
    if (!dateOk(v.date2||'', today) || v.date2===v.date) errors.date2='date';
    else if (v.services?.length && (!v.services.some((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date2!)))
      || !v.services.every((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date||'')) || (SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date2!))))) errors.date2='closed';
    if (!appointmentTimes(v.date2||'',today).includes(v.time2||'')) errors.time2='time';
  }
  return errors;
}


/** Frontend request cap (Ali: احصر عدد الطلبات): counted per device in
 *  localStorage, so it limits repeat requests from this device only — not a
 *  shared clinic capacity. One request per exact slot, at most
 *  MAX_BOOKING_REQUESTS_PER_DAY requests for one appointment day. */
export const MAX_BOOKING_REQUESTS_PER_DAY = 3;
export interface StoredBookingRequest { date: string; time: string }
const BOOKING_REQUESTS_KEY = 'merit-booking-requests-v1';
export function loadBookingRequests(storage: Pick<Storage,'getItem'> | undefined = typeof localStorage !== 'undefined' ? localStorage : undefined): StoredBookingRequest[] {
  try { const raw = storage?.getItem(BOOKING_REQUESTS_KEY); const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((r) => r && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && /^\d{2}:\d{2}$/.test(r.time)) : [];
  } catch { return []; }
}
export function saveBookingRequests(requests: StoredBookingRequest[], storage: Pick<Storage,'setItem'> | undefined = typeof localStorage !== 'undefined' ? localStorage : undefined): void {
  try { storage?.setItem(BOOKING_REQUESTS_KEY, JSON.stringify(requests)); } catch { /* private mode: cap simply does not persist */ }
}
export function countBookingRequests(requests: StoredBookingRequest[], date: string, time?: string): number {
  return requests.filter((r) => r.date === date && (time === undefined || r.time === time)).length;
}
export function bookingSlotStatus(requests: StoredBookingRequest[], date: string, time: string): 'ok' | 'slotFull' | 'dayFull' {
  if (!date) return 'ok';
  if (time && countBookingRequests(requests, date, time) >= 1) return 'slotFull';
  if (countBookingRequests(requests, date) >= MAX_BOOKING_REQUESTS_PER_DAY) return 'dayFull';
  return 'ok';
}
export function fullBookingDates(requests: StoredBookingRequest[]): string[] {
  return [...new Set(requests.map((r) => r.date))].filter((d) => countBookingRequests(requests, d) >= MAX_BOOKING_REQUESTS_PER_DAY);
}
export function recordBookingRequests(requests: StoredBookingRequest[], slots: StoredBookingRequest[]): StoredBookingRequest[] {
  const next = [...requests];
  for (const slot of slots) if (bookingSlotStatus(next, slot.date, slot.time) === 'ok') next.push(slot);
  return next;
}

const LOCALES: Record<string,string> = { ar:'ar-EG', en:'en-GB', fr:'fr-FR', es:'es-ES', de:'de-DE', tr:'tr-TR', sw:'sw-KE', ur:'ur-PK', zh:'zh-CN', hi:'hi-IN' };
export function weekdayName(day: number, lang: string, style: 'long'|'short' = 'long'): string {
  // 2027-01-03 is a Sunday.
  return new Intl.DateTimeFormat(LOCALES[lang] ?? 'en-GB', { weekday: style }).format(new Date(2027, 0, 3 + day));
}
export function serviceDayNames(service: number, lang: string): string {
  const days = SERVICE_DAYS[service] ?? WORKING;
  return days.length === WORKING.length
    ? `${weekdayName(0, lang)}–${weekdayName(4, lang)}`
    : days.map((d) => weekdayName(d, lang)).join('، ');
}
function fullDate(date: string, lang: string): string {
  return new Intl.DateTimeFormat(LOCALES[lang] ?? 'en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(new Date(`${date}T12:00:00`));
}

/** Merit's own week: working days, and which selected services run on each.
 *  A day is highlighted only when every selected service is available that
 *  day; days with only some of them, days off, and unavailable days are shaded. */
export function ServiceWeekCalendar({ services, serviceName, comeTwice = false }: { services: number[]; serviceName: (i:number)=>string; comeTwice?: boolean }) {
  const { t, lang } = useI18n();
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface" aria-live="polite">
      <div className="border-b border-border px-4 py-3.5">
        <p className="m-0 text-sm font-bold">{t('booking.calendar','كالندر ميريت — أيام الشغل')} <span className="font-normal text-text-muted">({t('booking.workingDays','أيام الشغل: من الأحد للخميس.')})</span></p>
        <p className="m-0 mt-1.5 text-xs leading-relaxed text-text-muted">{services.length
          ? t('booking.calendarHint','اليوم المظلّل بالأخضر هو اللي الخدمة اللي اخترتها متوفرة فيه. باقي الأيام مظلّلة ومش متاحة للخدمة دي.')
          : t('booking.chooseServiceDays','اختار خدمة وهنظلّل لك الأيام اللي هي متوفرة فيها بس.')}</p>
      </div>
      <div className="grid grid-cols-4 gap-px bg-border sm:grid-cols-7" role="list" aria-label={t('booking.calendar','كالندر ميريت — أيام الشغل')}>
        {[0,1,2,3,4,5,6].map((d) => {
          const off = !WORKING.includes(d);
          const selectable = !off && (!services.length || visitWeekdays(services, comeTwice).includes(d));
          const state = off ? t('booking.dayOff','إجازة — مش شغالين')
            : !services.length ? t('booking.available','يوم شغل')
            : selectable ? t('booking.allServices','كل الخدمات المختارة متوفرة')
            : t('booking.serviceUnavailable','الخدمة مش متوفرة في اليوم ده');
          return (
            <div key={d} role="listitem" aria-label={`${weekdayName(d, lang)} — ${state}`} title={state}
              className={`flex min-h-[4.75rem] flex-col items-center justify-center gap-1 px-1 py-2.5 text-center ${selectable ? 'bg-accent-soft' : 'bg-surface-muted'}`}>
              <span className={`block w-full truncate text-[11px] font-bold uppercase tracking-wide ${selectable ? 'text-primary' : 'text-text-subtle'}`}>{weekdayName(d, lang, 'short')}</span>
              <span className={`block text-xs font-bold leading-tight ${selectable ? 'text-text' : 'text-text-subtle'}`}>{off ? `✕ ${t('booking.dayOffShort','إجازة')}` : selectable ? `✓ ${t('booking.available','متاح')}` : `✕ ${t('booking.unavailableShort','مش متاحة')}`}</span>
            </div>);
        })}
      </div>
      {services.length > 0 && <ul className="m-0 list-none space-y-1 border-t border-border px-4 py-3 text-xs text-text-muted">
        {services.map((x) => <li key={x} className="font-bold text-text">✓ {t('booking.serviceDay','لأن معاد {service} يوم {day}').replace('{service}',serviceName(x)).replace('{day}',(SERVICE_DAYS[x] ?? WORKING).map((d)=>weekdayName(d, lang)).join('، '))}</li>)}
      </ul>}
    </div>
  );
}

/** Why two visits: the chosen services do not run on a shared day. */
export function ConflictExplanation({ services, serviceName }: { services: number[]; serviceName: (i:number)=>string }) {
  const { t, lang } = useI18n();
  return (
    <div className="space-y-2">
      <p className="m-0 text-sm leading-relaxed text-note-text">{t('booking.conflictWhy','سبب «هتيجي مرتين»: الخدمات اللي اخترتها مش بتتقدم في نفس اليوم، فمش هينفع يتعملوا كلهم في زيارة واحدة:')}</p>
      <ul className="m-0 ps-5 space-y-1 text-sm text-note-text">
        {services.map((x) => <li key={x}>{t('booking.serviceDay','لأن معاد {service} يوم {day}').replace('{service}',serviceName(x)).replace('{day}',(SERVICE_DAYS[x] ?? WORKING).map((d)=>weekdayName(d, lang)).join('، '))}</li>)}
      </ul>
      <p className="m-0 font-bold text-note-text">{t('booking.conflict','في تعارض في المواعيد تحب تيجي مرتين؟')}</p>
    </div>
  );
}

/** Date calendar: only days the selected service(s) run are enabled;
 *  days off and unavailable days stay visible but shaded and disabled. */
export function BookingCalendar({ value, onChange, services, comeTwice = false, label, firstDate = '', count: _count, fullDates = [] }:
  { value: string; onChange: (date:string)=>void; services: number[]; comeTwice?: boolean; label: string; firstDate?: string; count?: number; fullDates?: string[] }) {
  const { t, lang } = useI18n();
  const today = clinicNow();
  const [month, setMonth] = useState(()=>(value || todayIso()).slice(0,7)+'-01');
  const shown = new Date(month+'T12:00:00');
  const move = (offset:number)=>{const d=new Date(shown);d.setMonth(d.getMonth()+offset);setMonth(isoDay(d));};
  const monthText = new Intl.DateTimeFormat(LOCALES[lang],{month:'long',year:'numeric'}).format(shown);
  const dates=calendarDates(shown,42);
  const serviceName=(id:number)=>id<SITE_CONFIG.freeServices.length
    ? t(`site.free.${id}`,SITE_CONFIG.freeServices[id])
    : t('services.labHeading','خصم على تحاليل المعامل');
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-border px-2 py-1.5">
        <button type="button" aria-label={t('booking.previousMonth','Previous month')} disabled={month.slice(0,7)<=todayIso().slice(0,7)} onClick={()=>move(-1)} className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text transition-colors duration-150 hover:bg-band disabled:opacity-30 motion-reduce:transition-none"><ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden /></button>
        <div className="min-w-0 text-center">
          <p className="m-0 text-sm font-bold">{label}</p>
          <strong aria-live="polite" className="block text-xs font-bold text-text-muted">{monthText}</strong>
        </div>
        <button type="button" aria-label={t('booking.nextMonth','Next month')} disabled={month.slice(0,7)>=maxIso().slice(0,7)} onClick={()=>move(1)} className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text transition-colors duration-150 hover:bg-band disabled:opacity-30 motion-reduce:transition-none"><ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden /></button>
      </div>
      <p className="m-0 border-b border-border px-3 py-2 text-[11px] leading-relaxed text-text-muted">{t('booking.calendarHint','اليوم المظلّل بالأخضر هو اللي الخدمة اللي اخترتها متوفرة فيه. باقي الأيام مظلّلة ومش متاحة للخدمة دي.')}</p>
      <div className="grid grid-cols-7 gap-px bg-border" role="group"  aria-label={label}>
        {[0,1,2,3,4,5,6].map((d)=><span key={d} className="block truncate bg-surface px-0.5 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-text-muted">{weekdayName(d, lang, 'short')}</span>)}
        {dates.map((date) => {
          const sameMonth=date.slice(0,7)===month.slice(0,7);
          const covers = !firstDate || (date!==firstDate && services.every(s=>(SERVICE_DAYS[s]??[]).includes(weekdayOf(firstDate)) || (SERVICE_DAYS[s]??[]).includes(weekdayOf(date))));
          const pairCoverage=!comeTwice || firstDate || calendarDates(today,70).some(second=>second!==date && isBookingDateAvailable(second,services,true,today) && services.every(s=>(SERVICE_DAYS[s]??[]).includes(weekdayOf(date)) || (SERVICE_DAYS[s]??[]).includes(weekdayOf(second))));
          const full = fullDates.includes(date);
          const available = !full && sameMonth && Boolean(pairCoverage) && covers && isBookingDateAvailable(date, services, comeTwice, today);
          const dateServices=available
            ? services.filter(id=>(SERVICE_DAYS[id] ?? []).includes(weekdayOf(date))).map(serviceName)
            : [];
          const off = !WORKING.includes(weekdayOf(date));
          const selected = value === date;
          const state = available ? t('booking.available','متاح') : full ? t('booking.dayFull','اليوم ده مليان طلبات من الجهاز ده، اختار يوم تاني.') : off ? t('booking.dayOff','إجازة — مش شغالين') : t('booking.serviceUnavailable','الخدمة مش متوفرة في اليوم ده');
          return (
            <button key={date} type="button" disabled={!available} aria-pressed={selected}
              aria-label={`${fullDate(date, lang)} — ${state}${dateServices.length ? ' — '+dateServices.join('، ') : ''}`} title={state} onClick={()=>onChange(date)}
              className={`flex min-h-[3rem] flex-col items-center justify-center gap-1 px-0.5 py-2 text-[15px] font-bold leading-none transition-colors duration-150 motion-reduce:transition-none ${selected
                ? 'bg-primary text-primary-ink'
                : available ? 'bg-surface text-text hover:bg-accent-soft'
                : 'bg-surface-muted/40 text-text-subtle cursor-not-allowed'}`}>
              <span className={sameMonth ? 'block' : 'block opacity-40'}>{sameMonth ? Number(date.slice(8,10)) : '·'}</span>
              {dateServices.length > 0 && <span aria-hidden="true" className={`block h-1.5 w-1.5 rounded-full ${selected ? 'bg-primary-ink' : 'bg-primary'}`} />}
            </button>);
        })}
      </div>
      <p className="m-0 border-t border-border px-3 py-2 text-xs text-text-muted" role="status">{value
        ? `${fullDate(value, lang)}`
        : t('booking.pickDay','اختار يوم من الأيام المتاحة المظلّلة.')}</p>
    </div>
  );
}

export default function BookingPage({ embedded = false }: { embedded?: boolean }) {
  const { t, lang } = useI18n();
  const errorId=useId();
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [form, setForm] = useState<BookingValues>(emptyBooking);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [sent, setSent] = useState(false);
  const [requests, setRequests] = useState<StoredBookingRequest[]>(() => loadBookingRequests());
  const [telegramUnavailable,setTelegramUnavailable]=useState(false);
  const [tgPayload, setTgPayload] = useState<TelegramBookingPayload | null>(null);
  usePageMeta({ enabled: !embedded, title: t('booking.title','طلب خدمة / حجز معاد'), description: t('booking.intro','اكتب الاسم المفضل وطريقة التواصل واختار الخدمة والمعاد، وهنبعت الطلب على واتساب.') });
  const field='min-w-0 w-full rounded-lg border border-border bg-surface px-3.5 py-3.5 text-base text-text transition-colors duration-150 hover:border-border-strong focus:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary motion-reduce:transition-none';
  const label='block space-y-1.5'; const labelText='text-sm font-bold text-text'; const hint='text-xs leading-relaxed text-text-muted';
  const set=(k:keyof BookingValues)=>(e:{target:{value:string}})=>{
    const value=k==='age'?normalizeDigits(e.target.value):e.target.value;
    setErrors(prev=>{const next={...prev};delete next[k];return next;});
    setForm(f=>({...f,[k]:value}));
  };
  const changeDate=(date:string,second=false)=>{
    setForm(f=>{
      const next={...f,...(second?{date2:date}:{date})};
      if(!appointmentTimes(next.date).includes(next.time))next.time='';
      if(!appointmentTimes(next.date2).includes(next.time2))next.time2='';
      if(!second && next.comeTwice && validateBooking(next).date2){next.date2='';next.time2='';}
      return next;
    });
    setErrors(prev=>{const next={...prev};for(const k of ['date','date2','time','time2'])delete next[k];return next;});
  };
  const changeTime=(value:string,second=false)=>{
    const key=second?'time2':'time';
    setForm(f=>({...f,[key]:value}));
    setErrors(prev=>{const next={...prev};delete next[key];return next;});
  };
  const serviceName=(i:number)=> i<SITE_CONFIG.freeServices.length ? t(`site.free.${i}`,SITE_CONFIG.freeServices[i]) : t('services.labHeading','خصم على تحاليل المعامل');
  const toggleService=(i:number)=>setForm(f=>({...f,comeTwice:false,date:'',time:'',date2:'',time2:'',services:f.services.includes(i)?f.services.filter(s=>s!==i):[...f.services,i].sort((a,b)=>a-b)}));
  const conflict=servicesConflict(form.services);
  const err=(k:string)=>shownErrors[k]?<span id={errorId+k} role="alert" className="text-sm font-bold text-note-text">{
    shownErrors[k]==='nameNumber'?t('booking.nameNumber','الاسم المفضل مينفعش يحتوي على أرقام.')
    :shownErrors[k]==='nameShort'?t('booking.nameShort','الاسم المفضل مينفعش يكون أقل من حرفين.')
    :shownErrors[k]==='ageMinimum'?t('booking.ageMinimum','لازم السن يكون 17 سنة على الأقل.')
    :shownErrors[k]==='closed'?t('booking.closedDay','مش شغالين في اليوم ده، أو خدمة من اللي اخترتها مش متاحة فيه. اختار يوم تاني.')
    :shownErrors[k]==='international'?t('booking.internationalHint','دا لو رقم دولي اختار المفتاح — اختار مفتاح الدولة من القائمة اللي جنب الرقم، أو اكتب الرقم من غير مفتاح الدولة.')
    :shownErrors[k]==='phone'?t('booking.phoneError','رقم الهاتف مش مظبوط. اكتبه صح، زي 01xxxxxxxxx، أو اختار مفتاح الدولة لو الرقم دولي.')
    :t('booking.error','راجع الخانة دي من فضلك.')}</span>:null;
  // Shared errors are used by both booking entry points.

  const shownErrors: Record<string,string> = errors;
  const capStatus = bookingSlotStatus(requests, form.date, form.time);
  const capStatus2 = form.comeTwice ? bookingSlotStatus(requests, form.date2, form.time2) : 'ok';
  const capError = capStatus !== 'ok' ? capStatus : capStatus2;
  const stepValid=(s:number)=>{ const e=validateBooking(form);
    if(s===0) return !e.name&&!e.age&&!e.contact;
    if(s===1) return !e.services && (!conflict || (form.comeTwice && canCoverInTwoVisits(form.services)));
    return Object.keys(e).length===0 && capError === 'ok'; };
  const next=()=>{ if(stepValid(step)){setErrors({});setStep(s=>Math.min(2,s+1));setReached(r=>Math.max(r,Math.min(2,step+1)));} else {
    setErrors(validateBooking(form));
    requestAnimationFrame(()=>document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  } };
  const methodLabel={whatsapp:'WhatsApp',telegram:'Telegram',signal:'Signal'}[form.contactMethod];
  const message=[
    `${t('booking.title','طلب خدمة / حجز معاد')} — ميريت`,
    `${t('booking.name','الاسم المفضل')}: ${form.name.trim().replace(/\s+/g,' ')}`,
    `${t('booking.age','السن')}: ${normalizeDigits(form.age)}`,
    `${t('booking.contactMethod','طريقة التواصل')}: ${methodLabel} — ${displayContact(form)}`,
    `${t('booking.service','طلب الخدمة')}: ${form.services.map(serviceName).join('، ')}`,
    `${t('booking.date','اليوم')}: ${form.date} ${form.time}`,
    ...(form.comeTwice?[`${t('booking.secondVisit','الزيارة التانية')}: ${form.date2} ${form.time2}`]:[]),
  ].join('\n');
  const submit=(e:FormEvent)=>{ e.preventDefault(); const errs=validateBooking(form); setErrors(errs);
    if(step<2){next();return;}
    if(Object.keys(errs).length||!stepValid(2)){
      if(errs.name||errs.age||errs.contact)setStep(0);else if(errs.services)setStep(1);
      return;
    }
    if(form.contactMethod==='telegram' && !TELEGRAM_CONFIRM_READY){setTelegramUnavailable(true);return;}
    setTelegramUnavailable(false);
    const nextRequests = recordBookingRequests(requests, [{date:form.date,time:form.time}, ...(form.comeTwice?[{date:form.date2,time:form.time2}]:[])]);
    setRequests(nextRequests); saveBookingRequests(nextRequests);
    if (TELEGRAM_CONFIRM_READY) setTgPayload({
      name: form.name.trim(), age: normalizeDigits(form.age), contactMethod: form.contactMethod,
      contact: displayContact(form), services: form.services.map(serviceName),
      date: form.date, time: form.time,
      ...(form.comeTwice ? { date2: form.date2, time2: form.time2 } : {}),
      language: lang,
    });
    if(form.contactMethod!=='telegram')window.open(buildWhatsappUrl(message),'_blank','noopener,noreferrer');
    setSent(true); };
  const steps=[t('booking.step1','استمارة الوصول'),t('booking.step2','طلب الخدمة'),t('booking.step3','معاد الحجز')];
  return (
    <div className="mx-auto max-w-[760px] min-w-0 px-4 pb-28 pt-4 sm:py-10">
      {!embedded && <Breadcrumb items={[{label:t('crumb.home','الرئيسية'),to:'/'},{label:t('booking.title','طلب خدمة / حجز معاد')}]} />}

      <header className="relative mt-4 overflow-hidden rounded-2xl border border-border bg-band px-4 py-4 sm:px-8 sm:py-5">
        <span aria-hidden="true" className="pointer-events-none absolute -end-6 -top-8 block h-24 w-24 rounded-full bg-primary/[0.06]" />
        <h1 className="merit-heading relative m-0 flex items-start gap-2.5 text-xl font-bold leading-tight text-text sm:text-2xl">
          <span aria-hidden="true" className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-ink"><CalendarCheck className="h-5 w-5" aria-hidden="true"/></span>
          <span>{t('booking.title','طلب خدمة / حجز معاد')}</span>
        </h1>
        <p className="relative m-0 mt-2 text-xs leading-relaxed text-text-muted sm:text-sm">{t('booking.intro','اكتب الاسم المفضل وطريقة التواصل، اختار الخدمة أو أكتر من خدمة، وبعدين المعاد اللي هتيجي فيه. الطلب بيتبعت على واتساب لما تدوس إرسال بنفسك.')}</p>
      </header>

      {!sent && <ol className="hidden" aria-label={t('booking.title','طلب خدمة')}>
        {steps.map((s,i)=>(<li key={s}><button type="button" disabled={i>reached} onClick={()=>{if(i>0&&!stepValid(0)){setStep(0);setErrors(validateBooking(form));return;}if(i>1&&!stepValid(1)){setStep(1);return;}setStep(i);}} aria-current={step===i?'step':undefined}
          className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-bold ${step===i?'border-primary bg-primary text-primary-ink':i<step?'border-primary/50 bg-accent-soft text-text':'border-border bg-surface text-text-muted'} disabled:opacity-60`}>{i+1}. {s}</button></li>))}
      </ol>}

      {sent ? (
        <div role="status" className="mt-5 overflow-hidden rounded-2xl border border-safe-border bg-safe-soft">
          <div className="flex items-start gap-3 border-b border-safe-border/50 px-5 py-4">
            <span aria-hidden="true" className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-safe-border/20 text-safe-text"><Check className="h-5 w-5" aria-hidden="true"/></span>
            <p className="m-0 flex-1 font-bold text-safe-text">{form.contactMethod==='telegram'?t('booking.tgContinue','كمّل تأكيد الحجز مع بوت ميريت. افتح تليجرام من الزرار واكتب الكود هنا.') : t('booking.confirmed','رسالتك جاهزة. دوس إرسال في واتساب علشان طلبك يوصل لميريت. المعاد محتاج تأكيد من الفريق.')}</p>
          </div>
          <div className="space-y-4 px-5 py-4">
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {[['/','nav.home'],['/services','nav.services'],['/guide','nav.guide'],['/contact','nav.contact']].map(([to,key])=><Link key={to} to={to} className="text-sm font-bold underline underline-offset-4">{t(key,key)}</Link>)}
            </div>
            <a href={buildWhatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-block text-sm underline underline-offset-4">{form.contactMethod==='telegram'?t('booking.whatsappAlternative','استخدم واتساب بدل تليجرام'):t('booking.retry','WhatsApp did not open? Try again')}</a>
            {TELEGRAM_CONFIRM_READY && tgPayload && <TelegramConfirm payload={tgPayload} />}
          </div>
        </div>
      ) : (
      <form onSubmit={submit} noValidate className="mt-5 overflow-hidden rounded-2xl border border-border bg-surface">
        {step===0 && <fieldset className="m-0 border-0 p-0"><legend className="w-full border-b border-border px-5 py-3.5 text-base font-bold sm:px-8">{steps[0]}</legend>
          <div className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-8">
            <label className={label}><span className={labelText}>{t('booking.name','الاسم المفضل')}</span><input value={form.name} onChange={set('name')} autoComplete="name" className={field} aria-describedby={errors.name?errorId+"name":undefined} aria-invalid={!!errors.name}/>{err('name')}</label>
            <label className={label}><span className={labelText}>{t('booking.age','السن')}</span><input type="text" inputMode="numeric" min={17} max={120} value={normalizeDigits(form.age)} onChange={set('age')} className={field} aria-describedby={errors.age?errorId+"age":undefined} aria-invalid={!!errors.age}/>{err('age')}</label>
            <label className={label}><span className={labelText}>{t('booking.contactMethod','طريقة التواصل')}</span>
              <select value={form.contactMethod} onChange={set('contactMethod')} className={field}>
                <option value="whatsapp">WhatsApp</option><option value="telegram">Telegram</option><option value="signal">Signal</option>
              </select></label>
            <label className={label}><span className={labelText}>{t('booking.contactHandle','اليوزر أو رقم التواصل')}</span>
              <span className="flex gap-2">
                <select value={form.countryCode} onChange={set('countryCode')} dir="ltr" aria-label={t('booking.countryCode','مفتاح الدولة')}
                  className="w-[6.5rem] shrink-0 rounded-lg border border-border bg-surface px-2 py-3.5 text-base text-text transition-colors duration-150 hover:border-border-strong focus:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary motion-reduce:transition-none sm:w-[8rem]">
                  {COUNTRY_CODES.map((c)=><option key={c.code} value={c.code}>{c.code} {c.label}</option>)}
                </select>
                <input value={form.contact} onChange={set('contact')} dir="ltr" autoComplete="off" inputMode={form.contactMethod==='telegram'?'text':'tel'} placeholder={form.contactMethod==='telegram'?'@username':'01xxxxxxxxx'} className={field} aria-describedby={shownErrors.contact?errorId+"contact":undefined} aria-invalid={!!shownErrors.contact}/>
              </span>
              <span className={hint}>{t('booking.contactHint','سيجنال أو تليجرام أو واتساب — اكتب اليوزر أو الرقم اللي نكلمك عليه.')}</span>{err('contact')}</label>
          </div></fieldset>}
        {step===1 && <fieldset className="m-0 border-0 p-0"><legend className="w-full border-b border-border px-5 py-4 text-lg font-bold sm:px-8">{steps[1]}</legend>
          <div className="space-y-5 px-5 py-6 sm:px-8">
            <p className={`${hint} m-0`}>{t('booking.servicesHint','ممكن تختار كذا خدمة مع بعض.')}</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label={steps[1]}>
              {Array.from({length:SITE_CONFIG.freeServices.length+1},(_,i)=>{const active=form.services.includes(i);return (
                <button key={i} type="button" aria-pressed={active} onClick={()=>toggleService(i)}
                  className={`flex min-h-[3.5rem] items-center gap-3 rounded-lg border px-3.5 py-3 text-start text-sm font-bold transition-colors duration-150 motion-reduce:transition-none ${active?'border-primary bg-accent-soft text-text':'border-border bg-surface text-text hover:border-border-strong hover:bg-band'}`}>
                  <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${active?'border-primary bg-primary text-primary-ink':'border-border-strong bg-surface text-transparent'}`}>{active?<Check className="h-4 w-4"/>:null}</span>
                  <span className="min-w-0">{serviceName(i)}<span className="mt-0.5 block text-xs font-normal text-text-muted">{(SERVICE_DAYS[i] ?? WORKING).length === WORKING.length ? serviceDayNames(i, lang) : t('booking.onlyDays','{days} فقط').replace('{days}', serviceDayNames(i, lang))}</span></span>
                </button>);})}
            </div>{err('services')}
            <ServiceWeekCalendar services={form.services} serviceName={serviceName} comeTwice={form.comeTwice} />
            {form.services.includes(0)&&<p role="alert" className="m-0 rounded-lg border border-note-border bg-note-bg px-3.5 py-3 text-sm font-bold text-note-text">{t('services.quiz.pepNote','الوقاية بعد التعرض (PEP) عاجلة: لازم تبدأ خلال 72 ساعة من التعرض، وكل ساعة بتفرق. كلمنا بسرعة على الرقم 01155890128 واتساب.')}</p>}
            {conflict && <div role="alert" className="space-y-3 rounded-lg border border-note-border bg-note-bg px-4 py-4">
              <ConflictExplanation services={form.services} serviceName={serviceName} />
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={!canCoverInTwoVisits(form.services)} aria-pressed={form.comeTwice} onClick={()=>setForm(f=>({...f,comeTwice:true}))} className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-bold transition-colors duration-150 motion-reduce:transition-none ${form.comeTwice?'border-primary bg-primary text-primary-ink':'border-border-strong bg-surface hover:bg-band'}`}>{t('booking.comeTwice','أيوه، آجي مرتين')}</button>
                <button type="button" onClick={()=>setForm(f=>({...f,comeTwice:false}))} className="min-h-11 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-bold transition-colors duration-150 hover:bg-band motion-reduce:transition-none">{t('booking.adjustServices','لا، أغيّر الخدمات')}</button>
              </div></div>}
          </div></fieldset>}
        {step===2 && <fieldset className="m-0 border-0 p-0"><legend className="w-full border-b border-border px-5 py-4 text-lg font-bold sm:px-8">{steps[2]}</legend>
          <div className="space-y-5 px-5 py-6 sm:px-8">
            <p className="m-0 text-sm leading-relaxed text-text-muted">{t('booking.noPersonal','اختار معاد مناسب. المعاد المطلوب محتاج تأكيد من فريق ميريت.')} {t('booking.workingDays','أيام الشغل: من الأحد للخميس.')}</p>
            <BookingCalendar label={t('booking.date','اليوم')} value={form.date} services={form.services} comeTwice={form.comeTwice} fullDates={fullBookingDates(requests)} onChange={date=>changeDate(date)} />{err('date')}
            <AppointmentTimePicker date={form.date} value={form.time} label={t('booking.time','الساعة')} onChange={value=>changeTime(value)} error={errors.time?t('booking.timeError','اختار ساعة من المواعيد المتاحة.'):undefined} />
            {form.comeTwice && <>
              <BookingCalendar label={`${t('booking.secondVisit','الزيارة التانية')} — ${t('booking.date','اليوم')}`} value={form.date2} services={form.services} comeTwice firstDate={form.date} fullDates={fullBookingDates(requests)} onChange={date=>changeDate(date,true)} />{err('date2')}
              <AppointmentTimePicker date={form.date2} value={form.time2} label={t('booking.secondVisit','الزيارة التانية')+' — '+t('booking.time','الساعة')} onChange={value=>changeTime(value,true)} error={errors.time2?t('booking.timeError','اختار ساعة من المواعيد المتاحة.'):undefined} />
            </>}
            {form.date && <p className="m-0 text-sm font-bold text-text-muted" role="status">{t('booking.requestCount','طلباتك من الجهاز ده لليوم المختار: {count} من {max}').replace('{count}', String(countBookingRequests(requests, form.date))).replace('{max}', String(MAX_BOOKING_REQUESTS_PER_DAY))}</p>}
            {capError !== 'ok' && <p role="alert" className="m-0 rounded-lg border border-note-border bg-note-bg px-3.5 py-3 text-sm font-bold text-note-text">{capError === 'slotFull' ? t('booking.slotFull','المعاد ده مليان: اتطلب قبل كده من الجهاز ده. اختار ساعة تانية أو يوم تاني.') : t('booking.dayFull','اليوم ده مليان طلبات من الجهاز ده، اختار يوم تاني.')}</p>}
            <dl className="m-0 overflow-hidden rounded-xl border border-border text-sm">
              {[[t('booking.name','الاسم المفضل'),form.name],[t('booking.age','السن'),form.age],[methodLabel,displayContact(form)],[t('booking.service','طلب الخدمة'),form.services.map(serviceName).join('، ')],[t('booking.date','اليوم'),`${form.date} ${form.time}`],...(form.comeTwice?[[t('booking.secondVisit','الزيارة التانية'),`${form.date2} ${form.time2}`]]:[])]
                .map(([k,v])=>(<div key={k} className="flex items-baseline justify-between gap-3 border-b border-border px-3.5 py-2.5 last:border-b-0"><dt className="text-text-muted">{k}</dt><dd className="m-0 text-end font-bold">{v}</dd></div>))}
            </dl>
          </div></fieldset>}
        <div className="space-y-4 border-t border-border bg-surface px-5 py-4 sm:px-8">
 {form.contactMethod==='telegram'?<p className="m-0 text-sm leading-relaxed text-text-muted">{t('booking.tgPrivacy','بيانات الحجز بتتخزن في حساب ميريت على جوجل عشان الفريق يتابع، ومش بتظهر لحد تاني.')}</p>:<ReservationNotice />}
          {telegramUnavailable && <p role="alert" className="m-0 text-sm font-bold text-note-text">{t('booking.telegramUnavailable','تأكيد تليجرام مش متاح دلوقتي. جرّب تاني أو اختار واتساب.')}</p>}
          {!stepValid(step) && <p className="m-0 text-sm font-bold text-text-muted" role="status">{t('booking.completeStep','كمّل الخانات المطلوبة. اضغط التالي علشان تعرف إيه اللي محتاج تعديل.')}</p>}
          <div className="flex flex-wrap gap-3">
            {step>0&&<button type="button" onClick={()=>setStep(s=>s-1)} className="min-h-12 rounded-lg border border-border-strong bg-surface px-5 py-3 font-bold transition-colors duration-150 hover:bg-band motion-reduce:transition-none">{t('booking.back','رجوع')}</button>}
            {step<2
              ?<button type="button" onClick={next}
                  className="min-h-12 flex-1 min-w-[180px] rounded-lg bg-primary px-5 py-3 font-bold text-primary-ink transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none">{t('booking.next','التالي')}</button>
              :<button type="submit"
                  className="inline-flex min-h-12 flex-1 min-w-[180px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-primary-ink transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none">{form.contactMethod==='telegram'?<Send className="h-5 w-5" aria-hidden="true"/>:<MessageCircle className="h-5 w-5" aria-hidden="true"/>}{form.contactMethod==='telegram'?t('booking.telegramSubmit','كمّل على تليجرام لتأكيد الحجز'):t('booking.confirm','ابعت طلب الخدمة على واتساب')}</button>}
          </div>
        </div>
      </form>)}
    </div>
  );
}
