import { WHATSAPP_URL } from "../data/siteContent.js";
import { WhatsappIcon } from "./Icons.jsx";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      className="floating-whatsapp"
      aria-label="Contact BLACK CONSTRUCTION on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsappIcon size={24} />
    </a>
  );
}
