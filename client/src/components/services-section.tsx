import { Filter, Sparkles, Warehouse, Globe, Zap, Droplets, Package, Ship } from "lucide-react";

const services = [
  {
    icon: Filter,
    title: "Criba de Granos",
    description: "Clasificación y separación precisa de granos usando tecnología avanzada para garantizar la máxima calidad y pureza.",
    bgColor: "bg-tecnigrano-blue bg-opacity-10",
    iconColor: "text-tecnigrano-blue",
    secondaryIcon: Zap
  },
  {
    icon: Sparkles,
    title: "Limpieza",
    description: "Procesos especializados de limpieza que eliminan impurezas y materiales extraños, asegurando granos de primera calidad.",
    bgColor: "bg-tecnigrano-red bg-opacity-10",
    iconColor: "text-tecnigrano-red",
    secondaryIcon: Droplets
  },
  {
    icon: Warehouse,
    title: "Almacenaje",
    description: "Instalaciones modernas con control de temperatura y humedad para preservar las propiedades de los granos.",
    bgColor: "bg-tecnigrano-yellow bg-opacity-20",
    iconColor: "text-tecnigrano-blue",
    secondaryIcon: Package
  },
  {
    icon: Globe,
    title: "Exportación",
    description: "Comercialización internacional con experiencia en más de 14 países, cumpliendo estándares internacionales.",
    bgColor: "bg-tecnigrano-blue bg-opacity-10",
    iconColor: "text-tecnigrano-blue",
    secondaryIcon: Ship
  }
];

const grainTypes = [
  {
    name: "Maíz",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Maíz dorado"
  },
  {
    name: "Sorgo",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Sorgo"
  },
  {
    name: "Garbanzo",
    image: "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Garbanzo"
  },
  {
    name: "Trigo",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Trigo"
  }
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Nuestros Servicios</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos soluciones integrales para el manejo, procesamiento y comercialización de granos con los más altos estándares de calidad.
          </p>
          <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
              <div className={`${service.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 relative`}>
                <service.icon className={`${service.iconColor}`} size={24} />
                <service.secondaryIcon className={`${service.iconColor} absolute -bottom-1 -right-1 bg-white rounded-full p-1`} size={16} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Grain Types Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center text-gray-800 mb-8">Tipos de Granos que Manejamos</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {grainTypes.map((grain, index) => (
              <div key={index} className="text-center">
                <img 
                  src={grain.image} 
                  alt={grain.alt} 
                  className="rounded-lg mb-3 w-full h-32 object-cover" 
                />
                <h4 className="font-semibold text-tecnigrano-blue">{grain.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
