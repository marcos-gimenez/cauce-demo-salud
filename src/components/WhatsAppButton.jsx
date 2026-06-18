import { contact } from '../data/siteData.js';
import WhatsAppLogo from './WhatsAppLogo.jsx';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-button"
      href={contact.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar a Cauce Digital por WhatsApp"
    >
      <WhatsAppLogo />
    </a>
  );
}
