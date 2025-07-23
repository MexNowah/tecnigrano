import { ScrollAnimation } from "@/hooks/use-scroll-animation";

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScrollAnimation animationType="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Acerca de Tecnigrano</h2>
            <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto"></div>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollAnimation animationType="fade-left">
            <div className="relative overflow-hidden rounded-xl shadow-lg group">
              {/* Base image */}
              <img 
                src="/images/trucks_1.jpg" 
                alt="Flota de camiones Tecnigrano" 
                className="w-full h-auto transition-all duration-700 ease-in-out group-hover:scale-110 group-hover:opacity-80" 
              />
              
              {/* Overlay image that appears on hover */}
              <img 
                src="/images/trucks_2.jpg" 
                alt="Operaciones de transporte Tecnigrano" 
                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:scale-105" 
              />
              
              {/* Gradient overlay for better text readability if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </ScrollAnimation>
          
          <ScrollAnimation animationType="fade-right" delay={200}>
            <div>
              <h3 className="text-2xl font-semibold text-tecnigrano-blue mb-6">
                Más de 20 Años Transformando la Industria Agrícola
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Desde nuestros inicios en Sinaloa, México, hemos consolidado nuestra posición como líderes en el procesamiento y comercialización de granos. Nuestra experiencia de más de dos décadas nos respalda como socios confiables para productores y compradores a nivel nacional e internacional.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-tecnigrano-red">20+</div>
                  <div className="text-gray-600">Años de Experiencia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-tecnigrano-red">14+</div>
                  <div className="text-gray-600">Países de Exportación</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="font-semibold text-tecnigrano-blue mb-3">Nuestros Valores</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-tecnigrano-blue text-white px-3 py-1 rounded-full text-sm">Compromiso</span>
                  <span className="bg-tecnigrano-blue text-white px-3 py-1 rounded-full text-sm">Calidad</span>
                  <span className="bg-tecnigrano-blue text-white px-3 py-1 rounded-full text-sm">Honestidad</span>
                  <span className="bg-tecnigrano-blue text-white px-3 py-1 rounded-full text-sm">Experiencia</span>
                  <span className="bg-tecnigrano-blue text-white px-3 py-1 rounded-full text-sm">Justicia</span>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
