import { ScrollAnimation } from "@/hooks/use-scroll-animation";
import { useCounterAnimation } from "@/hooks/use-counter-animation";
import { Wheat, Award, Globe, TrendingUp } from "lucide-react";

const grainProducts = [
  {
    name: "Garbanzo",
    image: "/images/products/garbanzo.jpg",
    description: "Grano de alta calidad con excelente contenido proteico",
    features: ["Alto contenido proteico", "Excelente calibre", "Proceso de limpieza riguroso"]
  },
  {
    name: "Mitades de Garbanzo",
    image: "/images/products/mitades_garbanzo.jpg",
    description: "Producto procesado ideal para la industria alimentaria",
    features: ["Proceso especializado", "Cocción rápida", "Versatilidad industrial"]
  },
  {
    name: "Frijol Higuera",
    image: "/images/products/frijol_higera.jpg",
    description: "Variedad premium con características únicas",
    features: ["Variedad única", "Textura excepcional", "Demanda internacional"]
  },
  {
    name: "Frijol Reyna",
    image: "/images/products/frijo_reyna.jpg",
    description: "Frijol de calidad superior con gran aceptación",
    features: ["Calidad superior", "Gran aceptación", "Proceso especializado"]
  },
  {
    name: "Frijol Pinto",
    image: "/images/products/frijol_pinto.jpg",
    description: "Clásico frijol con estándares internacionales",
    features: ["Estándares internacionales", "Versatilidad culinaria", "Exportación constante"]
  }
];

const grainStats = [
  { value: 100, label: "Calidad Exportación", suffix: "%" },
  { value: 98, label: "Satisfacción del Cliente", suffix: "%" },
  { value: 14, label: "Países de Exportación", suffix: "+" },
  { value: 25000, label: "Toneladas Anuales", suffix: "" }
];

interface GrainStatCardProps {
  stat: { value: number; label: string; suffix: string };
  delay: number;
}

function GrainStatCard({ stat, delay }: GrainStatCardProps) {
  const { ref, count } = useCounterAnimation(stat.value, 2500);

  const formatNumber = (num: number) => {
    return num.toLocaleString('es-MX');
  };

  return (
    <ScrollAnimation animationType="scale" delay={delay}>
      <div ref={ref} className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl text-center text-white">
        <div className="text-3xl font-bold mb-2">
          {formatNumber(count)}{stat.suffix}
        </div>
        <div className="text-sm opacity-90">{stat.label}</div>
      </div>
    </ScrollAnimation>
  );
}

export default function GrainsSection() {
  return (
    <section id="granos" className="py-20 relative overflow-hidden">
      {/* Background with garbanzo field image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(3, 78, 162, 0.9), rgba(3, 78, 162, 0.8)), url('/images/products/garbanzo_background.jpg')`
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollAnimation animationType="fade-up">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Wheat className="text-tecnigrano-yellow mr-3" size={40} />
              <h2 className="text-4xl font-bold text-white">Nuestros Granos de Calidad Premium</h2>
            </div>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Especializados en la selección, procesamiento y comercialización de granos con los más altos estándares de calidad. 
              Cada grano pasa por rigurosos controles para garantizar la excelencia que nuestros clientes esperan.
            </p>
            <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto"></div>
          </div>
        </ScrollAnimation>

        {/* Statistics Section */}
        <ScrollAnimation animationType="fade-up" delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {grainStats.map((stat, index) => (
              <GrainStatCard key={index} stat={stat} delay={index * 150} />
            ))}
          </div>
        </ScrollAnimation>

        {/* Grain Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
          {grainProducts.map((grain, index) => (
            <ScrollAnimation key={index} animationType="fade-up" delay={index * 200}>
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-96 flex flex-col">
                <div className="relative overflow-hidden">
                  <img 
                    src={grain.image} 
                    alt={grain.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-tecnigrano-blue mb-3">{grain.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm flex-grow">{grain.description}</p>
                  
                  <div className="space-y-2 mt-auto">
                    {grain.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <Award className="text-tecnigrano-yellow mr-2 flex-shrink-0" size={16} />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Quality Process Section */}
        <ScrollAnimation animationType="fade-up" delay={400}>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-white">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-tecnigrano-yellow rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Globe className="text-tecnigrano-blue" size={32} />
                </div>
                <h4 className="font-bold mb-2">Selección Rigurosa</h4>
                <p className="text-sm opacity-90">Cada lote es cuidadosamente seleccionado por nuestros expertos</p>
              </div>
              
              <div>
                <div className="bg-tecnigrano-yellow rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Wheat className="text-tecnigrano-blue" size={32} />
                </div>
                <h4 className="font-bold mb-2">Procesamiento Avanzado</h4>
                <p className="text-sm opacity-90">Tecnología de punta para limpieza y clasificación</p>
              </div>
              
              <div>
                <div className="bg-tecnigrano-yellow rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-tecnigrano-blue" size={32} />
                </div>
                <h4 className="font-bold mb-2">Control de Calidad</h4>
                <p className="text-sm opacity-90">Certificaciones internacionales y análisis constantes</p>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}