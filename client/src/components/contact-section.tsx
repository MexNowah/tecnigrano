import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Link } from "wouter";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const contactInfo = [
  {
    icon: MapPin,
    title: "Plantas",
    items: [
      {
        text: "Los Mochis - Internacional 1618, 81384 Ahome, Sinaloa",
        href: "https://www.google.com/maps/place/Internacional+1618,+81384+Ahome,+Sin.,+México",
        type: "link"
      },
      {
        text: "Guamúchil - Sinaloa, México", 
        href: "https://www.google.com/maps/search/?api=1&query=25.447978513391618,-108.10339780146391",
        type: "link"
      }
    ],
    bgColor: "bg-tecnigrano-blue"
  },
  {
    icon: Phone,
    title: "Teléfonos",
    items: [
      { text: "+52 668 111 0024", href: "tel:+526681110024", type: "tel" },
      { text: "+52 (667) 890-1234", href: "tel:+526678901234", type: "tel" }
    ],
    bgColor: "bg-tecnigrano-red"
  },
  {
    icon: Mail,
    title: "Email",
    items: [
      { text: "ventas@tecnigrano.com.mx", href: "mailto:ventas@tecnigrano.com.mx", type: "email" },
      { text: "info@tecnigrano.com.mx", href: "mailto:info@tecnigrano.com.mx", type: "email" }
    ],
    bgColor: "bg-tecnigrano-yellow text-tecnigrano-blue"
  },
  {
    icon: Clock,
    title: "Horarios",
    items: [
      { text: "Lunes a Viernes: 8:00 AM - 6:00 PM", type: "text" },
      { text: "Sábados: 8:00 AM - 2:00 PM", type: "text" }
    ],
    bgColor: "bg-tecnigrano-blue"
  }
];

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContact & { privacidad: boolean }>({
    resolver: zodResolver(insertContactSchema.extend({
      privacidad: insertContactSchema.shape.nombre.refine((val) => val === true, {
        message: "Debe aceptar el aviso de privacidad"
      })
    })),
    defaultValues: {
      nombre: "",
      empresa: "",
      email: "",
      telefono: "",
      tipoGrano: "",
      mensaje: "",
      privacidad: false
    }
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "¡Mensaje Enviado!",
        description: "Gracias por su mensaje. Nos pondremos en contacto con usted pronto.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Error al enviar el mensaje. Por favor intente nuevamente.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: InsertContact & { privacidad: boolean }) => {
    const { privacidad, ...contactData } = data;
    contactMutation.mutate(contactData);
  };

  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScrollAnimation animationType="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Contáctanos</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Estamos listos para atender sus necesidades. Solicite una cotización o consulte sobre nuestros servicios.
            </p>
            <div className="w-20 h-1 bg-tecnigrano-yellow mx-auto mt-6"></div>
          </div>
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <ScrollAnimation animationType="fade-left">
            <div>
              <h3 className="text-2xl font-semibold text-tecnigrano-blue mb-8">Información de Contacto</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <ScrollAnimation key={index} animationType="fade-up" delay={index * 150}>
                    <div className="flex items-start">
                      <div className={`${info.bgColor} text-white w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0`}>
                        <info.icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">{info.title}</h4>
                        {info.items.map((item, i) => (
                          <div key={i} className="text-gray-600">
                            {item.type === 'text' ? (
                              <p>{item.text}</p>
                            ) : (
                              <a 
                                href={item.href}
                                target={item.type === 'link' ? '_blank' : undefined}
                                rel={item.type === 'link' ? 'noopener noreferrer' : undefined}
                                className="hover:text-tecnigrano-blue transition-colors cursor-pointer"
                              >
                                {item.text}
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>

              {/* Mapa interactivo de ubicaciones */}
              <div className="mt-8">
              <div className="rounded-lg overflow-hidden shadow-lg bg-gray-100 h-64 relative">
                {/* Imagen de mapa de Sinaloa como fondo */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <h3 className="text-lg font-semibold text-tecnigrano-blue">Nuestras Plantas en Sinaloa</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white p-3 rounded-lg shadow-sm">
                        <h4 className="font-semibold text-tecnigrano-blue text-sm">📍 Los Mochis</h4>
                        <p className="text-xs text-gray-600">25.7962°N, 108.9004°W</p>
                        <a 
                          href="https://www.google.com/maps/place/25.7962459,-108.9004329"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline"
                        >
                          Ver en Maps
                        </a>
                      </div>
                      <div className="bg-white p-3 rounded-lg shadow-sm">
                        <h4 className="font-semibold text-tecnigrano-blue text-sm">📍 Guamúchil</h4>
                        <p className="text-xs text-gray-600">25.4479°N, 108.1033°W</p>
                        <a 
                          href="https://www.google.com/maps/place/25.4479785,-108.1033978"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline"
                        >
                          Ver en Maps
                        </a>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Haz clic en "Ver en Maps" para abrir la ubicación exacta</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border">
                  <h4 className="font-semibold text-tecnigrano-blue mb-2">🏭 Planta Los Mochis</h4>
                  <p className="text-sm text-gray-600 mb-2">México 15 1618, 81384 Juan José Ríos, Sin.</p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Tecnigrano+Los+Mochis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-tecnigrano-blue hover:underline text-sm"
                  >
                    Ver en Google Maps
                  </a>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border">
                  <h4 className="font-semibold text-tecnigrano-blue mb-2">🏭 Planta Guamúchil</h4>
                  <p className="text-sm text-gray-600 mb-2">km, Núm. 11 Guamúchil 4, Morelos, Guamúchil, Sin.</p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Tecnigrano+Guamúchil"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-tecnigrano-blue hover:underline text-sm"
                  >
                    Ver en Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
          </ScrollAnimation>

          {/* Contact Form */}
          <ScrollAnimation animationType="fade-right" delay={200}>
            <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-semibold text-tecnigrano-blue mb-6">Solicitar Cotización</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="nombre"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre *</FormLabel>
                          <FormControl>
                            <Input {...field} className="focus:border-tecnigrano-blue" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="empresa"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Empresa</FormLabel>
                          <FormControl>
                            <Input {...field} className="focus:border-tecnigrano-blue" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} className="focus:border-tecnigrano-blue" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="telefono"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teléfono</FormLabel>
                          <FormControl>
                            <Input type="tel" {...field} className="focus:border-tecnigrano-blue" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="tipoGrano"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Grano</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="focus:border-tecnigrano-blue">
                              <SelectValue placeholder="Seleccionar..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="garbanzo">Garbanzo</SelectItem>
                            <SelectItem value="frijol-higuera">Frijol Higuera</SelectItem>
                            <SelectItem value="frijol-reyna">Frijol Reyna</SelectItem>
                            <SelectItem value="frijol-pinto">Frijol Pinto</SelectItem>
                            <SelectItem value="otro">Otro</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="mensaje"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mensaje *</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field} 
                            rows={4}
                            placeholder="Describa sus necesidades, cantidad requerida, destino, etc."
                            className="focus:border-tecnigrano-blue resize-none"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="privacidad"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm text-gray-600">
                            Acepto el <Link href="/aviso-privacidad" className="text-tecnigrano-blue hover:underline cursor-pointer">Aviso de Privacidad</Link> *
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={contactMutation.isPending}
                    className="w-full bg-tecnigrano-red hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold shadow-lg h-auto"
                  >
                    <Send className="mr-2" size={20} />
                    {contactMutation.isPending ? "Enviando..." : "Enviar Solicitud"}
                  </Button>
                </form>
              </Form>
            </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
