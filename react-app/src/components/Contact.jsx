import { useState } from "react";
import { CONTACT, FORM_ENDPOINT, SERVICE_OPTIONS, WHATSAPP_URL } from "../data/siteContent.js";
import { GoldAction } from "./GoldAction.jsx";

const SUBMIT_LABELS = {
  idle: "Send Project Inquiry",
  sending: "Sending…",
  success: "Thank you. We’ll be in touch.",
  error: "Unable to send. Please retry.",
  incomplete: "Please complete required fields.",
};

const INITIAL_FORM = {
  customerName: "",
  mobileNumber: "",
  emailAddress: "",
  projectLocation: "",
  serviceRequired: SERVICE_OPTIONS[0],
  projectDetails: "",
};

export function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [note, setNote] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "incomplete" || status === "error") {
      setStatus("idle");
      setNote("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { customerName, mobileNumber, projectLocation, serviceRequired } = formData;
    if (
      !customerName.trim() ||
      !mobileNumber.trim() ||
      !projectLocation.trim() ||
      !serviceRequired.trim()
    ) {
      setStatus("incomplete");
      setNote("Please fill in Customer Name, Mobile Number, Project Location, and Service Required.");
      return;
    }

    setStatus("sending");
    setNote("");

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus("success");
        setNote("Your inquiry has been submitted.");
      } else {
        // Local preview mode: configure FORM_ENDPOINT in src/data/siteContent.js for live email delivery.
        await new Promise((resolve) => setTimeout(resolve, 600));
        setStatus("success");
        setNote(`Demo mode: set FORM_ENDPOINT in src/data/siteContent.js to deliver emails to ${CONTACT.email}.`);
      }
      setFormData(INITIAL_FORM);
    } catch (error) {
      console.error("Inquiry submission failed:", error);
      setStatus("error");
      setNote("Could not send right now. Please retry or message us directly on WhatsApp.");
    }
  };

  return (
    <section className="section" id="contact">
      <p className="label">07 / LET’S TALK</p>
      <h2 className="heading max-800">Let’s Start Building Your Dream Project</h2>
      <div className="contact-layout">
        <div className="office-details">
          <p className="body">A great space starts with a conversation.</p>
          <h3 className="card-title">
            <a href={CONTACT.phoneHref} className="contact-link">
              {CONTACT.phoneDisplay}
            </a>
          </h3>
          <p className="office-email">
            <a href={CONTACT.emailHref} className="contact-link">
              {CONTACT.email}
            </a>
          </p>
          <p className="body">{CONTACT.address}</p>
          <p className="body">{CONTACT.hours}</p>
          <GoldAction label="Chat on WhatsApp" href={WHATSAPP_URL} external />
          <div className="map-embed">
            <iframe
              title="BLACK CONSTRUCTION office in Virudhunagar"
              src={CONTACT.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>

        <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="customer-name">Customer Name</label>
            <input
              id="customer-name"
              name="customerName"
              type="text"
              placeholder="Customer Name"
              value={formData.customerName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="mobile-number">Mobile Number</label>
            <input
              id="mobile-number"
              name="mobileNumber"
              type="tel"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="email-address">Email Address</label>
            <input
              id="email-address"
              name="emailAddress"
              type="email"
              placeholder="Email Address"
              value={formData.emailAddress}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="project-location">Project Location</label>
            <input
              id="project-location"
              name="projectLocation"
              type="text"
              placeholder="Project Location"
              value={formData.projectLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="service-required">Service Required</label>
            <select
              id="service-required"
              name="serviceRequired"
              value={formData.serviceRequired}
              onChange={handleChange}
              required
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="project-details">Project Details</label>
            <textarea
              id="project-details"
              name="projectDetails"
              placeholder="Tell us about your vision…"
              rows="4"
              value={formData.projectDetails}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="inquiry-submit" disabled={status === "sending"}>
            {SUBMIT_LABELS[status]}
          </button>
          <p className="form-note" role="status" aria-live="polite">
            {note}
          </p>
        </form>
      </div>
    </section>
  );
}
