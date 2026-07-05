import Link from 'next/link';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import { Company } from '@/types/company';
import CompanyBadge from './CompanyBadge';

const tintBackgrounds = {
  purple: 'bg-[#1F1A2E]',
  pink: 'bg-[#241A26]',
  red: 'bg-[#26191C]',
};

const tintBorders = {
  purple: 'border-purple-500/20 hover:border-purple-400/50',
  pink: 'border-pink-500/20 hover:border-pink-400/50',
  red: 'border-red-500/20 hover:border-red-400/50',
};

export default function CompanyCard({ company }: { company: Company }) {
  return (
    <Link href={`/sirketler/${company.slug}`} className="block group">
      <div
        className={`relative ${tintBackgrounds[company.tint]} border ${tintBorders[company.tint]} rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40`}
      >
        {company.badge && (
          <div className="absolute top-3 right-3 z-10">
            <CompanyBadge badge={company.badge} />
          </div>
        )}
        <div className="relative aspect-[16/10] bg-[#0F0F14] overflow-hidden">
          <Image
            src={company.image}
            alt={company.name}
            fill
            className="object-cover opacity-90 group-hover:opacity-100 transition"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-[#F5F5F7] mb-2 tracking-tight">
            {company.name}
          </h3>
          <p className="text-sm text-[#A1A1AA] line-clamp-2 mb-4 leading-relaxed">
            {company.tagline}
          </p>
          <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
            <div className="flex items-center gap-1.5 text-sm text-red-400 font-medium">
              <Phone size={13} />
              <span>{company.phone}</span>
            </div>
            <span className="text-xs text-pink-400 font-semibold uppercase tracking-wider">
              Detaylar →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
