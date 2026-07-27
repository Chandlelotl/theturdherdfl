import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import LocalBusinessJsonLd from "@/components/LocalBusinessJsonLd";
import Pricing from "@/components/Pricing";
import ServiceAreas from "@/components/ServiceAreas";
import StickyCta from "@/components/StickyCta";
import TrustStrip from "@/components/TrustStrip";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <LocalBusinessJsonLd />
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <WhyUs />
        <Pricing />
        <ServiceAreas />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
