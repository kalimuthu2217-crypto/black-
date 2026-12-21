import { IMAGES } from "../data/siteContent.js";

export function About() {
  return (
    <section className="section" id="about">
      <p className="label">01 / THE STUDIO</p>
      <div className="studio-grid">
        <div className="studio-media">
          <img src={IMAGES.facadeStudy} alt="Architectural facade study" loading="lazy" />
        </div>
        <div className="studio-story">
          <h2 className="heading">Building Dreams with Precision &amp; Passion</h2>
          <p className="body">
            BLACK CONSTRUCTION is a construction and architectural design service provider based
            in Virudhunagar, Tamil Nadu. We offer creative and practical solutions in 2D planning,
            3D elevation, structural planning, architectural design and interior design. Our goal
            is to transform every client’s vision into a functional, beautiful and well-planned
            space.
          </p>
          <p className="label label-tight">THOUGHTFUL DESIGN. SOLID FOUNDATIONS.</p>
        </div>
      </div>
    </section>
  );
}
