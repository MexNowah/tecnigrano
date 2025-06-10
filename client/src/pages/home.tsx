import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ServicesSection from "@/components/services-section";
import ExportSection from "@/components/export-section";
import ClientsSection from "@/components/clients-section";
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
      <ServicesSection />
      <ExportSection />
      <ClientsSection />
      <ContactSection />
      <Footer />
      <CookieNotice />
      <WhatsAppButton />
    </div>
  );
}
