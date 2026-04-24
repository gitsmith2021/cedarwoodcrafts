import Navbar from "@/components/Navbar";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import CollectionSection from "@/sections/CollectionSection";
import WhyUsSection from "@/sections/WhyUsSection";
import FounderSection from "@/sections/FounderSection";
import ContactSection from "@/sections/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CollectionSection />
      <WhyUsSection />
      <FounderSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
