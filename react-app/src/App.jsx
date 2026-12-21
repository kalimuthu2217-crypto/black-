import { About } from "./components/About.jsx";
import { Contact } from "./components/Contact.jsx";
import { DesignModels } from "./components/DesignModels.jsx";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp.jsx";
import { Footer } from "./components/Footer.jsx";
import { Hero } from "./components/Hero.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { Process } from "./components/Process.jsx";
import { ProjectApproach } from "./components/ProjectApproach.jsx";
import { Services } from "./components/Services.jsx";
import { WhyChooseUs } from "./components/WhyChooseUs.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <ProjectApproach />
        <DesignModels />
        <Process />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
