import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Calendar, ArrowLeft, MessageCircle } from 'lucide-react';
import { companies, getCompanyBySlug } from '@/data/companies';
import { generateCompanyJsonLd } from '@/lib/seo';
import SidebarManager from '@/components/SidebarManager';
import GalleryLightbox from '@/components/GalleryLightbox';
import Footer from '@/components/Footer';
import ServiceList from '@/components/ServiceList';
import WhatsAppButton from '@/components/WhatsAppButton';
import CompanyCard from '@/components/CompanyCard';
import CompanyBadge from '@/components/CompanyBadge';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return companies.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return {};
  return {
    title: `${company.name} — Hatay Araç Eskort Hizmeti`,
    description: company.tagline,
  };
}

export default async function CompanyPage({ params }: Props) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);

  if (!company) notFound();

  const jsonLd = generateCompanyJsonLd(company);
  const otherCompanies = companies.filter(c => c.slug !== slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {company.whatsapp && (
        <WhatsAppButton whatsapp={company.whatsapp} companyName={company.name} />
      )}
      <SidebarManager />
      <main className="bg-[#141419]">
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-purple-400 mb-8 transition-colors"
            >
              <ArrowLeft size={14} />
              Tüm Eskortlar
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              <div className="aspect-[16/10] relative rounded-xl overflow-hidden">
                <Image
                  src={company.image}
                  alt={`${company.name} araç eskort hizmeti`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <p className="text-xs uppercase tracking-widest text-red-400 font-semibold">
                    VİP Eskort
                  </p>
                  {company.badge && <CompanyBadge badge={company.badge} />}
                </div>
                <h1 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-3">
                  {company.name}
                </h1>
                <p className="text-lg text-[#A1A1AA] leading-relaxed mb-6">
                  {company.tagline}
                </p>

                <div className="space-y-3 mb-6">
                  <a
                    href={`https://wa.me/${company.whatsapp ?? company.phone.replace(/[\s+]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                  >
                    <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                      <MessageCircle size={16} className="text-emerald-400" />
                    </div>
                    <span className="text-2xl font-semibold text-emerald-400">{company.phone}</span>
                  </a>
                  {company.address && (
                    <div className="flex items-center gap-3 text-[#A1A1AA]">
                      <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                        <MapPin size={16} className="text-[#A1A1AA]" />
                      </div>
                      <span className="text-sm">{company.address}</span>
                    </div>
                  )}
                  {company.email && (
                    <a
                      href={`mailto:${company.email}`}
                      className="flex items-center gap-3 text-[#A1A1AA] hover:text-purple-400 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                        <Mail size={16} className="text-[#A1A1AA]" />
                      </div>
                      <span className="text-sm">{company.email}</span>
                    </a>
                  )}
                  {company.established && (
                    <div className="flex items-center gap-3 text-[#A1A1AA]">
                      <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                        <Calendar size={16} className="text-[#A1A1AA]" />
                      </div>
                      <span className="text-sm">{company.established} yılından beri hizmet vermektedir</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${company.phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-500 text-white text-sm font-medium rounded-lg hover:bg-purple-600 transition-colors"
                  >
                    <Phone size={16} />
                    Hemen Ara
                  </a>
                  {company.whatsapp && (
                    <a
                      href={`https://wa.me/${company.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors"
                    >
                      WhatsApp ile Yaz
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {company.gallery && company.gallery.length > 0 && (
          <section className="pb-8 border-t border-white/[0.06]">
            <div className="max-w-6xl mx-auto px-4 md:px-6 pt-10">
              <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-4">
                Galeri
              </p>
              <GalleryLightbox images={company.gallery} companyName={company.name} />
            </div>
          </section>
        )}

        <section className="py-12 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-3">
                  Hakkında
                </p>
                <h2 className="text-2xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
                  Detaylar
                </h2>
                <p className="text-base text-[#A1A1AA] leading-relaxed">
                  {company.description}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-3">
                  Hizmetler
                </p>
                <h2 className="text-2xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
                  Sunulan hizmetler
                </h2>
                <ServiceList services={company.services} />
              </div>
            </div>
          </div>
        </section>

        {otherCompanies.length > 0 && (
          <section className="py-12 border-t border-white/[0.06]">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-3">
                Diğer Eskortlar
              </p>
              <h2 className="text-2xl font-semibold text-purple-400 tracking-tight mb-8">
                Diğer VİP Eskortlar
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherCompanies.map(c => (
                  <CompanyCard key={c.id} company={c} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
