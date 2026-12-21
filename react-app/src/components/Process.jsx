import { PROCESS_STEPS } from "../data/siteContent.js";

export function Process() {
  return (
    <section className="section" id="process">
      <p className="label">05 / HOW WE WORK</p>
      <h2 className="heading">Clarity at every step.</h2>
      <div className="process-grid">
        {PROCESS_STEPS.map((step) => (
          <div className="process-step" key={step.number}>
            <h2 className="heading step-num">{step.number}</h2>
            <h3 className="card-title">{step.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
