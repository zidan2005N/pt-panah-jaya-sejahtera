import { MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/siteContent';

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    'Halo Tim Sales PT. Panah Jaya Sejahtera, saya ingin konsultasi terkait Pipeline Repair Clamp / Chemical Injection Pump.'
  );
  const url = `https://wa.me/${companyInfo.whatsappNumber}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-fab"
      aria-label="Chat with PT. Panah Jaya Sejahtera on WhatsApp"
    >
      <MessageCircle size={20} />
      <span>24/7 Support</span>
    </a>
  );
}
