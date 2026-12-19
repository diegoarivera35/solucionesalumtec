import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp a ${COMPANY_INFO.phoneMobileDisplay}`}
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] pl-4 pr-5 py-3 text-sm font-semibold text-[#062411] shadow-[0_12px_32px_rgba(37,211,102,0.4)] hover:bg-[#1EBE5B] hover:-translate-y-0.5 transition-[background-color,transform] duration-150"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
