import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Vision from "./components/Vision";
import FictoSection from "./components/FictoSection";
import Objectifs from "./components/Objectifs";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Vision />
      <FictoSection />
      <Objectifs />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
