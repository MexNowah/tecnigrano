import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

export default function TermsConditions() {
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
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Términos y Condiciones</h1>
            <p className="text-gray-600">Última actualización: Diciembre 2024</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">1. Información General</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                TECNIGRANO, con domicilio en Internacional 1618, 81384 Ahome, Sinaloa, México, pone a disposición de los usuarios el presente documento, 
                con el fin de dar a conocer los términos y condiciones que rigen el uso de este sitio web y la contratación de nuestros servicios.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                El acceso a este sitio web implica la aceptación de estos términos y condiciones. Si no está de acuerdo con alguno de estos términos, 
                le solicitamos que no haga uso de este sitio web.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">2. Servicios Ofrecidos</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                TECNIGRANO ofrece los siguientes servicios especializados en el sector agroindustrial:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Criba y clasificación de granos (maíz, sorgo, garbanzo, trigo, frijol)</li>
                <li>Limpieza especializada de productos agrícolas</li>
                <li>Almacenaje con control de temperatura y humedad</li>
                <li>Comercialización nacional e internacional</li>
                <li>Servicios de exportación a más de 14 países</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">3. Condiciones de Uso del Sitio Web</h2>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">3.1 Uso Permitido</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                El usuario se compromete a utilizar el sitio web de manera lícita, sin contravenir la legislación vigente, 
                la moral y las buenas costumbres generalmente aceptadas o el orden público.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-3">3.2 Prohibiciones</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>Utilizar el sitio para fines fraudulentos o ilegales</li>
                <li>Interferir con el funcionamiento del sitio web</li>
                <li>Transmitir virus o cualquier código malicioso</li>
                <li>Reproducir, copiar o distribuir el contenido sin autorización</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">4. Condiciones Comerciales</h2>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">4.1 Cotizaciones</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Las cotizaciones proporcionadas a través del sitio web o por otros medios tienen una validez de 30 días calendario, 
                salvo que se especifique lo contrario. Los precios están sujetos a cambios sin previo aviso.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-3">4.2 Calidad y Especificaciones</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Todos nuestros productos cumplen con los estándares de calidad nacionales e internacionales. 
                Las especificaciones técnicas se proporcionan en cada cotización específica.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-3">4.3 Términos de Pago</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Los términos de pago se establecerán en cada contrato específico. En general, se requiere:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Anticipo del 50% para iniciar el servicio</li>
                <li>Saldo contra entrega o según términos acordados</li>
                <li>Los pagos deberán realizarse en la moneda especificada en el contrato</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">5. Responsabilidades y Limitaciones</h2>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">5.1 Responsabilidad de TECNIGRANO</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                TECNIGRANO se compromete a prestar los servicios con la máxima calidad y profesionalismo, 
                cumpliendo con los estándares de la industria y la normatividad aplicable.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-3">5.2 Limitaciones</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                TECNIGRANO no será responsable por daños indirectos, lucro cesante o daños consecuenciales 
                que puedan derivarse del uso de nuestros servicios, salvo en casos de dolo o negligencia grave.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">6. Propiedad Intelectual</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Todo el contenido del sitio web, incluyendo textos, imágenes, logotipos, diseños y código, 
                es propiedad de TECNIGRANO y está protegido por las leyes de propiedad intelectual aplicables en México.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">7. Modificaciones</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                TECNIGRANO se reserva el derecho de modificar estos términos y condiciones en cualquier momento. 
                Las modificaciones entrarán en vigor desde su publicación en el sitio web.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">8. Ley Aplicable y Jurisdicción</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Estos términos y condiciones se rigen por las leyes de México. Para cualquier controversia que pudiera derivarse, 
                las partes se someten expresamente a la jurisdicción de los tribunales competentes en Ahome, Sinaloa, México.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-tecnigrano-blue mb-4">9. Contacto</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Para cualquier consulta relacionada con estos términos y condiciones, puede contactarnos a través de:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Dirección:</strong> Internacional 1618, 81384 Ahome, Sinaloa, México<br/>
                  <strong>Teléfono:</strong> +52 668 111 0024<br/>
                  <strong>Correo electrónico:</strong> info@tecnigrano.com.mx
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}