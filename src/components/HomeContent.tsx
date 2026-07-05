'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import CompanyGrid from '@/components/CompanyGrid';
import Footer from '@/components/Footer';
import { companies } from '@/data/companies';
import { District } from '@/types/company';

const districtLabels: Record<District, string> = {
  antakya: 'Antakya',
  arsuz: 'Arsuz',
  iskenderun: 'İskenderun',
  dortyol: 'Dörtyol',
};

const validDistricts: District[] = ['antakya', 'arsuz', 'iskenderun', 'dortyol'];

export default function HomeContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState<District | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const d = searchParams.get('district') as District | null;
    if (d && validDistricts.includes(d)) {
      setActiveDistrict(d);
    } else {
      setActiveDistrict(null);
    }
  }, [searchParams]);

  const filteredCompanies = useMemo(() => {
    if (!activeDistrict) return companies;
    return companies.filter(c => c.district === activeDistrict);
  }, [activeDistrict]);

  const handleFilterChange = (d: District | null) => {
    setActiveDistrict(d);
    if (d) {
      router.replace(`/?district=${d}`, { scroll: false });
    } else {
      router.replace('/', { scroll: false });
    }
  };

  return (
    <>
      <Header onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeDistrict={activeDistrict}
        onFilterChange={handleFilterChange}
      />
      <main className="min-h-screen bg-[#141419]">
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-24">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-3">
              {activeDistrict ? districtLabels[activeDistrict] : 'Hatay ve çevre iller'}
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold text-[#F5F5F7] tracking-tight">
              Eskort Hizmetleri
              {activeDistrict && (
                <span className="text-purple-400"> — {districtLabels[activeDistrict]}</span>
              )}
            </h1>
            <p className="text-sm text-[#A1A1AA] mt-3">
              {filteredCompanies.length} Çevrimiçi Eskort Görüntüleniyor
            </p>
          </div>
          <CompanyGrid companies={filteredCompanies} />
        </section>
      </main>
      <Footer />
    </>
  );
}
