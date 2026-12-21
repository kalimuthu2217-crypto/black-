// Optional: Configure a real form endpoint (e.g. Formspree, Web3Forms, or your own backend API)
// Example: const FORM_ENDPOINT = "https://formspree.io/f/your-form-id";
const FORM_ENDPOINT = "";

const header = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const navPanel = document.getElementById("nav-panel");

if (header && menuToggle && navPanel) {
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when clicking a navigation link
  navPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project inquiry form matching Framer's Inquiry Submit component states:
// "Send Project Inquiry" | "Sending…" | "Thank you. We’ll be in touch." |
// "Unable to send. Please retry." | "Please complete required fields."
const form = document.getElementById("inquiry-form");
const submitBtn = document.getElementById("inquiry-submit");
const formNote = document.getElementById("form-note");

function setSubmitState(label, disabled, note = "") {
  if (!submitBtn) return;
  submitBtn.textContent = label;
  submitBtn.disabled = disabled;
  if (formNote) formNote.textContent = note;
}

if (form && submitBtn) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const customerName = form.elements["Customer Name"].value.trim();
    const mobileNumber = form.elements["Mobile Number"].value.trim();
    const emailAddress = form.elements["Email Address"].value.trim();
    const projectLocation = form.elements["Project Location"].value.trim();
    const serviceRequired = form.elements["Service Required"].value.trim();
    const projectDetails = form.elements["Project Details"].value.trim();

    if (!customerName || !mobileNumber || !projectLocation || !serviceRequired) {
      setSubmitState(
        "Please complete required fields.",
        false,
        "Please fill in Customer Name, Mobile Number, Project Location, and Service Required."
      );
      return;
    }

    setSubmitState("Sending…", true, "");

    const payload = {
      customerName,
      mobileNumber,
      emailAddress,
      projectLocation,
      serviceRequired,
      projectDetails,
    };

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSubmitState(
          "Thank you. We’ll be in touch.",
          false,
          "Your inquiry has been submitted."
        );
      } else {
        // Local preview mode: no backend configured yet.
        await new Promise((resolve) => setTimeout(resolve, 600));
        setSubmitState(
          "Thank you. We’ll be in touch.",
          false,
          "Demo mode: set FORM_ENDPOINT in script.js to deliver emails to blackconstructionanddesignstud@gmail.com."
        );
      }
      form.reset();
    } catch (error) {
      console.error("Inquiry submission failed:", error);
      setSubmitState(
        "Unable to send. Please retry.",
        false,
        "Could not send right now. Please retry or message us directly on WhatsApp."
      );
    }
  });
}
