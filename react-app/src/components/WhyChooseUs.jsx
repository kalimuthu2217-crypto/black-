import { COMMITMENTS } from "../data/siteContent.js";
import { ArrowUpRightIcon } from "./Icons.jsx";

export function WhyChooseUs() {
  return (
    <section className="section" id="why">
      <p className="label">06 / THE BLACK STANDARD</p>
      <h2 className="heading">Considered design. Committed delivery.</h2>
      <div className="commitments-grid">
        {COMMITMENTS.map((text) => (
          <div className="commitment-item" key={text}>
            <ArrowUpRightIcon size={18} strokeWidth={18} />
            <p className="body body-white">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
