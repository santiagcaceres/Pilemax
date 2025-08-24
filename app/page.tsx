"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Mail,
  MapPin,
  Waves,
  Wrench,
  Thermometer,
  Shield,
  Star,
  Play,
  CheckCircle,
  Users,
  Award,
  Clock,
  MessageCircle,
} from "lucide-react"

export default function PilemaxHomepage() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeService, setActiveService] = useState(0)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const services = [
    {
      icon: <Waves className="w-8 h-8" />,
      title: "Fabricación de Piscinas",
      description:
        "Diseñamos y fabricamos piscinas personalizadas con los mejores materiales y tecnología de vanguardia.",
      features: ["Diseño personalizado", "Materiales premium", "Tecnología avanzada"],
    },
    {
      icon: <Thermometer className="w-8 h-8" />,
      title: "Jacuzzis Premium",
      description: "Jacuzzis de lujo con sistemas de hidromasaje y control de temperatura para máximo confort.",
      features: ["Hidromasaje profesional", "Control inteligente", "Diseño ergonómico"],
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Instalación Profesional",
      description: "Instalación completa realizada por expertos certificados con garantía total.",
      features: ["Equipo certificado", "Garantía completa", "Instalación rápida"],
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Mantenimiento y Reparaciones",
      description: "Servicio de mantenimiento preventivo y correctivo para mantener tu piscina perfecta.",
      features: ["Mantenimiento preventivo", "Reparaciones rápidas", "Soporte técnico"],
    },
  ]

  const testimonials = [
    {
      name: "María Rodríguez",
      rating: 5,
      comment: "Excelente servicio, mi piscina quedó perfecta. El equipo de Pilemax es muy profesional y puntual.",
      location: "Montevideo",
    },
    {
      name: "Carlos Fernández",
      rating: 5,
      comment: "El jacuzzi que instalaron superó todas mis expectativas. Calidad premium a precio justo.",
      location: "Punta del Este",
    },
    {
      name: "Ana Martínez",
      rating: 5,
      comment: "Servicio de mantenimiento impecable. Siempre puntuales y muy eficientes con las reparaciones.",
      location: "Canelones",
    },
  ]

  const openWhatsApp = () => {
    window.open(
      "https://wa.me/59895440297?text=Hola%20Pilemax,%20me%20interesa%20conocer%20más%20sobre%20sus%20servicios%20de%20piscinas%20y%20jacuzzis",
      "_blank",
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center">
              <Waves className="w-4 h-4 md:w-6 md:h-6 text-primary-foreground" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-primary">Pilemax</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#servicios" className="text-foreground hover:text-primary transition-colors">
              Servicios
            </a>
            <a href="#proyectos" className="text-foreground hover:text-primary transition-colors">
              Proyectos
            </a>
            <a href="#testimonios" className="text-foreground hover:text-primary transition-colors">
              Testimonios
            </a>
            <a href="#contacto" className="text-foreground hover:text-primary transition-colors">
              Contacto
            </a>
          </nav>

          <Button
            className="bg-primary hover:bg-primary/90 text-sm md:text-base px-3 md:px-4"
            onClick={() => window.open("tel:+59895440297")}
          >
            <Phone className="w-4 h-4 mr-1 md:mr-2" />
            <span className="hidden sm:inline">Llamar</span>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-12 md:pb-16 gradient-blue-light">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className={`space-y-6 md:space-y-8 ${isVisible ? "animate-slide-in-up" : "opacity-0"}`}>
              <div className="space-y-4">
                <Badge className="bg-accent text-accent-foreground">#1 en Piscinas Premium Uruguay</Badge>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                  Piscinas y Jacuzzis de
                  <span className="text-accent"> Lujo</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Fabricamos, instalamos y mantenemos piscinas y jacuzzis con la más alta calidad en todo Uruguay. Más
                  de 15 años creando espacios de relajación únicos.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-base md:text-lg px-6 md:px-8 py-4 md:py-6"
                >
                  <Play className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                  Ver Proyectos
                </Button>
                <Button
                  size="lg"
                  onClick={openWhatsApp}
                  className="bg-green-600 hover:bg-green-700 text-base md:text-lg px-6 md:px-8 py-4 md:py-6"
                >
                  <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                  WhatsApp
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 md:gap-8 pt-6 md:pt-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary">500+</div>
                  <div className="text-xs md:text-sm text-muted-foreground">Proyectos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary">15+</div>
                  <div className="text-xs md:text-sm text-muted-foreground">Años</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary">100%</div>
                  <div className="text-xs md:text-sm text-muted-foreground">Satisfacción</div>
                </div>
              </div>
            </div>

            <div className={`relative ${isVisible ? "animate-fade-in-scale" : "opacity-0"}`}>
              <div className="relative animate-float">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pscina1.jfif-eCeap0Ch3qGSnccyWHVCoESHfF0I4a.jpeg"
                  alt="Piscina de lujo Pilemax"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
              </div>

              <Card className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-card/95 backdrop-blur-sm border-0 shadow-xl">
                <CardContent className="p-3 md:p-4">
                  <div className="flex items-center space-x-2 md:space-x-3">
                    <div className="w-8 h-8 md:w-12 md:h-12 bg-accent rounded-full flex items-center justify-center">
                      <Award className="w-4 h-4 md:w-6 md:h-6 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">Garantía Premium</div>
                      <div className="text-xs md:text-sm text-muted-foreground">5 años completos</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="absolute -top-4 -right-4 md:-top-6 md:-right-6 bg-card/95 backdrop-blur-sm border-0 shadow-xl">
                <CardContent className="p-3 md:p-4">
                  <div className="flex items-center space-x-2 md:space-x-3">
                    <div className="w-8 h-8 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 md:w-6 md:h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">Equipo Experto</div>
                      <div className="text-xs md:text-sm text-muted-foreground">Certificado</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <Badge className="mb-4">Nuestros Servicios</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Soluciones Completas para tu Hogar</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Desde el diseño hasta el mantenimiento, ofrecemos servicios integrales para que disfrutes de tu piscina o
              jacuzzi sin preocupaciones.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
                  activeService === index ? "ring-2 ring-primary" : ""
                }`}
                onMouseEnter={() => setActiveService(index)}
              >
                <CardContent className="p-4 md:p-6 text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground mb-4">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center justify-center text-xs md:text-sm">
                        <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-accent mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="proyectos" className="py-16 md:py-20 gradient-blue-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <Badge className="mb-4">Nuestros Proyectos</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Galería de Proyectos Realizados</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Cada proyecto es único y refleja nuestro compromiso con la excelencia y la innovación.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pscina1.jfif-eCeap0Ch3qGSnccyWHVCoESHfF0I4a.jpeg"
                  alt="Piscina moderna con deck de madera"
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold">Piscina Moderna</h3>
                  <p className="text-sm">Deck de Madera Premium</p>
                </div>
              </div>
            </Card>

            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jacuzzi2.jfif-Ds3Ub5dsyrjGmGVIKmc1GJTaPadsa0.jpeg"
                  alt="Jacuzzi de madera con diseño moderno"
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold">Jacuzzi Premium</h3>
                  <p className="text-sm">Diseño en Madera</p>
                </div>
              </div>
            </Card>

            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jacuzzi3.jpg-fbuFqHR2OB4yD07TmX7JjVTHppslcu.jpeg"
                  alt="Jacuzzi circular con vista panorámica"
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold">Jacuzzi Vista Panorámica</h3>
                  <p className="text-sm">Instalación Premium</p>
                </div>
              </div>
            </Card>

            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jacuzzi1.jpg-nCfOuFrOomHBAuetVJaCeafgwjWJEp.jpeg"
                  alt="Jacuzzi exterior en terraza"
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold">Jacuzzi Exterior</h3>
                  <p className="text-sm">Terraza con Vista</p>
                </div>
              </div>
            </Card>

            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pscina2-YxbVQalD1gx7k11v4O1lc74sWaSIqQ.png"
                  alt="Piscina olímpica profesional"
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold">Piscina Profesional</h3>
                  <p className="text-sm">Instalación Deportiva</p>
                </div>
              </div>
            </Card>

            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pscina3.jfif-YPiPSzCVh0ajR7lWDp6GJ6XkatXD24.jpeg"
                  alt="Construcción de piscina en proceso"
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold">En Construcción</h3>
                  <p className="text-sm">Proceso de Instalación</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <Badge className="mb-4">Testimonios</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Lo que Dicen Nuestros Clientes</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              La satisfacción de nuestros clientes es nuestra mayor recompensa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mb-4 italic">"{testimonial.comment}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <span className="font-semibold text-primary text-sm md:text-base">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">{testimonial.name}</div>
                      <div className="text-xs md:text-sm text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 gradient-blue text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para tu Piscina de Ensueño?</h2>
          <p className="text-lg md:text-xl mb-6 md:mb-8 opacity-90">
            Contacta con nosotros y recibe un presupuesto personalizado sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="text-base md:text-lg px-6 md:px-8 py-4 md:py-6"
              onClick={() => window.open("tel:+59895440297")}
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              095 440 297
            </Button>
            <Button
              size="lg"
              onClick={openWhatsApp}
              className="text-base md:text-lg px-6 md:px-8 py-4 md:py-6 bg-green-600 hover:bg-green-700"
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="space-y-4 sm:col-span-2 md:col-span-1">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Waves className="w-4 h-4 md:w-6 md:h-6 text-primary-foreground" />
                </div>
                <span className="text-xl md:text-2xl font-bold text-primary">Pilemax</span>
              </div>
              <p className="text-sm md:text-base text-muted-foreground">
                Especialistas en piscinas y jacuzzis de lujo en Uruguay. Calidad premium garantizada.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-sm md:text-base">Servicios</h3>
              <ul className="space-y-2 text-xs md:text-sm text-muted-foreground">
                <li>Fabricación de Piscinas</li>
                <li>Jacuzzis Premium</li>
                <li>Instalación Profesional</li>
                <li>Mantenimiento</li>
                <li>Reparaciones</li>
                <li>Calefacción</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-sm md:text-base">Contacto</h3>
              <div className="space-y-3 text-xs md:text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Phone className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                  095 440 297
                </div>
                <div className="flex items-center">
                  <MessageCircle className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                  <button onClick={openWhatsApp} className="hover:text-primary transition-colors">
                    WhatsApp
                  </button>
                </div>
                <div className="flex items-center">
                  <Mail className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                  info@pilemax.com.uy
                </div>
                <div className="flex items-center">
                  <MapPin className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                  Uruguay
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-sm md:text-base">Horarios</h3>
              <div className="space-y-2 text-xs md:text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                  Lun - Vie: 8:00 - 18:00
                </div>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                  Sáb: 9:00 - 14:00
                </div>
                <div className="text-xs">Emergencias disponibles</div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 md:mt-12 pt-6 md:pt-8 text-center text-xs md:text-sm text-muted-foreground">
            <p>&copy; 2024 Pilemax Uruguay. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
