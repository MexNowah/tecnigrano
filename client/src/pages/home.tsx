import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import GrainsSection from "@/components/grains-section";
import ServicesSection from "@/components/services-section";
import ExportSection from "@/components/export-section";
import GallerySection from "@/components/gallery-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import CookieNotice from "@/components/cookie-notice";
import WhatsAppButton from "@/components/whatsapp-button";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <GrainsSection />
      <ServicesSection />
      <ExportSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      <CookieNotice />
      <WhatsAppButton />
    </div>
  );
}
