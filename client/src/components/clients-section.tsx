import { Star } from "lucide-react";

const testimonials = [
  {
    rating: 5,
    text: "Tecnigrano ha sido nuestro proveedor confiable durante más de 8 años. Su calidad y puntualidad son excepcionales.",
    author: "Agro González",
    role: "Cliente Nacional",
    initials: "AG"
  },
  {
    rating: 5,
    text: "La calidad del maíz que recibimos supera nuestras expectativas. Excelente servicio de exportación.",
    author: "Global Imports",
    role: "Cliente Internacional",
    initials: "GI"
  },
  {
    rating: 5,
    text: "Procesos transparentes y granos de primera calidad. Su equipo profesional nos inspira confianza total.",
    author: "México Alimentos",
    role: "Cliente Nacional",
    initials: "MA"
  }
];

export default function ClientsSection() {
  return (
    <section id="clientes" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Lo que Dicen Nuestros Clientes</h2>
          <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <div className="flex text-tecnigrano-yellow text-2xl">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="fill-current" size={20} />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-tecnigrano-blue rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{testimonial.author}</div>
                  <div className="text-gray-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-8">Empresas que Confían en Nosotros</h3>
          <div className="flex justify-center items-center space-x-12 opacity-50">
            <div className="w-24 h-12 bg-gray-300 rounded flex items-center justify-center text-gray-600 font-semibold">LOGO 1</div>
            <div className="w-24 h-12 bg-gray-300 rounded flex items-center justify-center text-gray-600 font-semibold">LOGO 2</div>
            <div className="w-24 h-12 bg-gray-300 rounded flex items-center justify-center text-gray-600 font-semibold">LOGO 3</div>
            <div className="w-24 h-12 bg-gray-300 rounded flex items-center justify-center text-gray-600 font-semibold">LOGO 4</div>
          </div>
        </div>
      </div>
    </section>
  );
}
