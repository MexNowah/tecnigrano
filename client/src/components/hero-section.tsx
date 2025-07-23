import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";
import { useState, useEffect } from "react";

const heroImages = [
  '/images/hero_background.png',
  '/images/trucks_1.jpg',
  '/images/trucks_2.jpg',
  '/images/products/garbanzo_background.jpg',
  '/images/products/garbanzo.jpg'
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image Slider */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${image}')`
          }}
        />
      ))}
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollAnimation animationType="fade-up">
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Especialistas en <span className="text-tecnigrano-yellow">Granos</span> con +20 Años de Experiencia
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Limpieza, criba, almacenaje y exportación de garbanzo y frijol desde Sinaloa hacia más de 14 países del mundo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact}
                className="bg-tecnigrano-red hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold shadow-lg h-auto"
              >
                <Calculator className="mr-2" size={20} />
                Solicitar Cotización
              </Button>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
