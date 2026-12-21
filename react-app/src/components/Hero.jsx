import { CONTACT, IMAGES, WHATSAPP_URL } from "../data/siteContent.js";
import { GoldAction } from "./GoldAction.jsx";
import { WhatsappIcon } from "./Icons.jsx";

export function Hero() {
  return (
    <section className="intro-section" id="home">
      <div className="cover-composition">
        <div className="hero-stage">
          <img
            className="hero-bg"
            src={IMAGES.heroVilla}
            alt="Modern illuminated villa at dusk"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-copy">
            <p className="label">ARCHITECTURE / ENGINEERING / CONSTRUCTION</p>
            <h1 className="display">WE DESIGN. WE BUILD. WE DELIVER EXCELLENCE.</h1>
            <p className="body body-white hero-lead">
              Transforming your ideas into exceptional spaces through innovative architecture,
              intelligent planning and quality construction.
            </p>
            <div className="hero-actions">
              <GoldAction label="Explore Our Designs" href="#designs" />
              <a
                href={WHATSAPP_URL}
                className="whatsapp-inline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappIcon size={20} />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="brand-promise-strip">
          <p className="brand-promise-left">{CONTACT.tagline}</p>
          <p className="label">VIRUDHUNAGAR, TAMIL NADU</p>
        </div>
      </div>
    </section>
  );
}
