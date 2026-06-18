import { useMemo, useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { contact, professionals } from '../data/siteData.js';
import { PageHero } from './About.jsx';

const filters = ['Todas', 'Cardiología', 'Pediatría', 'Traumatología', 'Ginecología', 'Neurología', 'Dermatología'];

export default function Professionals() {
  const [selected, setSelected] = useState('Todas');
  const filtered = useMemo(
    () => (selected === 'Todas' ? professionals : professionals.filter((item) => item.specialty === selected)),
    [selected],
  );

  return (
    <>
      <PageHero
        title="Nuestro equipo médico"
        text="Profesionales comprometidos con una atención segura, cercana y actualizada."
      />
      <section className="section intro">
        <div className="container narrow">
          <p>
            Contamos con un equipo de más de 50 profesionales con formación continua,
            experiencia asistencial y coordinación entre especialidades.
          </p>
        </div>
      </section>
      <section className="filter-bar">
        <div className="container">
          {filters.map((filter) => (
            <button
              className={selected === filter ? 'selected' : ''}
              key={filter}
              type="button"
              onClick={() => setSelected(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>
      <section className="section no-top">
        <div className="container doctor-grid">
          {filtered.map((doctor) => (
            <Card hover className="doctor-card detailed" key={doctor.name}>
              <img src={doctor.image} alt={doctor.name} />
              <div className="doctor-info">
                <h3>{doctor.name}</h3>
                <p className="accent">{doctor.specialty}</p>
                <p className="small">{doctor.title}</p>
                <p>{doctor.description}</p>
                <p className="schedule">
                  <strong>Horario:</strong> {doctor.schedule}
                </p>
                <Button size="sm" href={contact.whatsapp} target="_blank" rel="noreferrer">
                  Solicitar turno
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <section className="section muted">
        <div className="container cta-inline">
          <div>
            <h2>¿Querés ser parte del equipo?</h2>
            <p>Modelo de sección para convocatorias profesionales o bolsa de trabajo.</p>
          </div>
          <Button variant="outline" to="/contacto">Enviar CV</Button>
        </div>
      </section>
    </>
  );
}
