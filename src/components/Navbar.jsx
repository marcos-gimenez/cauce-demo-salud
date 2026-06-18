import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import Button from './Button.jsx';
import { contact } from '../data/siteData.js';

const links = [
  { label: 'Inicio', path: '/' },
  { label: 'Institución', path: '/institucion' },
  { label: 'Especialidades', path: '/especialidades' },
  { label: 'Profesionales', path: '/profesionales' },
  { label: 'Contacto', path: '/contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">+</span>
          <span>
            <strong>Centro Médico</strong>
            <small>Integral</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Navegación principal">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-phone" href="tel:+5493413697253">
            <Phone size={17} />
            {contact.phone}
          </a>
          <Button size="sm" href={contact.whatsapp} target="_blank" rel="noreferrer">
            Solicitar turno
          </Button>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
          <Button href={contact.whatsapp} target="_blank" rel="noreferrer">
            Solicitar turno
          </Button>
        </div>
      )}
    </header>
  );
}
