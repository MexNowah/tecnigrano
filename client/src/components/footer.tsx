import { Facebook, MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "wouter";

const services = ["Compra de Granos", "Limpieza", "Almacenaje y Conservación", "Logística", "Comercialización"];
const grains = ["Garbanzo", "Mitades de Garbanzo", "Frijol Higuera", "Frijol Reyna", "Frijol Pinto"];

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-tecnigrano-blue text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">TECNIGRANO</h3>
            <p className="text-blue-200 mb-4">
              Especialistas en granos con más de 20 años de experiencia en Sinaloa, México.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/share/1BVX1We25X/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-200 hover:text-white transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://wa.me/526681110024?text=Hola,%20me%20interesa%20conocer%20más%20sobre%20los%20servicios%20de%20Tecnigrano"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-200 hover:text-white transition-colors"
              >
                <MessageCircle size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-blue-200">
              {services.map((service, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection("servicios")}
                    className="hover:text-white transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Granos</h4>
            <ul className="space-y-2 text-blue-200">
              {grains.map((grain, index) => (
                <li key={index}>{grain}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-blue-200">
              <li className="flex items-center">
                <MapPin className="mr-2" size={16} />
                <a 
                  href="https://www.google.com/maps/place/Tecnigrano+Sa+De+Cv/@25.4354699,-108.1010652,1351m/data=!3m1!1e3!4m12!1m5!3m4!2zMjXCsDI2JzA1LjkiTiAxMDjCsDA2JzA3LjMiVw!8m2!3d25.4349573!4d-108.1020245!3m5!1s0x86bb86497a9580fd:0x4a77611471a36d33!8m2!3d25.4349573!4d-108.1020245!16s%2Fg%2F11fy9704n1?entry=ttu&g_ep=EgoyMDI1MDYxMS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Guamúchil, Sinaloa
                </a>
              </li>
              <li className="flex items-center">
                <MapPin className="mr-2" size={16} />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Tecnigrano+Los+Mochis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Los Mochis, Sinaloa
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2" size={16} />
                <a 
                  href="tel:+526681110024"
                  className="hover:text-white transition-colors"
                >
                  +52 668 111 0024
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2" size={16} />
                <a 
                  href="mailto:info@tecnigrano.com.mx"
                  className="hover:text-white transition-colors"
                >
                  info@tecnigrano.com.mx
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left">
              <p className="text-blue-200 text-sm">
                © 2024 Tecnigrano. Todos los derechos reservados.
              </p>
              <p className="text-blue-200 text-sm mt-1">
                Creado por{" "}
                <a 
                  href="https://leancorp.com.mx" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white hover:text-tecnigrano-yellow transition-colors underline"
                >
                  Leancorp.com.mx
                </a>
              </p>
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/aviso-privacidad" className="text-blue-200 hover:text-white text-sm transition-colors">
                Aviso de Privacidad
              </Link>
              <Link href="/terminos-condiciones" className="text-blue-200 hover:text-white text-sm transition-colors">
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
