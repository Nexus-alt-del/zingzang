'use client';

import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  whatsapp: string;
  companyName: string;
}

export default function WhatsAppButton({ whatsapp, companyName }: WhatsAppButtonProps) {
  const message = encodeURIComponent(`Merhaba, ${companyName} hakkında bilgi almak istiyorum.`);
  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
      aria-label={`${companyName} WhatsApp`}
    >
      <MessageCircle size={24} />
    </a>
  );
}
