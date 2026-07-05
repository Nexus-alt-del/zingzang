'use client';

import { X, Home, MapPin } from 'lucide-react';
import { District } from '@/types/company';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeDistrict: District | null;
  onFilterChange: (district: District | null) => void;
}

const districts: { key: District; label: string }[] = [
  { key: 'antakya', label: 'Antakya' },
  { key: 'arsuz', label: 'Arsuz' },
  { key: 'iskenderun', label: 'İskenderun' },
  { key: 'dortyol', label: 'Dörtyol' },
];

export default function Sidebar({ isOpen, onClose, activeDistrict, onFilterChange }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-[#0F0F14] border-r border-white/10 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <span className="text-xs font-semibold tracking-widest text-purple-400 uppercase">
            Menü
          </span>
          <button
            onClick={onClose}
            className="text-[#A1A1AA] hover:text-white transition"
            aria-label="Menüyü kapat"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="p-4 flex flex-col gap-1">
          <button
            onClick={() => {
              onFilterChange(null);
              onClose();
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
              activeDistrict === null
                ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                : 'text-[#F5F5F7] hover:bg-white/5'
            }`}
          >
            <Home size={16} />
            <span className="text-sm font-medium">Ana Sayfa</span>
          </button>
          <div className="my-3 px-4 text-[10px] font-semibold tracking-widest text-[#71717A] uppercase">
            Bölgeler
          </div>
          {districts.map(d => (
            <button
              key={d.key}
              onClick={() => {
                onFilterChange(d.key);
                onClose();
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
                activeDistrict === d.key
                  ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30'
                  : 'text-[#F5F5F7] hover:bg-white/5'
              }`}
            >
              <MapPin size={16} />
              <span className="text-sm font-medium">{d.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
