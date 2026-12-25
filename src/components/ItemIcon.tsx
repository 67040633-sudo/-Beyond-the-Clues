import {
  Cog,
  Compass,
  Gem,
  KeyRound,
  Search,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';
import type { InventoryItem } from '../types/escape';

interface ItemIconProps {
  icon: InventoryItem['icon'];
  className?: string;
}

export function ItemIcon({ icon, className = 'w-5 h-5' }: ItemIconProps) {
  switch (icon) {
    case 'key':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={className} aria-hidden="true" />;
    case 'cog':
      return <Cog className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
  }
}
