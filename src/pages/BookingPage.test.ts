import { describe, expect, it } from 'vitest';
import { maxIso, normalizePhone, todayIso, validateBooking } from './BookingPage';

const today = new Date('2026-12-31T10:00:00');
const ok = { phone: '01155890128', date: '2027-01-05', time: '15:00' };

describe('booking phone normalisation', () => {
  it('turns local, international and spaced numbers into one form', () => {
    expect(normalizePhone('01155890128')).toBe('+201155890128');
    expect(normalizePhone('+20 115 589 0128')).toBe('+201155890128');
    expect(normalizePhone('00201155890128')).toBe('+201155890128');
    expect(normalizePhone('201155890128')).toBe('+201155890128');
    expect(normalizePhone('')).toBe('');
  });
});

describe('booking validation', () => {
  it('accepts a complete booking', () => expect(validateBooking(ok, today)).toEqual({}));

  it('rejects a missing or too short phone', () => {
    expect(validateBooking({ ...ok, phone: '' }, today).phone).toBe('phone');
    expect(validateBooking({ ...ok, phone: '12' }, today).phone).toBe('phone');
  });

  it('rejects past dates, dates past the window and empty dates', () => {
    expect(validateBooking({ ...ok, date: '2020-01-01' }, today).date).toBe('date');
    expect(validateBooking({ ...ok, date: '' }, today).date).toBe('date');
    expect(validateBooking({ ...ok, date: maxIso(today) }, today).date).toBeUndefined();
    expect(validateBooking({ ...ok, date: '2099-01-01' }, today).date).toBe('date');
  });

  it('accepts today but rejects a malformed or out-of-hours time', () => {
    expect(validateBooking({ ...ok, date: todayIso(today) }, today).date).toBeUndefined();
    expect(validateBooking({ ...ok, time: '' }, today).time).toBe('time');
    expect(validateBooking({ ...ok, time: '25:00' }, today).time).toBe('time');
    expect(validateBooking({ ...ok, time: '03:00' }, today).time).toBe('time');
    expect(validateBooking({ ...ok, time: '21:30' }, today).time).toBeUndefined();
  });

  it('reports every broken field at once', () => {
    const e = validateBooking({ phone: '12', date: '2020-01-01', time: '' }, today);
    expect(Object.keys(e).sort()).toEqual(['date', 'phone', 'time']);
  });
});
