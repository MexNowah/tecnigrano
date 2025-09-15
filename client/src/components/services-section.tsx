import { Filter, Sparkles, Warehouse, Globe, Zap, Droplets, Package, Ship } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const services = [
  {
    icon: Package,
    title: "Compra de Granos",
    description: "Adquisición directa de granos de productores locales con los mejores precios y calidad garantizada.",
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
    title: "Almacenaje y Conservación",
    description: "Instalaciones modernas con control de temperatura, humedad y técnicas avanzadas para preservar la calidad de los granos.",
    bgColor: "bg-tecnigrano-yellow",
    iconColor: "text-white"
  },
  {
    icon: Zap,
    title: "Logística",
    description: "Manejo eficiente y transporte especializado de granos con equipos modernos y rutas optimizadas.",
    bgColor: "bg-tecnigrano-blue",
    iconColor: "text-white"
  },
  {
    icon: Ship,
    title: "Comercialización",
    description: "Distribución nacional e internacional con experiencia en más de 14 países, cumpliendo estándares internacionales.",
    bgColor: "bg-tecnigrano-red",
    iconColor: "text-white"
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {services.map((service, index) => (
            <ScrollAnimation key={index} animationType="scale" delay={index * 100}>
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 text-center hover:shadow-xl transition-shadow h-80 flex flex-col">
                <div className={`${service.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <service.icon className={`${service.iconColor}`} size={32} />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-3 md:mb-4">{service.title}</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed flex-grow overflow-hidden">
                  {service.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>


      </div>
    </section>
  );
}
