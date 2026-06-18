import { Target, CheckCircle2 } from 'lucide-react';
import Card from '../components/Card.jsx';
import { images, timeline, values } from '../data/siteData.js';
import { SectionHeader } from './Home.jsx';

const facilities = [
  'Consultorios equipados con tecnología moderna',
  'Diagnóstico por imágenes: rayos, ecografía y tomografía',
  'Laboratorio de análisis clínicos',
  'Sala de procedimientos quirúrgicos menores',
  'Área de internación con habitaciones privadas',
  'Farmacia interna y circuito de medicamentos',
  'Estacionamiento para pacientes',
  'Accesibilidad para personas con movilidad reducida',
];

export default function About() {
  return (
    <>
      <PageHero
        title="Nuestra institución"
        text="Más de 25 años brindando atención médica de excelencia con calidez humana."
        image={images.institution}
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Trayectoria</span>
            <h2>Nuestra historia</h2>
            <p>
              Centro Médico Integral nació en 2001 con la visión de ofrecer atención médica
              accesible, confiable y cercana para toda la comunidad.
            </p>
            <p>
              Con el paso de los años incorporamos nuevas especialidades, tecnología y procesos
              de gestión clínica, manteniendo el foco en una atención humana y personalizada.
            </p>
            <p>
              Hoy somos un centro de referencia para pacientes y organizaciones que buscan
              calidad médica, continuidad asistencial y una experiencia clara de atención.
            </p>
          </div>
          <img className="rounded-media" src={images.waitingRoom} alt="Sala de espera moderna" />
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <SectionHeader title="Nuestra trayectoria" text="Hitos importantes de crecimiento institucional." />
          <div className="timeline-grid">
            {timeline.map((item) => (
              <Card key={item.year} className="timeline-card">
                <strong>{item.year}</strong>
                <p>{item.event}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader title="Misión y valores" />
          <Card className="mission-card">
            <span className="icon-box light"><Target /></span>
            <h3>Nuestra misión</h3>
            <p>
              Brindar atención médica integral combinando profesionalismo, tecnología y calidez
              humana para mejorar la calidad de vida de pacientes, familias y comunidad.
            </p>
          </Card>
          <div className="values-grid">
            {values.map((value) => (
              <Card hover key={value.title} className="value-card">
                <span className="icon-box">
                  <value.icon />
                </span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container split">
          <div>
            <SectionHeader
              title="Nuestras instalaciones"
              text="Infraestructura preparada para una experiencia de atención cómoda y eficiente."
            />
            <div className="check-list">
              {facilities.map((facility) => (
                <p key={facility}>
                  <CheckCircle2 size={19} /> {facility}
                </p>
              ))}
            </div>
          </div>
          <div className="media-stack">
            <img src={images.hero} alt="Interior del centro médico" />
            <img src={images.diagnostic} alt="Tecnología médica" />
          </div>
        </div>
      </section>
    </>
  );
}

export function PageHero({ title, text, image }) {
  return (
    <section className={`page-hero ${image ? 'has-image' : 'no-image'}`}>
      {image && <img src={image} alt="" />}
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
