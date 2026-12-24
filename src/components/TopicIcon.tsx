import {
  AlertTriangle,
  BookOpenCheck,
  ClipboardCheck,
  Landmark,
  MapPin,
  Scale,
} from 'lucide-react';
import type { TopicId } from '../types';

interface TopicIconProps {
  id: TopicId;
  className?: string;
}

export function TopicIcon({ id, className = 'w-5 h-5' }: TopicIconProps) {
  switch (id) {
    case 'passport':
      return <BookOpenCheck className={className} strokeWidth={1.9} />;
    case 'visa':
      return <ClipboardCheck className={className} strokeWidth={1.9} />;
    case 'multa':
      return <AlertTriangle className={className} strokeWidth={1.9} />;
    case 'pr':
      return <Landmark className={className} strokeWidth={1.9} />;
    case 'offices':
      return <MapPin className={className} strokeWidth={1.9} />;
    case 'laws':
      return <Scale className={className} strokeWidth={1.9} />;
  }
}
