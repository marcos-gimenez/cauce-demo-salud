import { useState } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import WhatsAppLogo from '../components/WhatsAppLogo.jsx';
import { contact } from '../data/siteData.js';
import { PageHero } from './About.jsx';

const contactCards = [
  { icon: MapPin, title: 'Dirección', text: contact.address },
  { icon: Phone, title: 'Teléfono', text: `${contact.phoneFull}\n${contact.mobile}` },
  { icon: Mail, title: 'Email', text: contact.email },
  { icon: Clock, title: 'Horarios', text: 'Lunes a viernes: 8:00 - 20:00\nSábados: 9:00 - 13:00\nGuardia 24/7' },
];

const faqs = [
  {
    question: '¿Cómo puedo solicitar un turno?',
    answer:
      'Podés solicitar turnos por teléfono, WhatsApp, formulario de contacto o personalmente en recepción.',
  },
  {
    question: '¿Trabajan con obras sociales?',
    answer:
      'Sí, este modelo contempla una sección para listar obras sociales y prepagas habilitadas.',
  },
  {
    question: '¿Tienen atención de urgencias?',
    answer: 'Sí, la guardia médica funciona las 24 horas, todos los días.',
  },
  {
    question: '¿Necesito orden médica para estudios?',
    answer:
      'Para la mayoría de los estudios se requiere orden médica. El equipo puede orientar cada caso.',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Mensaje enviado correctamente. Nos contactaremos a la brevedad.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <>
      <PageHero
        title="Contacto"
        text="Estamos para ayudarte con consultas, turnos y derivaciones."
      />
      <section className="section">
        <div className="container contact-card-grid">
          {contactCards.map((item) => (
            <Card key={item.title} className="contact-card">
              <span className="icon-box">
                <item.icon />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Card>
          ))}
        </div>

        <div className="container">
          <Card className="whatsapp-banner">
            <span className="icon-box whatsapp"><WhatsAppLogo /></span>
            <div>
              <h2>Contactá a Cauce Digital por WhatsApp</h2>
              <p>Consultá por este sitio modelo o por una propuesta para tu institución.</p>
            </div>
            <Button href={contact.whatsapp} target="_blank" rel="noreferrer">
              Chatear ahora
            </Button>
          </Card>
        </div>
      </section>

      <section className="section no-top">
        <div className="container contact-layout">
          <div>
            <h2>Envianos un mensaje</h2>
            <Card>
              <form className="contact-form" onSubmit={handleSubmit}>
                <Field label="Nombre completo" name="name" value={formData.name} onChange={handleChange} placeholder="Ej: Juan Pérez" />
                <Field label="Email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="tu@email.com" />
                <Field label="Teléfono" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="11 1234-5678" />
                <Field label="Asunto" name="subject" value={formData.subject} onChange={handleChange} placeholder="Ej: Solicitud de turno" />
                <label>
                  Mensaje
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Escribí tu mensaje..."
                    rows="5"
                    required
                  />
                </label>
                <Button type="submit" size="lg">Enviar mensaje</Button>
              </form>
            </Card>
          </div>
          <div>
            <h2>Cómo llegar</h2>
            <div className="map-frame">
              <iframe
                src="https://www.google.com/maps?q=Fray%20Luis%20Beltr%C3%A1n%2C%20Santa%20Fe%2C%20Argentina&output=embed"
                title="Mapa de ubicación"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <Card className="transport-card">
              <h3>Zona de atención</h3>
              <p><strong>Localidad:</strong> Fray Luis Beltrán, Santa Fe.</p>
              <p><strong>Cobertura:</strong> región del Cordón Industrial y alrededores.</p>
              <p><strong>Modalidad:</strong> contacto comercial por WhatsApp o email.</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container narrow">
          <h2 className="faq-title">Preguntas frecuentes</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <Card key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, ...props }) {
  return (
    <label>
      {label}
      <input required {...props} />
    </label>
  );
}
