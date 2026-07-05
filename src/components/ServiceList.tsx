import { CheckCircle } from 'lucide-react';

interface ServiceListProps {
  services: string[];
}

export default function ServiceList({ services }: ServiceListProps) {
  return (
    <ul className="space-y-3">
      {services.map(service => (
        <li key={service} className="flex items-center gap-3">
          <CheckCircle size={16} className="text-purple-400 flex-shrink-0" />
          <span className="text-sm text-[#A1A1AA]">{service}</span>
        </li>
      ))}
    </ul>
  );
}
