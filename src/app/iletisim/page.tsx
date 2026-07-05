import type { Metadata } from 'next';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import SidebarManager from '@/components/SidebarManager';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'İletişim',
  description:
    'Hatay Araç Eskort platformuna firma eklemek veya sorularınız için iletişime geçin.',
};

export default function IletisimPage() {
  return (
    <>
      <SidebarManager />
      <main className="bg-[#141419]">
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-3">
              Bize ulaşın
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              İletişim
            </h1>
            <p className="text-base text-[#A1A1AA] max-w-xl leading-relaxed">
              Platformumuza firma eklemek, mevcut bilgileri güncellemek veya herhangi bir sorunuz için aşağıdaki iletişim kanallarını kullanabilirsiniz.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">
              <a
                href="tel:+905000000000"
                className="flex flex-col items-start gap-4 p-6 bg-[#1A1A22] border border-white/[0.06] rounded-xl hover:border-purple-500/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                  <Phone size={20} className="text-red-400" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#71717A] mb-1">
                    Telefon
                  </p>
                  <p className="text-sm text-red-400 font-semibold">+90 500 000 00 00</p>
                </div>
              </a>

              <a
                href="mailto:info@hatayeskort.com"
                className="flex flex-col items-start gap-4 p-6 bg-[#1A1A22] border border-white/[0.06] rounded-xl hover:border-purple-500/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                  <Mail size={20} className="text-red-400" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#71717A] mb-1">
                    E-posta
                  </p>
                  <p className="text-sm text-red-400 font-semibold">info@hatayeskort.com</p>
                </div>
              </a>

              <a
                href="https://wa.me/905000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-start gap-4 p-6 bg-[#1A1A22] border border-white/[0.06] rounded-xl hover:border-purple-500/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                  <MessageCircle size={20} className="text-red-400" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#71717A] mb-1">
                    WhatsApp
                  </p>
                  <p className="text-sm text-red-400 font-semibold">+90 500 000 00 00</p>
                </div>
              </a>
            </div>

            <div className="mt-12 p-6 bg-[#1A1A22] border border-white/[0.06] rounded-xl max-w-3xl">
              <h2 className="text-xl font-semibold text-[#F5F5F7] tracking-tight mb-3">
                Firmanızı listeletmek için
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Hatay ve çevresinde araç eskort hizmeti veren firmanızı platformumuza eklemek için yukarıdaki iletişim kanallarından bize ulaşın. Firma adı, iletişim bilgileri ve sunulan hizmetler hakkında bilgi verin.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
