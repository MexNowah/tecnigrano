import { MapPin } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const exportCountries = [
  "Estados Unidos", "Canadá", "Japón", "Corea del Sur",
  "España", "Colombia", "Perú", "Chile"
];

const stats = [
  { value: "20,000 TON", label: "Criba Total" },
  { value: "15,000 TON", label: "Comercialización" },
  { value: "12,000 TON", label: "Almacenamiento Los Mochis" },
  { value: "6,000 TON", label: "Almacenamiento Guamúchil" }
];

export default function ExportSection() {
  return (
    <section id="exportacion" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScrollAnimation animationType="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Alcance Internacional</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Exportamos granos de alta calidad a más de 14 países, estableciendo relaciones comerciales sólidas y duraderas.
            </p>
            <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto mt-6"></div>
          </div>
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollAnimation animationType="fade-left">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Mapa mundial de exportaciones" 
                className="rounded-xl shadow-lg w-full" 
              />
            </div>
          </ScrollAnimation>

          <ScrollAnimation animationType="fade-right" delay={200}>
            <div>
              <h3 className="text-2xl font-semibold text-tecnigrano-blue mb-6">Presencia Global</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Nuestra red de exportación abarca múltiples continentes, permitiéndonos llevar la calidad de los granos mexicanos a mercados internacionales exigentes.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {stats.map((stat, index) => (
                  <ScrollAnimation key={index} animationType="scale" delay={index * 100}>
                    <div className="bg-white p-4 rounded-lg shadow-md text-center">
                      <div className="text-lg font-bold text-tecnigrano-red mb-1">{stat.value}</div>
                      <div className="text-gray-600 text-sm">{stat.label}</div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>

              <ScrollAnimation animationType="fade-up" delay={400}>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-semibold text-tecnigrano-blue mb-4">Países de Exportación</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                    {exportCountries.map((country, index) => (
                      <div key={index} className="flex items-center">
                        <MapPin className="text-tecnigrano-red mr-2" size={16} />
                        {country}
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 text-sm text-gray-500">+ 6 países más</div>
                </div>
              </ScrollAnimation>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
