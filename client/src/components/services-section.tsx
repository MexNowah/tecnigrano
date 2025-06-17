import { Filter, Sparkles, Warehouse, Globe, Zap, Droplets, Package, Ship } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const services = [
  {
    icon: Filter,
    title: "Criba de Granos",
    description: "Clasificación y separación precisa de granos usando tecnología avanzada para garantizar la máxima calidad y pureza.",
    bgColor: "bg-tecnigrano-blue",
    iconColor: "text-white"
  },
  {
    icon: Sparkles,
    title: "Limpieza",
    description: "Procesos especializados de limpieza que eliminan impurezas y materiales extraños, asegurando granos de primera calidad.",
    bgColor: "bg-tecnigrano-red",
    iconColor: "text-white"
  },
  {
    icon: Warehouse,
    title: "Almacenaje",
    description: "Instalaciones modernas con control de temperatura y humedad para preservar las propiedades de los granos.",
    bgColor: "bg-tecnigrano-yellow",
    iconColor: "text-white"
  },
  {
    icon: Globe,
    title: "Exportación",
    description: "Comercialización internacional con experiencia en más de 14 países, cumpliendo estándares internacionales.",
    bgColor: "bg-tecnigrano-blue",
    iconColor: "text-white"
  }
];

const grainTypes = [
  {
    name: "Garbanzo",
    image: "/images/products/garbanzo.jpg",
    alt: "Garbanzo"
  },
  {
    name: "Frijol Higuera",
    image: "/images/products/frijol_higera.jpg",
    alt: "Frijol Higuera"
  },
  {
    name: "Frijol Reyna",
    image: "/images/products/frijo_reyna.jpg",
    alt: "Frijol Reyna"
  },
  {
    name: "Frijol Pinto",
    image: "/images/products/frijol_pinto.jpg",
    alt: "Frijol Pinto"
  }
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-20">
      <div className="container mx-auto px-4">
        <ScrollAnimation animationType="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ofrecemos soluciones integrales para el manejo, procesamiento y comercialización de granos con los más altos estándares de calidad.
            </p>
            <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto mt-6"></div>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ScrollAnimation key={index} animationType="scale" delay={index * 100}>
              <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
                <div className={`${service.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <service.icon className={`${service.iconColor}`} size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Grain Types Section */}
        <ScrollAnimation animationType="fade-up" delay={400}>
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center text-gray-800 mb-8">Tipos de Granos que Manejamos</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {grainTypes.map((grain, index) => (
                <ScrollAnimation key={index} animationType="fade-up" delay={index * 150}>
                  <div className="text-center">
                    <img 
                      src={grain.image} 
                      alt={grain.alt} 
                      className="rounded-lg mb-3 w-full h-32 object-cover" 
                    />
                    <h4 className="font-semibold text-tecnigrano-blue">{grain.name}</h4>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
