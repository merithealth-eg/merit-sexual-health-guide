import { FormEvent, useRef, useState } from 'react';
import { CalendarCheck, Check, Copy, MessageCircle } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { useToast } from '../hooks/useToast';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { BOOKING_ENDPOINT } from '../config/booking';
import { buildWhatsappUrl } from '../utils/whatsapp';

export interface BookingValues {
  phone: string;
  date: string;
  time: string;
}

const DAYS_AHEAD = 60;

function isoDay(d: Date): string {
  return `${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, '0')}-${`${d.getDate()}`.padStart(2, '0')}`;
}

export function todayIso(today = new Date()): string {
  return isoDay(today);
}

export function maxIso(today = new Date()): string {
  const d = new Date(today.getTime());
  d.setDate(d.getDate() + DAYS_AHEAD);
  return isoDay(d);
}

/** 01155890128 / +201155890128 / 0020 115 589 0128 → one canonical number. */
export function normalizePhone(raw: string): string {
  const cleaned = (raw || '').replace(/[^\d+]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('+')) return cleaned;
  if (cleaned.startsWith('00')) return `+${cleaned.slice(2)}`;
  if (cleaned.startsWith('0')) return `+20${cleaned.slice(1)}`;
  if (cleaned.startsWith('20')) return `+${cleaned}`;
  return cleaned;
}

export function validateBooking(v: BookingValues, today = new Date()): Record<string, string> {
  const errors: Record<string, string> = {};
  const digits = normalizePhone(v.phone).replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) errors.phone = 'phone';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date || '')) errors.date = 'date';
  else if (v.date < todayIso(today) || v.date > maxIso(today)) errors.date = 'date';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(v.time || '')) errors.time = 'time';
  else if (v.time < '08:00' || v.time > '21:59') errors.time = 'time';
  return errors;
}

type SendState = 'idle' | 'sending' | 'sent' | 'failed' | 'unavailable' | 'not_found' | 'fallback';

export default function BookingPage() {
  const { t, lang } = useI18n();
  const { showToast } = useToast();
  const [mode, setMode] = useState<'book' | 'manage'>('book');
  const [form, setForm] = useState<BookingValues>({ phone: '', date: '', time: '' });
  const [manage, setManage] = useState({
    reference: '',
    phone: '',
    action: 'cancel' as 'cancel' | 'reschedule',
    date: '',
    time: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SendState>('idle');
  const [touched, setTouched] = useState(false);
  const [reference, setReference] = useState('');
  const [hold, setHold] = useState(0);
  const holdRef = useRef<number | null>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLInputElement>(null);
  const reduced =
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  usePageMeta({
    title: t('booking.title', 'حجز معاد'),
    description: t(
      'booking.intro',
      'اختار يوم ووقت يناسبك وسيب رقم واتساب. فريق ميريت هيكمل معاك على واتساب لتأكيد المعاد. مش محتاج تكتب اسمك.',
    ),
  });

  const field =
    'w-full rounded-xl border border-border bg-surface px-3.5 py-3.5 text-base text-text outline-none focus:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus-ring)]';
  const label = 'block space-y-1.5';
  const labelText = 'text-sm font-bold text-text';
  const hintText = 'text-xs leading-relaxed text-text-muted';

  const set = (k: keyof BookingValues) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const setM = (k: string) => (e: { target: { value: string } }) =>
    setManage((f) => ({ ...f, [k]: e.target.value }));

  const fieldError = (k: string) =>
    errors[k] ? (
      <span role="alert" className="text-sm font-bold text-red-600 dark:text-red-400">
        {t('booking.error', 'راجع الخانة دي من فضلك.')}
      </span>
    ) : null;

  async function post(payload: Record<string, string>): Promise<void> {
    if (!BOOKING_ENDPOINT.startsWith('https://')) {
      setState('fallback');
      return;
    }
    setState('sending');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(BOOKING_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ ...payload, language: lang }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (data?.ok) {
        setReference(typeof data.reference === 'string' ? data.reference : '');
        setState('sent');
        return;
      }
      setState(
        data?.error === 'unavailable' ? 'unavailable' : data?.error === 'not_found' ? 'not_found' : 'failed',
      );
    } catch {
      // The request may or may not have reached the team; say so and offer a retry.
      setState('failed');
    } finally {
      window.clearTimeout(timer);
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (mode === 'manage') {
      if (!manage.reference.trim() || !normalizePhone(manage.phone)) {
        setState('failed');
        return;
      }
      if (manage.action === 'cancel' && !reduced && hold < 100) return;
      void post({
        action: manage.action,
        reference: manage.reference.trim().toUpperCase(),
        phone: normalizePhone(manage.phone),
        date: manage.date,
        time: manage.time,
      });
      return;
    }
    const errs = validateBooking(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      if (errs.phone) phoneRef.current?.focus();
      else if (errs.date) dateRef.current?.focus();
      else timeRef.current?.focus();
      return;
    }
    void post({ action: 'book', ...form, phone: normalizePhone(form.phone) });
  };

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      showToast(t('booking.copied', 'اتنسخ'));
    } catch {
      /* clipboard blocked: the code is on screen anyway */
    }
  };

  const holdStart = () => {
    if (reduced) return;
    const start = performance.now();
    const tick = () => {
      const p = Math.min(100, ((performance.now() - start) / 700) * 100);
      setHold(p);
      if (p < 100) holdRef.current = requestAnimationFrame(tick);
    };
    holdRef.current = requestAnimationFrame(tick);
  };
  const holdEnd = () => {
    if (holdRef.current) cancelAnimationFrame(holdRef.current);
    if (hold < 100) setHold(0);
  };

  const waText = `${t('booking.title', 'حجز معاد')} — ${form.phone} — ${form.date} ${form.time}`;
  const missing = [
    !form.phone.trim() && t('booking.phone', 'رقم واتساب'),
    !form.date && t('booking.date', 'اليوم'),
    !form.time && t('booking.time', 'المعاد'),
  ].filter(Boolean) as string[];
  const submitLabel =
    state === 'sending'
      ? t('booking.sending', 'بيتسجل…')
      : state === 'failed'
        ? t('booking.retry', 'جرّب تاني')
        : mode === 'manage'
          ? manage.action === 'cancel'
            ? t('booking.cancel', 'إلغاء الحجز')
            : t('booking.reschedule', 'تعديل المعاد')
          : t('booking.confirm', 'تأكيد الحجز');

  const whatsappLink = (text: string) => (
    <a
      href={buildWhatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 font-bold text-text"
    >
      <MessageCircle className="w-5 h-5 text-wa-green" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );

  return (
    <div className="max-w-[640px] mx-auto px-4 pt-6 pb-28 sm:py-8 space-y-5">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('booking.title', 'حجز معاد') },
        ]}
      />
      <div className="page-intro space-y-2">
        <h1 className="merit-heading text-2xl sm:text-3xl font-bold text-text m-0 flex items-center gap-2">
          <CalendarCheck className="w-7 h-7 text-primary" aria-hidden="true" />
          <span>{t('booking.title', 'حجز معاد')}</span>
        </h1>
        <p className="text-base leading-relaxed text-text-muted m-0">
          {t(
            'booking.intro',
            'اختار يوم ووقت يناسبك وسيب رقم واتساب. فريق ميريت هيكمل معاك على واتساب لتأكيد المعاد. مش محتاج تكتب اسمك.',
          )}
        </p>
      </div>

      <div
        role="tablist"
        aria-label={t('booking.title', 'حجز معاد')}
        className="relative inline-flex rounded-full border border-border bg-surface-muted p-1"
      >
        {(['book', 'manage'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            type="button"
            onClick={() => {
              setMode(m);
              setState('idle');
              setErrors({});
            }}
            className={`motion-tab-pill rounded-full px-4 py-2 text-sm font-bold ${mode === m ? 'bg-primary text-primary-ink shadow' : 'text-text-muted'}`}
          >
            {m === 'book' ? t('booking.bookTab', 'حجز') : t('booking.manage', 'إلغاء / تعديل')}
          </button>
        ))}
      </div>

      {state === 'sent' ? (
        <div role="status" className="rounded-2xl border border-safe-border bg-safe-soft p-5 sm:p-6 space-y-4">
          <p className="flex items-center gap-2 font-bold text-safe-text m-0">
            <Check className="w-5 h-5" aria-hidden="true" />
            <span>{t('booking.confirmed', 'وصلنا طلبك. هنكلمك على واتساب لتأكيد المعاد.')}</span>
          </p>
          {reference && (
            <div className="space-y-2">
              <p className={`${hintText} m-0`}>{t('booking.reference', 'كود الحجز')}</p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl font-black tracking-widest text-text" dir="ltr">
                  {reference}
                </span>
                <button
                  type="button"
                  onClick={copyRef}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 font-bold"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  {t('booking.copy', 'انسخ الكود')}
                </button>
              </div>
            </div>
          )}
          <p className="text-sm leading-relaxed text-text m-0">
            {t(
              'booking.whatNext',
              'هنبعتلك رسالة على واتساب من رقم ميريت للتأكيد. المعاد بيتسجل بالكود ده بس، مش باسمك. لو عايز تلغي أو تغيّر، استخدم الكود ورقمك في تاب «إلغاء / تعديل».',
            )}
          </p>
          {whatsappLink(waText)}
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-border bg-surface p-5 sm:p-6">
          {mode === 'manage' ? (
            <>
              <p className={`${hintText} m-0`}>
                {t('booking.manageHint', 'دخل كود الحجز ورقم الواتساب اللي حجزت بيه.')}
              </p>
              <label className={label}>
                <span className={labelText}>{t('booking.reference', 'كود الحجز')}</span>
                <input
                  value={manage.reference}
                  onChange={setM('reference')}
                  className={field}
                  dir="ltr"
                  autoCapitalize="characters"
                  placeholder="MRT-XXXXXXXX"
                  autoComplete="off"
                />
              </label>
              <label className={label}>
                <span className={labelText}>{t('booking.phone', 'رقم واتساب')}</span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={manage.phone}
                  onChange={setM('phone')}
                  className={field}
                  dir="ltr"
                  autoComplete="tel"
                />
              </label>
              <div className="flex flex-wrap gap-2">
                {(['cancel', 'reschedule'] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={manage.action === a}
                    onClick={() => setManage((f) => ({ ...f, action: a }))}
                    className={`motion-tab-pill rounded-full border px-4 py-2.5 text-sm font-bold ${manage.action === a ? 'border-primary bg-primary text-primary-ink' : 'border-border text-text-muted'}`}
                  >
                    {a === 'cancel' ? t('booking.cancel', 'إلغاء الحجز') : t('booking.reschedule', 'تعديل المعاد')}
                  </button>
                ))}
              </div>
              {manage.action === 'reschedule' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className={label}>
                    <span className={labelText}>{t('booking.newDate', 'اليوم الجديد')}</span>
                    <input
                      type="date"
                      value={manage.date}
                      min={todayIso()}
                      max={maxIso()}
                      onChange={setM('date')}
                      className={field}
                    />
                  </label>
                  <label className={label}>
                    <span className={labelText}>{t('booking.newTime', 'المعاد الجديد')}</span>
                    <input type="time" value={manage.time} onChange={setM('time')} className={field} />
                  </label>
                </div>
              )}
            </>
          ) : (
            <>
              <label className={label}>
                <span className={labelText}>{t('booking.phone', 'رقم واتساب')}</span>
                <input
                  ref={phoneRef}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={set('phone')}
                  aria-invalid={!!errors.phone}
                  placeholder="01xxxxxxxxx"
                  className={field}
                />
                <span className={hintText}>{t('booking.phoneHint', 'الرقم اللي هنكلمك عليه على واتساب.')}</span>
                {fieldError('phone')}
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  <span className={labelText}>{t('booking.date', 'اليوم')}</span>
                  <input
                    ref={dateRef}
                    type="date"
                    value={form.date}
                    min={todayIso()}
                    max={maxIso()}
                    onChange={set('date')}
                    aria-invalid={!!errors.date}
                    className={field}
                  />
                  {fieldError('date')}
                </label>
                <label className={label}>
                  <span className={labelText}>{t('booking.time', 'المعاد')}</span>
                  <input
                    ref={timeRef}
                    type="time"
                    value={form.time}
                    min="08:00"
                    max="21:59"
                    step={900}
                    onChange={set('time')}
                    aria-invalid={!!errors.time}
                    className={field}
                  />
                  {fieldError('time')}
                </label>
              </div>
            </>
          )}

          {state === 'unavailable' && (
            <p role="alert" className="m-0 rounded-xl border border-note-border bg-note-bg p-3 font-bold text-note-text">
              {t('booking.unavailable', 'المعاد ده محجوز. اختار وقت تاني.')}
            </p>
          )}
          {state === 'not_found' && (
            <p role="alert" className="m-0 rounded-xl border border-urgent-border bg-urgent-soft p-3 font-bold text-urgent-text">
              {t('booking.notFound', 'مفيش حجز بالكود والرقم دول. راجع الكود أو كلمنا على واتساب.')}
            </p>
          )}
          {state === 'failed' && (
            <p role="alert" className="m-0 rounded-xl border border-urgent-border bg-urgent-soft p-3 font-bold text-urgent-text">
              {t('booking.failed', 'مقدرناش نسجل. يمكن النت قطع — جرّب تاني أو ابعتلنا واتساب.')}
            </p>
          )}
          {state === 'fallback' && (
            <p role="alert" className="m-0 rounded-xl border border-note-border bg-note-bg p-3 text-sm font-bold text-note-text">
              {t('booking.fallback', 'الحجز الإلكتروني لسه مش متفعل، ابعتلنا على واتساب وهنسجلك.')}
            </p>
          )}

          <p className="m-0 text-xs leading-relaxed text-text-muted">
            {t(
              'booking.privacy',
              'اللي بتكتبه بيروح لفريق ميريت بس (شيت حجوزات خاص بيهم) عشان يثبتوا المعاد. مفيش اسم ولا سؤال عن حالتك الصحية، ومفيش حاجة بتتحفظ على الموقع نفسه.',
            )}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              onPointerDown={mode === 'manage' && manage.action === 'cancel' ? holdStart : undefined}
              onPointerUp={holdEnd}
              onPointerLeave={holdEnd}
              onPointerCancel={holdEnd}
              disabled={state === 'sending'}
              aria-busy={state === 'sending'}
              className="motion-toggle relative min-w-[200px] flex-1 overflow-hidden rounded-xl bg-primary px-5 py-4 text-base font-bold text-primary-ink disabled:opacity-70"
            >
              {mode === 'manage' && manage.action === 'cancel' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 start-0 bg-black/20 motion-reduce:hidden"
                  style={{ width: `${hold}%` }}
                />
              )}
              <span className="relative">{submitLabel}</span>
            </button>
            {(state === 'failed' || state === 'fallback') && whatsappLink(waText)}
          </div>

          {mode === 'manage' && manage.action === 'cancel' && (
            <p className={`${hintText} m-0`}>
              {t('booking.holdHint', 'اضغط مطول على الزرار لحد ما الشريط يكتمل.')}
            </p>
          )}
          {mode === 'book' && missing.length > 0 && !touched && (
            <p className={`${hintText} m-0`} aria-live="polite">
              {t('booking.missingPrefix', 'ناقص:')} {missing.join(' · ')}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
