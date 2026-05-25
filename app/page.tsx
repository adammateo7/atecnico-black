import { BeforeAfter } from "@/components/BeforeAfter";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { Philosophy } from "@/components/Philosophy";
import { ServicesGrid } from "@/components/ServicesGrid";
import { StickyCTA } from "@/components/StickyCTA";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <ServicesGrid />
        <BeforeAfter />
        <Philosophy />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
      <StickyCTA />
    </>
  );
}
