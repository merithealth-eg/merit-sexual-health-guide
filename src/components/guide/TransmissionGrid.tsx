import { ArrowLeftRight, CheckCircle2, Minus } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

interface TransmissionGridProps {
  transmitYes: string[];
  transmitNo: string[];
  accentColor: string;
}

export function TransmissionGrid({
  transmitYes,
  transmitNo,
  accentColor,
}: TransmissionGridProps) {
  const { t } = useI18n();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-w-[70ch]">
      <div
        className="rounded-2xl bg-band border-s-4 p-4 sm:p-5 text-[14px] leading-relaxed"
        style={{ borderInlineStartColor: accentColor }}
      >
        <strong className="flex items-center gap-2 font-bold text-text mb-2.5">
          <ArrowLeftRight
            className="w-4 h-4 shrink-0"
            style={{ color: accentColor }}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{t('transmit.yes', 'طرق الانتقال المعروفة')}</span>
        </strong>
        <ul className="space-y-2 m-0 p-0 list-none">
          {transmitYes.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-1"
                style={{ color: accentColor }}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-safe-soft border-s-4 border-s-safe-border text-safe-text p-4 sm:p-5 text-[14px] leading-relaxed">
        <strong className="flex items-center gap-2 font-bold mb-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{t('transmit.no', 'لا ينتقل عبر')}</span>
        </strong>
        <ul className="space-y-2 m-0 p-0 list-none">
          {transmitNo.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Minus className="w-4 h-4 shrink-0 mt-1" strokeWidth={2.2} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
