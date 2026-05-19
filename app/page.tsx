import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Vision from "./components/Vision";
import FictoSection from "./components/FictoSection";
import Objectifs from "./components/Objectifs";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <ScrollReveal><Hero /></ScrollReveal>
      <ScrollReveal><Ticker /></ScrollReveal>
      <ScrollReveal><Vision /></ScrollReveal>
      <ScrollReveal><FictoSection /></ScrollReveal>
      <ScrollReveal><Objectifs /></ScrollReveal>
      <ScrollReveal><ServicesSection /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
    </>
  );
}
