import { CONTACT, NAV_LINKS, SERVICE_OPTIONS, WHATSAPP_URL } from "../data/siteContent.js";
import { FacebookIcon, InstagramIcon } from "./Icons.jsx";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="card-title">{CONTACT.fullBrand}</h3>
            <p className="body">{CONTACT.tagline}</p>
          </div>

          <div className="footer-col">
            <p className="label">QUICK LINKS</p>
            {NAV_LINKS.map((item) => (
              <a href={item.href} className="footer-link" key={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <p className="label">OUR SERVICES</p>
            {SERVICE_OPTIONS.map((service) => (
              <p className="body" key={service}>
                {service}
              </p>
            ))}
          </div>

          <div className="footer-col">
            <p className="label">CONNECT</p>
            <p className="body">{CONTACT.phoneDisplay}</p>
            <p className="body">{CONTACT.shortLocation}</p>
            <p className="body">
              <a
                href={WHATSAPP_URL}
                className="footer-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </p>
            <div className="social-channels">
              <span className="social-icon" aria-label="Instagram" title="Instagram">
                <InstagramIcon size={24} />
              </span>
              <span className="social-icon" aria-label="Facebook" title="Facebook">
                <FacebookIcon size={24} />
              </span>
            </div>
          </div>
        </div>

        <p className="footer-copy">{CONTACT.copyright}</p>
      </div>
    </footer>
  );
}
