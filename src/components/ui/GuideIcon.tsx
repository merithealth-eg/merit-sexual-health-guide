import {
  Activity,
  Bug,
  CircleDot,
  CircleDotDashed,
  Dna,
  FileText,
  HeartPulse,
  Info,
  Ribbon,
  Scale,
  Stethoscope,
} from 'lucide-react';
import { GuideIconName } from '../../data/types';

export function GuideIcon({
  name,
  className = 'w-6 h-6',
  strokeWidth = 2,
}: {
  name: GuideIconName;
  className?: string;
  strokeWidth?: number;
}) {
  const props = { className, strokeWidth, 'aria-hidden': true as const };
  switch (name) {
    case 'file-text':
      return <FileText {...props} />;
    case 'heart-pulse':
      return <HeartPulse {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'ribbon':
      return <Ribbon {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'circle-dot-dashed':
      return <CircleDotDashed {...props} />;
    case 'dna':
      return <Dna {...props} />;
    case 'circle-dot':
      return <CircleDot {...props} />;
    case 'bug':
      return <Bug {...props} />;
    case 'stethoscope':
      return <Stethoscope {...props} />;
    case 'info':
    default:
      return <Info {...props} />;
  }
}
