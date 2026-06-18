import { ArrowRight, Star } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import {
  contact,
  features,
  images,
  professionals,
  specialties,
  testimonials,
} from '../data/siteData.js';

export default function Home() {
  return (
    <>
      <section className="hero hero-home">
        <img src={images.hero} alt="Centro médico moderno" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="eyebrow">Centro médico integral</span>
          <h1>Tu salud es nuestra prioridad</h1>
          <p>
            Atención integral, profesionales especializados y tecnología de vanguardia para
            acompañar a pacientes, familias e instituciones.
          </p>
          <div className="hero-actions">
            <Button size="lg" href={contact.whatsapp} target="_blank" rel="noreferrer">
              Solicitar turno
            </Button>
            <Button size="lg" variant="ghost-light" to="/contacto">
              Contactar
            </Button>
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="container feature-grid">
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <span className="icon-box">
                <feature.icon />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <SectionHeader
            title="Nuestras especialidades"
            text="Un equipo multidisciplinario para cuidar tu salud con una mirada integral."
          />
          <div className="specialty-preview-grid">
            {specialties.slice(0, 6).map((item) => (
              <Card hover key={item.name} className="specialty-card compact-card">
                <span className="icon-box">
                  <item.icon />
                </span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="center-actions">
            <Button variant="outline" to="/especialidades">
              Ver todas las especialidades <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            title="Profesionales destacados"
            text="Médicos con experiencia, trato cercano y actualización permanente."
          />
          <div className="doctor-grid three">
            {professionals.slice(0, 3).map((doctor) => (
              <DoctorCard doctor={doctor} key={doctor.name} />
            ))}
          </div>
          <div className="center-actions">
            <Button variant="outline" to="/profesionales">
              Ver todo el equipo <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <SectionHeader
            title="Lo que dicen nuestros pacientes"
            text="La confianza de quienes nos eligen nos impulsa a mejorar cada día."
          />
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <Card key={item.name} className="testimonial">
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={18} fill="currentColor" />
                  ))}
                </div>
                <p>"{item.text}"</p>
                <strong>{item.name}</strong>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <h2>¿Necesitás atención médica?</h2>
          <p>Solicitá tu turno o contactanos para orientar tu consulta.</p>
          <div className="hero-actions">
            <Button size="lg" variant="white" href={contact.whatsapp} target="_blank" rel="noreferrer">
              Solicitar turno
            </Button>
            <Button size="lg" variant="ghost-light" to="/contacto">
              Contactar
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function SectionHeader({ title, text }) {
  return (
    <div className="section-header">
      <span className="eyebrow">Salud con excelencia</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function DoctorCard({ doctor }) {
  return (
    <Card hover className="doctor-card">
      <img src={doctor.image} alt={doctor.name} />
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p className="accent">{doctor.specialty}</p>
        {doctor.title && <p className="small">{doctor.title}</p>}
      </div>
    </Card>
  );
}
