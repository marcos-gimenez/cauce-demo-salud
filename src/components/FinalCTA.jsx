import Button from './Button.jsx';
import { contact } from '../data/siteData.js';

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container final-cta-content">
        <span className="eyebrow">Cauce Digital</span>
        <h2>¿Te gustaría un sitio similar para tu institución?</h2>
        <p>
          Desarrollamos sitios web modernos para consultorios, clínicas y centros de salud,
          pensados para transmitir confianza, mejorar la comunicación con los pacientes y
          fortalecer la presencia digital de cada institución.
        </p>
        <Button size="lg" variant="white" href={contact.whatsapp} target="_blank" rel="noreferrer">
          Solicitar una propuesta
        </Button>
      </div>
    </section>
  );
}
