import { Company } from '@/types/company';
import CompanyCard from './CompanyCard';

export default function CompanyGrid({ companies }: { companies: Company[] }) {
  if (companies.length === 0) {
    return (
      <div className="text-center py-16 text-[#A1A1AA]">
        <p>Bu bölgede henüz firma bulunmamaktadır.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {companies.map(company => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  );
}
