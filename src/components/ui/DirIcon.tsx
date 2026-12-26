import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

/**
 * Directional icons follow the page direction, not the design's original one:
 * forward means "the way the reader reads", so it points left in Arabic and
 * Urdu and right in the Latin languages. Back is the opposite.
 */
interface DirIconProps {
  className?: string;
  strokeWidth?: number;
}

export function ForwardArrow({ className, strokeWidth }: DirIconProps) {
  const { dir } = useI18n();
  const Icon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function BackArrow({ className, strokeWidth }: DirIconProps) {
  const { dir } = useI18n();
  const Icon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function ForwardChevron({ className, strokeWidth }: DirIconProps) {
  const { dir } = useI18n();
  const Icon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function BackChevron({ className, strokeWidth }: DirIconProps) {
  const { dir } = useI18n();
  const Icon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
