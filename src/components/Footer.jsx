import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { contact, specialties } from '../data/siteData.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">+</span>
            <span>
              <strong>Centro Médico</strong>
              <small>Integral</small>
            </span>
          </div>
          <p>
            Atención médica de excelencia con calidez humana, procesos claros y tecnología
            moderna.
          </p>
          <div className="socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>

        <div>
          <h3>Enlaces rápidos</h3>
          <Link to="/">Inicio</Link>
          <Link to="/institucion">Institución</Link>
          <Link to="/especialidades">Especialidades</Link>
          <Link to="/profesionales">Profesionales</Link>
          <Link to="/contacto">Contacto</Link>
        </div>

        <div>
          <h3>Especialidades</h3>
          {specialties.slice(0, 5).map((item) => (
            <Link key={item.name} to="/especialidades">
              {item.name}
            </Link>
          ))}
        </div>

        <div>
          <h3>Contacto</h3>
          <p className="icon-line"><MapPin size={18} /> {contact.address}</p>
          <p className="icon-line"><Phone size={18} /> {contact.phoneFull}</p>
          <p className="icon-line"><Mail size={18} /> {contact.email}</p>
          <p className="icon-line"><Clock size={18} /> Lun a Vie 8:00 - 20:00, Sáb 9:00 - 13:00</p>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 Demo institucional desarrollada por Cauce Digital. Sitio modelo para instituciones de salud. Las imágenes, nombres y contenidos utilizados son únicamente con fines ilustrativos.
      </div>
    </footer>
  );
}
