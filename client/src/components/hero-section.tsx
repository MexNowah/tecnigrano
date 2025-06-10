import { Calculator, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(3, 78, 162, 0.7), rgba(3, 78, 162, 0.7)), url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Especialistas en <span className="text-tecnigrano-yellow">Granos</span> con +20 Años de Experiencia
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Limpieza, criba, almacenaje y exportación de maíz, sorgo, garbanzo y trigo desde Sinaloa hacia más de 14 países del mundo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={scrollToContact}
              className="bg-tecnigrano-red hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold shadow-lg h-auto"
            >
              <Calculator className="mr-2" size={20} />
              Solicitar Cotización
            </Button>
            <Button 
              onClick={scrollToContact}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-tecnigrano-blue px-8 py-4 text-lg font-semibold h-auto"
            >
              <Phone className="mr-2" size={20} />
              Contactar Ahora
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
