import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

export default function PrivacyPolicy() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-tecnigrano-blue hover:text-tecnigrano-red transition-colors mb-4">
              <ArrowLeft className="mr-2" size={20} />
              Volver al inicio
            </Link>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Aviso de Privacidad</h1>
            <p className="text-gray-600">Última actualización: Diciembre 2024</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">Identidad y Domicilio del Responsable</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>TECNIGRANO</strong>, con domicilio en Internacional 1618, 81384 Ahome, Sinaloa, México, 
                es el responsable del uso y protección de sus datos personales, y al respecto le informamos lo siguiente:
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">Finalidades del Tratamiento de Datos</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Sus datos personales serán utilizados para las siguientes finalidades que son necesarias para el servicio que solicita:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Proveer los servicios de limpieza, criba, almacenaje y exportación de granos</li>
                <li>Comunicarnos con usted para brindar información sobre nuestros servicios</li>
                <li>Generar cotizaciones y propuestas comerciales</li>
                <li>Dar seguimiento a solicitudes de información</li>
                <li>Cumplir con obligaciones legales y fiscales</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">Datos Personales que Recabamos</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Para las finalidades señaladas en el presente aviso de privacidad, podemos recabar sus datos personales de distintas formas:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Nombre completo</li>
                <li>Correo electrónico</li>
                <li>Número telefónico</li>
                <li>Empresa o razón social</li>
                <li>Tipo de grano de interés</li>
                <li>Mensaje o consulta específica</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">Derechos ARCO</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (Acceso). 
                Asimismo, es su derecho solicitar la corrección de su información personal en caso de que esté desactualizada, sea inexacta o incompleta (Rectificación); 
                que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada adecuadamente (Cancelación); 
                así como oponerse al uso de sus datos personales para fines específicos (Oposición).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Para ejercer cualquiera de los derechos ARCO, usted deberá presentar la solicitud respectiva a través del siguiente medio:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Correo electrónico:</strong> info@tecnigrano.com.mx<br/>
                  <strong>Teléfono:</strong> +52 668 111 0024
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">Transferencia de Datos</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Le informamos que sus datos personales no serán transferidos a terceros, salvo en los casos previstos en la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">Uso de Cookies</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Le informamos que en nuestra página de internet utilizamos cookies, web beacons u otras tecnologías, a través de las cuales es posible monitorear su comportamiento como usuario de internet, 
                así como brindarle un mejor servicio y experiencia al navegar en nuestra página. Los datos personales que obtenemos de estas tecnologías de rastreo son los siguientes: preferencias de navegación.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">Modificaciones al Aviso de Privacidad</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nos reservamos el derecho de efectuar en cualquier momento modificaciones o actualizaciones al presente aviso de privacidad, 
                para la atención de novedades legislativas, políticas internas o nuevos requerimientos para la prestación u ofrecimiento de nuestros servicios o productos.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Estas modificaciones estarán disponibles al público a través de nuestra página web www.tecnigrano.com.mx
              </p>
            </section>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}