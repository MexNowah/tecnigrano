import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function CookieNotice() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieChoice = localStorage.getItem("cookieChoice");
    if (!cookieChoice) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieChoice", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieChoice", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-tecnigrano-blue text-white p-4 z-50 transform transition-transform duration-300">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm mb-4 md:mb-0">
          Utilizamos cookies para mejorar su experiencia en nuestro sitio web. Al continuar navegando, acepta nuestro uso de cookies conforme a la legislación mexicana.
        </p>
        <div className="flex gap-2">
          <Button 
            onClick={handleAccept}
            className="bg-tecnigrano-yellow text-tecnigrano-blue hover:bg-yellow-400 font-medium"
          >
            Aceptar
          </Button>
          <Button 
            onClick={handleDecline}
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-tecnigrano-blue"
          >
            Rechazar
          </Button>
        </div>
      </div>
    </div>
  );
}
