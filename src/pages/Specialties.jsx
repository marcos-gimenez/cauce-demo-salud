import { ArrowRight } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { contact, specialties } from '../data/siteData.js';
import { PageHero } from './About.jsx';

export default function Specialties() {
  return (
    <>
      <PageHero
        title="Especialidades médicas"
        text="Más de 15 servicios para cuidar la salud con diagnóstico preciso y tratamiento personalizado."
      />
      <section className="section intro">
        <div className="container narrow">
          <p>
            Nuestro equipo trabaja de forma integrada para acompañar cada consulta con criterios
            clínicos claros, derivaciones ágiles y seguimiento continuo.
          </p>
        </div>
      </section>
      <section className="section no-top">
        <div className="container specialty-full-grid">
          {specialties.map((item) => (
            <Card hover key={item.name} className="specialty-detail">
              <div className="specialty-head">
                <span className="icon-box">
                  <item.icon />
                </span>
                <h3>{item.name}</h3>
              </div>
              <p>{item.description}</p>
              <div className="service-list">
                <strong>Servicios:</strong>
                {item.services.map((service) => (
                  <span key={service}>{service}</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
      <section className="section muted">
        <div className="container cta-inline">
          <div>
            <h2>¿Necesitás consultar con un especialista?</h2>
            <p>Te orientamos para elegir la especialidad adecuada según tu consulta.</p>
          </div>
          <Button href={contact.whatsapp} target="_blank" rel="noreferrer">
            Solicitar turno <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </>
  );
}
