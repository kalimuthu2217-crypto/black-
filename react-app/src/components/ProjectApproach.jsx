import { WHATSAPP_URL } from "../data/siteContent.js";
import { GoldAction } from "./GoldAction.jsx";

export function ProjectApproach() {
  return (
    <section className="section" id="projects">
      <p className="label">03 / SPACES WITH PURPOSE</p>
      <h2 className="heading">Your vision. Our next project.</h2>
      <p className="body max-760">
        Every site begins with a conversation. Explore the illustrative concepts below to discover
        what your future home could become. Actual project photographs will be added as work is
        documented.
      </p>
      <GoldAction label="Discuss a Project" href={WHATSAPP_URL} external />
    </section>
  );
}
