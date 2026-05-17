import { createFileRoute } from '@tanstack/react-router'
import {
  Ambulance,
  Award,
  CalendarClock,
  Clock,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  PawPrint,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
  Syringe,
  Users,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HospitalHome,
})

const services = [
  {
    title: 'Urgencias 24/7',
    copy: 'Atención inmediata para heridas, intoxicaciones, golpes de calor y cambios respiratorios.',
    icon: Ambulance,
  },
  {
    title: 'Medicina interna',
    copy: 'Diagnóstico clínico, laboratorio, ultrasonido y seguimiento para perros y gatos.',
    icon: Stethoscope,
  },
  {
    title: 'Cirugía y recuperación',
    copy: 'Quirófano equipado, anestesia monitoreada y hospitalización con vigilancia continua.',
    icon: HeartPulse,
  },
  {
    title: 'Vacunas y prevención',
    copy: 'Planes preventivos, desparasitación, certificados de viaje y control anual.',
    icon: Syringe,
  },
]

const carePoints = [
  'Área separada para gatos',
  'Hospitalización climatizada',
  'Farmacia veterinaria',
  'Atención bilingüe',
]

const stats = [
  { value: '+5,000', label: 'Mascotas atendidas', icon: PawPrint },
  { value: '24/7', label: 'Urgencias disponibles', icon: Clock },
  { value: '15+', label: 'Años de experiencia', icon: Award },
  { value: '4.9', label: 'Calificación Google', icon: Star },
]

const testimonials = [
  {
    name: 'María García',
    pet: 'Luna, Golden Retriever',
    text: 'Llegamos con Luna deshidratada después de un día en la playa. La atendieron de inmediato y nos explicaron todo con mucha calma. ¡Excelente equipo!',
    rating: 5,
  },
  {
    name: 'David Thompson',
    pet: 'Max, Bulldog Francés',
    text: 'Traveling with my dog and he got sick. The bilingual staff was amazing and took care of everything. Highly recommended for tourists!',
    rating: 5,
  },
  {
    name: 'Ana Rodríguez',
    pet: 'Michi, gato doméstico',
    text: 'Me encanta que tienen área separada para gatos. Michi se estresa menos y la consulta es mucho más tranquila. Nunca cambiaría de veterinario.',
    rating: 5,
  },
]

function HospitalHome() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <section className="hero-shell">
        <nav className="site-nav" aria-label="Principal">
          <a className="brand-mark" href="#inicio" aria-label="Hospital Veterinario Mi Mejor Amigo">
            <span className="brand-icon">
              <PawPrint size={22} strokeWidth={2.2} />
            </span>
            <span>
              <strong>Mi Mejor Amigo</strong>
              <small>Hospital Veterinario</small>
            </span>
          </a>
          <div className="nav-links">
            <a href="#servicios">Servicios</a>
            <a href="#hospital">Hospital</a>
            <a href="#testimonios">Opiniones</a>
            <a href="#contacto">Contacto</a>
          </div>
          <a className="nav-action" href="tel:+529841234567">
            <Phone size={18} />
            Urgencias
          </a>
        </nav>

        <div id="inicio" className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Playa del Carmen, Quintana Roo</p>
            <h1>Hospital veterinario para mascotas de familia y viajeros.</h1>
            <p className="hero-lede">
              Consulta, urgencias y hospitalización con trato claro, equipo moderno
              y acompañamiento humano durante todo el proceso.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="tel:+529841234567">
                <Phone size={20} />
                Llamar ahora
              </a>
              <a className="secondary-button" href="#contacto">
                <CalendarClock size={20} />
                Agendar cita
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Veterinaria revisando un perro">
            <div className="photo-panel">
              <img
                src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80"
                alt="Veterinaria sonriente atendiendo a un perro en consulta"
                loading="eager"
              />
            </div>
            <div className="urgent-card">
              <ShieldCheck size={22} />
              <span>Respuesta prioritaria para emergencias</span>
              <strong>24 horas</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div className="stat-item" key={stat.label}>
              <Icon size={24} strokeWidth={1.8} />
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          )
        })}
      </section>

      <section id="servicios" className="content-band">
        <div className="section-heading">
          <p className="eyebrow">Servicios médicos</p>
          <h2>Atención completa sin salir de Playa del Carmen.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon-wrap">
                  <Icon size={28} strokeWidth={1.8} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section id="hospital" className="split-band">
        <div className="clinic-image">
          <img
            src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=80"
            alt="Veterinaria examinando a un perro en consulta"
            loading="lazy"
          />
        </div>
        <div className="clinic-copy">
          <p className="eyebrow">Cuidado con criterio clínico</p>
          <h2>Un hospital preparado para la vida en la Riviera Maya.</h2>
          <p>
            El calor, la playa, los traslados y la convivencia con otras mascotas
            requieren protocolos preventivos precisos. Mi Mejor Amigo combina medicina
            preventiva, diagnóstico oportuno y hospitalización para cuidar cada etapa.
          </p>
          <div className="care-list">
            {carePoints.map((point) => (
              <span key={point}>
                <PawPrint size={16} />
                {point}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonios" className="testimonials-band">
        <div className="section-heading-center">
          <p className="eyebrow">Opiniones</p>
          <h2>Lo que dicen nuestras familias.</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.name}>
              <div className="testimonial-stars">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="var(--coral)" stroke="var(--coral)" />
                ))}
              </div>
              <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  <Users size={18} />
                </div>
                <div>
                  <strong>{t.name}</strong>
                  <small>{t.pet}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contacto" className="contact-band">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2>Agenda una consulta o llama si es urgente.</h2>
          <p>
            Av. 28 de Julio #14, La Toscana, 77725 Playa del Carmen, Q.R. Horario regular de lunes a
            sábado, con guardia de urgencias todos los días.
          </p>
        </div>
        <div className="contact-card">
          <a href="tel:+529841234567">
            <Phone size={20} />
            +52 984 123 4567
          </a>
          <a href="https://maps.google.com/?q=Hospital+Veterinario+Mi+Mejor+Amigo+Playa+del+Carmen" target="_blank" rel="noopener noreferrer">
            <MapPin size={20} />
            Ver ubicación
          </a>
          <a href="mailto:hola@mimejoramigo.mx">
            <Mail size={20} />
            hola@mimejoramigo.mx
          </a>
        </div>
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.251364756741!2d-87.0702300259112!3d20.659350100366193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4e42c96187c9f3%3A0x190d7e7f6ad35e9c!2sHospital%20Veterinario%20Mi%20Mejor%20Amigo!5e0!3m2!1ses!2smx!4v1779035075467!5m2!1ses!2smx"
            width="100%"
            height="320"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Hospital Veterinario Mi Mejor Amigo"
          />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <PawPrint size={20} strokeWidth={2.2} />
            <span><strong>Mi Mejor Amigo</strong> Hospital Veterinario</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Mi Mejor Amigo. Todos los derechos reservados.</p>
          <p className="footer-address">Av. 28 de Julio #14, La Toscana, 77725 Playa del Carmen, Q.R.</p>
        </div>
      </footer>

      <a
        className="whatsapp-fab"
        href="https://wa.me/529841234567?text=Hola%2C%20quiero%20agendar%20una%20cita"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enviar mensaje por WhatsApp"
      >
        <MessageCircle size={28} fill="white" stroke="white" />
      </a>
    </main>
  )
}
