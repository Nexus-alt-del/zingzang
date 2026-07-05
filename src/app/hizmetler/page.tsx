import type { Metadata } from 'next';
import Link from 'next/link';
import { Truck, Package, Users, Shield } from 'lucide-react';
import SidebarManager from '@/components/SidebarManager';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Araç Eskort Hizmetleri',
  description:
    'Ağır tonaj, gabari dışı yük, proje kargo ve VIP araç eskort hizmetleri hakkında bilgi alın. Hatay ve çevresinde profesyonel eskort çözümleri.',
};

const services = [
  {
    icon: Truck,
    title: 'Ağır tonaj eskort',
    description:
      'Yasal sınırların üzerindeki ağırlığa sahip araçların güvenli geçişini sağlamak için pilot araç ve konvoy desteği sunulur. Karayolları mevzuatı kapsamında gerekli izinlerin alınması ve güzergah planlaması yapılır.',
    details: [
      'Pilot araç desteği ile güvenli geçiş',
      'Karayolları izin süreçleri koordinasyonu',
      '7/24 acil destek hattı',
      'Deneyimli sürücü kadrosu',
    ],
  },
  {
    icon: Package,
    title: 'Gabari dışı yük eskortu',
    description:
      'Standart araç boyutlarını aşan yüklerin taşınmasında özel mevzuat gereklilikleri bulunmaktadır. Güzergah etüdü, resmi izin süreçleri ve özel donanımlı eskort araçlarını kapsar.',
    details: [
      'Güzergah etüdü ve köprü analizi',
      'Özel donanımlı eskort araçları',
      'Trafik koordinasyonu',
      'Gece taşımaları için aydınlatma desteği',
    ],
  },
  {
    icon: Users,
    title: 'Proje kargo konvoyu',
    description:
      'Enerji santralleri, inşaat projeleri ve endüstriyel tesisler için büyük ekipman taşımalarında konvoy eskort hizmeti verilir.',
    details: [
      'Enerji ve inşaat sektörü deneyimi',
      'Çoklu araç konvoy yönetimi',
      'Uluslararası taşıma desteği',
      'Sigorta koordinasyonu',
    ],
  },
  {
    icon: Shield,
    title: 'VIP araç eskort',
    description:
      'İş insanları, diplomatlar ve özel müşteriler için diskresyon ve güvenlik odaklı araç eskort hizmeti sunulur.',
    details: [
      'Diskret ve profesyonel hizmet',
      'Deneyimli koruma sürücüleri',
      'Havalimanı transferleri',
      'Özel güzergah planlaması',
    ],
  },
];

export default function HizmetlerPage() {
  return (
    <>
      <SidebarManager />
      <main className="bg-[#141419]">
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-3">
              Hizmet türleri
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              Araç eskort hizmetleri
            </h1>
            <p className="text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
              Hatay araç eskort platformunda listelenen firmalar, farklı sektörlere yönelik profesyonel eskort çözümleri sunmaktadır.
            </p>
          </div>
        </section>

        <section className="py-8 pb-20">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="space-y-16">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                      <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center mb-4">
                        <Icon size={22} className="text-purple-400" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-semibold text-purple-400 tracking-tight mb-4">
                        {service.title}
                      </h2>
                      <p className="text-base text-[#A1A1AA] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className={`bg-[#1A1A22] border border-white/[0.06] rounded-xl p-6 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                      <h3 className="text-xs uppercase tracking-widest text-pink-400 font-semibold mb-4">
                        Kapsam
                      </h3>
                      <ul className="space-y-3">
                        {service.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                            <span className="text-sm text-[#A1A1AA]">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 bg-purple-500/10 border-t border-purple-500/20">
          <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              Uygun firmaya yönlendirelim
            </h2>
            <p className="text-[#A1A1AA] mb-8">
              İhtiyacınıza uygun araç eskort firmasını bulmak için tüm listeye göz atın.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-purple-500 hover:bg-pink-500 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Tüm firmaları gör
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
