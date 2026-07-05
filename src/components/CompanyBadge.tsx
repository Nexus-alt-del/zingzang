import { Crown, Gem, Sparkles, Flame } from 'lucide-react';
import { Badge } from '@/types/company';

const badgeConfig: Record<Badge, { bg: string; text: string; label: string; Icon: React.ElementType }> = {
  vip: {
    bg: 'bg-yellow-400',
    text: 'text-yellow-900',
    label: 'VIP',
    Icon: Crown,
  },
  premium: {
    bg: 'bg-blue-700',
    text: 'text-white',
    label: 'PREMIUM',
    Icon: Gem,
  },
  yeni: {
    bg: 'bg-emerald-500',
    text: 'text-white',
    label: 'YENİ',
    Icon: Sparkles,
  },
  uni: {
    bg: 'bg-pink-500',
    text: 'text-white',
    label: 'ÜNİ',
    Icon: Flame,
  },
};

export default function CompanyBadge({ badge }: { badge: Badge }) {
  const { bg, text, label, Icon } = badgeConfig[badge];
  return (
    <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest ${bg} ${text}`}>
      <Icon size={11} />
      {label}
    </div>
  );
}
