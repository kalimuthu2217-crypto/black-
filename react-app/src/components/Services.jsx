import { SERVICES, WHATSAPP_URL } from "../data/siteContent.js";
import { ArrowUpRightIcon, ServiceIcon } from "./Icons.jsx";

export function Services() {
  return (
    <section className="section-full" id="services">
      <div className="section-inner">
        <p className="label">02 / OUR EXPERTISE</p>
        <h2 className="heading max-760">From the first line to the final finish.</h2>
        <div className="services-grid">
          {SERVICES.map((service) => (
            <article className="service-card" key={service.id}>
              <ServiceIcon name={service.icon} size={32} />
              <h3 className="card-title">{service.title}</h3>
              <p className="body">{service.description}</p>
              <a
                href={WHATSAPP_URL}
                className="service-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Discuss your project</span>
                <ArrowUpRightIcon size={16} strokeWidth={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
