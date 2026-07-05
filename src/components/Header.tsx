'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#141419]/80 backdrop-blur-lg border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="text-[#F5F5F7] hover:text-purple-400 transition"
            aria-label="Menüyü aç"
          >
            <Menu size={22} />
          </button>
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
              H
            </div>
            <span className="text-sm font-semibold tracking-wider text-[#F5F5F7]">
              HATAY ESKORT
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
