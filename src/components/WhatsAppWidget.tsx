import { MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/inquiry';

interface WhatsAppWidgetProps {
  message?: string;
}

export function WhatsAppWidget({ message }: WhatsAppWidgetProps) {
  const defaultMessage = `Hello ${BUSINESS.name}, I would like to discuss a construction project in Darbhanga and get a quote.`;
  const whatsappUrl = buildWhatsAppUrl(message || defaultMessage);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${BUSINESS.name}`}
        className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#16A34A] px-4 text-white shadow-lg shadow-black/40 ring-1 ring-white/15 transition-transform duration-150 hover:scale-[1.03] hover:bg-[#22C55E] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] sm:px-5"
      >
        <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
