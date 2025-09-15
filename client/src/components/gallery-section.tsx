import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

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

// Generate gallery images from folder structure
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

const categories = ["Todos", "Almacenaje", "Equipos", "Instalaciones", "Logística", "Procesos", "Productos"];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = selectedCategory === "Todos" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  // Auto-rotate featured image
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => 
        prev === filteredImages.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [filteredImages.length]);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === filteredImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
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

        {/* Category Filters */}
        <ScrollAnimation animationType="fade-up" delay={200}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-tecnigrano-blue text-white shadow-lg transform scale-105"
                    : "bg-white text-gray-600 hover:bg-tecnigrano-blue hover:text-white shadow-md"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollAnimation>

        {/* Featured Image */}
        {filteredImages.length > 0 && (
          <ScrollAnimation animationType="scale" delay={300}>
            <div className="relative mb-12 max-w-4xl mx-auto">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl group cursor-pointer"
                   onClick={() => openLightbox(currentImageIndex)}>
                <img
                  src={filteredImages[currentImageIndex]?.src}
                  alt={filteredImages[currentImageIndex]?.title}
                  className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="bg-tecnigrano-yellow text-black px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block">
                    {filteredImages[currentImageIndex]?.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-2">{filteredImages[currentImageIndex]?.title}</h3>
                  <p className="text-gray-200">{filteredImages[currentImageIndex]?.description}</p>
                </div>
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="text-white" size={20} />
                </div>
              </div>
              
              {/* Image indicators */}
              <div className="flex justify-center space-x-2 mt-4">
                {filteredImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentImageIndex 
                        ? "bg-tecnigrano-blue scale-125" 
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </ScrollAnimation>
        )}

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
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

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={filteredImages[selectedImage]?.src}
                alt={filteredImages[selectedImage]?.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/20 transition-colors"
              >
                <X size={24} />
              </button>

              {/* Navigation */}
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

              {/* Image info */}
              <div className="absolute bottom-4 left-4 text-white">
                <span className="bg-tecnigrano-yellow text-black px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block">
                  {filteredImages[selectedImage]?.category}
                </span>
                <h3 className="text-xl font-bold mb-1">{filteredImages[selectedImage]?.title}</h3>
                <p className="text-gray-200 text-sm">{filteredImages[selectedImage]?.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}