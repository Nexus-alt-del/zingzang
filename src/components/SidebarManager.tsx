'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from './Header';
import Sidebar from './Sidebar';
import { District } from '@/types/company';

export default function SidebarManager() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const handleFilterChange = (d: District | null) => {
    if (d) {
      router.push(`/?district=${d}`);
    } else {
      router.push('/');
    }
    setSidebarOpen(false);
  };

  return (
    <>
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeDistrict={null}
        onFilterChange={handleFilterChange}
      />
    </>
  );
}
