import { DESIGN_CONCEPTS } from "../data/siteContent.js";

export function DesignModels() {
  return (
    <section className="section" id="designs">
      <p className="label">04 / DESIGN EXPLORATIONS</p>
      <h2 className="heading">A glimpse of what’s possible.</h2>
      <p className="body">
        Illustrative sample concepts — not photographs of completed BLACK CONSTRUCTION projects.
      </p>
      <div className="concept-grid">
        {DESIGN_CONCEPTS.map((item) => (
          <article className="concept-card" key={item.code}>
            <div className="concept-image">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>
            <p className="label">{item.code}</p>
            <h3 className="card-title">{item.title}</h3>
            <p className="body">{item.category}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
