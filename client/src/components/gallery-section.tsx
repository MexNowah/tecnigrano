import { useState } from "react";
import { ZoomIn, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";
import { Link } from "wouter";

const galleryCategories = {
  "Almacenaje": {
    folder: "almacenaje",
    titles: [
      "Almacenamiento Seguro",
      "Bodegas Modernas",
      "Control de Temperatura",
      "Gestión de Inventario",
      "Sistemas de Conservación"
    ],
    descriptions: [
      "Bodegas con control de temperatura y humedad",
      "Instalaciones modernas para almacenamiento",
      "Sistemas de control ambiental",
      "Gestión eficiente del inventario",
      "Tecnología de conservación avanzada"
    ]
  },
  "Equipos": {
    folder: "equipos",
    titles: [
      "Equipos Especializados",
      "Maquinaria Industrial",
      "Sistemas de Limpieza",
      "Tecnología Avanzada",
      "Equipos de Clasificación"
    ],
    descriptions: [
      "Maquinaria de última generación para limpieza",
      "Equipos industriales de alta capacidad",
      "Sistemas especializados de limpieza",
      "Tecnología de punta para procesamiento",
      "Equipos de clasificación automatizada"
    ]
  },
  "Instalaciones": {
    folder: "instalaciones",
    titles: [
      "Instalaciones Modernas",
      "Planta de Procesamiento",
      "Áreas de Producción",
      "Infraestructura",
      "Espacios de Trabajo"
    ],
    descriptions: [
      "Modernas instalaciones de procesamiento",
      "Planta industrial de alta tecnología",
      "Áreas de producción especializadas",
      "Infraestructura de clase mundial",
      "Espacios de trabajo optimizados"
    ]
  },
  "Logística": {
    folder: "logistica",
    titles: [
      "Exportación Global",
      "Transporte Especializado",
      "Distribución",
      "Carga y Descarga",
      "Logística Avanzada"
    ],
    descriptions: [
      "Preparación para exportación internacional",
      "Transporte especializado de granos",
      "Sistemas de distribución eficientes",
      "Procesos de carga optimizados",
      "Gestión logística avanzada"
    ]
  },
  "Procesos": {
    folder: "procesos",
    titles: [
      "Control de Calidad",
      "Procesamiento",
      "Limpieza Especializada",
      "Clasificación",
      "Análisis de Laboratorio"
    ],
    descriptions: [
      "Rigurosos procesos de control de calidad",
      "Procesamiento especializado de granos",
      "Procesos de limpieza avanzados",
      "Clasificación por estándares internacionales",
      "Análisis de laboratorio especializado"
    ]
  },
  "Productos": {
    folder: "productos",
    titles: [
      "Garbanzo Premium",
      "Frijol de Calidad",
      "Productos Procesados",
      "Granos Seleccionados",
      "Productos de Exportación"
    ],
    descriptions: [
      "Garbanzo de alta calidad para exportación",
      "Frijoles con estándares internacionales",
      "Productos procesados con precisión",
      "Granos cuidadosamente seleccionados",
      "Productos listos para exportación"
    ]
  }
};

const generateGalleryImages = () => {
  const images: Array<{
    src: string;
    title: string;
    category: string;
    description: string;
  }> = [];

  Object.entries(galleryCategories).forEach(([category, data]) => {
    for (let i = 1; i <= 5; i++) {
      images.push({
        src: `/images/galery/${data.folder}/${i}.jpg`,
        title: data.titles[i - 1],
        category: category,
        description: data.descriptions[i - 1]
      });
    }
  });

  return images;
};

const galleryImages = generateGalleryImages();
const previewImages = galleryImages.slice(0, 8);

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === previewImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? previewImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScrollAnimation animationType="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Galería Tecnigrano</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Conoce nuestras instalaciones, procesos y productos de alta calidad a través de nuestra galería visual.
            </p>
            <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto mt-6"></div>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {previewImages.map((image, index) => (
            <ScrollAnimation key={index} animationType="fade-up" delay={index * 100}>
              <div 
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <span className="bg-tecnigrano-yellow text-black px-2 py-1 rounded-full text-xs font-medium mb-1 inline-block">
                    {image.category}
                  </span>
                  <h4 className="font-semibold text-sm">{image.title}</h4>
                </div>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="text-white" size={16} />
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation animationType="fade-up" delay={400}>
          <div className="text-center mt-12">
            <Link 
              href="/galeria"
              className="inline-flex items-center px-8 py-4 bg-tecnigrano-blue text-white rounded-full font-semibold hover:bg-tecnigrano-blue/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Ver más fotos
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </ScrollAnimation>

        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={previewImages[selectedImage]?.src}
                alt={previewImages[selectedImage]?.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/20 transition-colors"
              >
                <X size={24} />
              </button>

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight size={24} />
              </button>

              <div className="absolute bottom-4 left-4 text-white">
                <span className="bg-tecnigrano-yellow text-black px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block">
                  {previewImages[selectedImage]?.category}
                </span>
                <h3 className="text-xl font-bold mb-1">{previewImages[selectedImage]?.title}</h3>
                <p className="text-gray-200 text-sm">{previewImages[selectedImage]?.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
