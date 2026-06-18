import {
  Activity,
  Award,
  Baby,
  Bone,
  Brain,
  CheckCircle2,
  Clock,
  Droplet,
  Ear,
  Eye,
  Heart,
  Microscope,
  Pill,
  Scissors,
  Shield,
  Siren,
  Smile,
  Stethoscope,
  UserRound,
  Users,
} from 'lucide-react';

export const contact = {
  phone: '341 369 7253',
  phoneFull: '341 369 7253',
  mobile: '+54 9 341 369 7253',
  whatsapp:
    'https://wa.me/5493413697253?text=Hola%20Cauce%20Digital%2C%20quiero%20consultar%20por%20el%20sitio%20web%20modelo%20para%20instituciones%20de%20salud.',
  email: 'digitalcauce@gmail.com',
  address: 'Fray Luis Beltrán, Santa Fe',
};

export const images = {
  hero:
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85',
  institution:
    'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=85',
  waitingRoom:
    'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=1400&q=85',
  diagnostic:
    'https://images.unsplash.com/photo-1581093458791-9f3c3900df7b?auto=format&fit=crop&w=1400&q=85',
};

export const features = [
  {
    icon: Award,
    title: '+25 años de experiencia',
    description: 'Brindando atención médica integral a familias e instituciones.',
  },
  {
    icon: Users,
    title: '+50 profesionales',
    description: 'Equipo multidisciplinario con formación continua.',
  },
  {
    icon: Clock,
    title: 'Guardia 24/7',
    description: 'Atención inmediata y turnos programados todos los días.',
  },
  {
    icon: Shield,
    title: 'Tecnología avanzada',
    description: 'Diagnóstico, seguimiento y gestión con equipamiento moderno.',
  },
];

export const specialties = [
  {
    icon: Heart,
    name: 'Cardiología',
    description:
      'Diagnóstico y tratamiento de enfermedades cardiovasculares con estudios especializados.',
    services: ['Consulta cardiológica', 'Ecocardiograma', 'Holter', 'Ergometría'],
  },
  {
    icon: Baby,
    name: 'Pediatría',
    description:
      'Atención integral para niños desde el nacimiento hasta la adolescencia.',
    services: ['Control de niño sano', 'Vacunación', 'Urgencias pediátricas', 'Desarrollo infantil'],
  },
  {
    icon: Stethoscope,
    name: 'Clínica médica',
    description:
      'Medicina general del adulto, prevención, diagnóstico y seguimiento de patologías crónicas.',
    services: ['Consulta general', 'Chequeos preventivos', 'Control de crónicos', 'Certificados'],
  },
  {
    icon: Brain,
    name: 'Neurología',
    description:
      'Evaluación y tratamiento de trastornos del sistema nervioso, cefaleas y ACV.',
    services: ['Consulta neurológica', 'Electroencefalograma', 'Evaluación cognitiva', 'Cefaleas'],
  },
  {
    icon: Eye,
    name: 'Oftalmología',
    description:
      'Salud visual completa, control de visión, diagnóstico y tratamiento ocular.',
    services: ['Examen visual', 'Fondo de ojo', 'Receta de anteojos', 'Cataratas'],
  },
  {
    icon: Bone,
    name: 'Traumatología',
    description:
      'Tratamiento de lesiones músculo-esqueléticas, fracturas, esguinces y rehabilitación.',
    services: ['Consulta traumatológica', 'Infiltraciones', 'Cirugía ortopédica', 'Rehabilitación'],
  },
  {
    icon: UserRound,
    name: 'Ginecología',
    description:
      'Atención integral de la salud femenina, controles, embarazo y menopausia.',
    services: ['Control ginecológico', 'PAP', 'Ecografía', 'Control de embarazo'],
  },
  {
    icon: Droplet,
    name: 'Dermatología',
    description:
      'Cuidado de piel, cabello y uñas, patologías dermatológicas y procedimientos estéticos.',
    services: ['Consulta dermatológica', 'Mapeo de lunares', 'Acné', 'Estética médica'],
  },
  {
    icon: Microscope,
    name: 'Endocrinología',
    description:
      'Tratamiento de trastornos hormonales, diabetes, tiroides y metabolismo.',
    services: ['Diabetes', 'Tiroides', 'Obesidad', 'Trastornos hormonales'],
  },
  {
    icon: Activity,
    name: 'Gastroenterología',
    description:
      'Diagnóstico y tratamiento de enfermedades del sistema digestivo.',
    services: ['Consulta gastroenterológica', 'Endoscopía', 'Colonoscopía', 'Reflujo'],
  },
  {
    icon: Ear,
    name: 'Otorrinolaringología',
    description:
      'Especialistas en oído, nariz y garganta para adultos y niños.',
    services: ['Consulta ORL', 'Audiometría', 'Rinoscopia', 'Cirugía ORL'],
  },
  {
    icon: Pill,
    name: 'Psiquiatría',
    description:
      'Salud mental integral con diagnóstico, acompañamiento y seguimiento profesional.',
    services: ['Consulta psiquiátrica', 'Psicofarmacología', 'Seguimiento', 'Evaluación'],
  },
  {
    icon: Smile,
    name: 'Odontología',
    description:
      'Odontología general, estética, prevención y tratamientos especializados.',
    services: ['Consulta odontológica', 'Limpieza dental', 'Empastes', 'Blanqueamiento'],
  },
  {
    icon: Users,
    name: 'Kinesiología',
    description:
      'Rehabilitación física, fisioterapia, recuperación funcional y tratamiento del dolor.',
    services: ['Rehabilitación', 'Respiratoria', 'Dolor', 'Fisioterapia'],
  },
  {
    icon: Scissors,
    name: 'Cirugía general',
    description:
      'Cirugías programadas, urgencias y procedimientos ambulatorios.',
    services: ['Consulta quirúrgica', 'Laparoscopía', 'Hernia', 'Vesícula'],
  },
  {
    icon: Siren,
    name: 'Emergencias',
    description:
      'Guardia médica permanente para urgencias y emergencias con equipo especializado.',
    services: ['Guardia 24hs', 'Atención inmediata', 'Estabilización', 'Derivación'],
  },
];

export const professionals = [
  {
    name: 'Dra. María González',
    specialty: 'Cardiología',
    title: 'Jefa del Servicio de Cardiología',
    description:
      'Especialista en cardiología clínica, ecocardiografía e insuficiencia cardíaca.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85',
    schedule: 'Lun, Mié, Vie 14:00 - 18:00',
  },
  {
    name: 'Dr. Carlos Ruiz',
    specialty: 'Pediatría',
    title: 'Pediatra general',
    description:
      'Especializado en control de niño sano, vacunación y enfermedades prevalentes.',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85',
    schedule: 'Mar, Jue 9:00 - 13:00',
  },
  {
    name: 'Dra. Ana Martínez',
    specialty: 'Traumatología',
    title: 'Traumatóloga y cirujana ortopédica',
    description:
      'Experiencia en cirugía de columna, artroscopía y lesiones deportivas.',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85',
    schedule: 'Lun, Mié 16:00 - 20:00',
  },
  {
    name: 'Dr. Roberto Fernández',
    specialty: 'Ginecología',
    title: 'Ginecólogo y obstetra',
    description:
      'Medicina reproductiva, controles preventivos y embarazo de alto riesgo.',
    image:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=85',
    schedule: 'Mar, Jue, Vie 10:00 - 14:00',
  },
  {
    name: 'Dra. Laura Sánchez',
    specialty: 'Neurología',
    title: 'Neuróloga clínica',
    description:
      'Manejo de cefaleas, epilepsia, trastornos del movimiento y neurovascular.',
    image:
      'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&q=85',
    schedule: 'Lun, Mié 15:00 - 19:00',
  },
  {
    name: 'Dr. Jorge Díaz',
    specialty: 'Dermatología',
    title: 'Dermatólogo',
    description:
      'Dermatología clínica, quirúrgica y estética con enfoque preventivo.',
    image:
      'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=900&q=85',
    schedule: 'Mar, Vie 14:00 - 18:00',
  },
  {
    name: 'Dra. Patricia López',
    specialty: 'Cardiología',
    title: 'Cardióloga',
    description:
      'Prevención cardiovascular, rehabilitación cardíaca y chequeos integrales.',
    image:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=85',
    schedule: 'Lun, Jue 9:00 - 13:00',
  },
  {
    name: 'Dr. Miguel Torres',
    specialty: 'Pediatría',
    title: 'Pediatra neonatólogo',
    description:
      'Atención de recién nacidos, lactantes y seguimiento del desarrollo.',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85',
    schedule: 'Lun, Mié, Vie 10:00 - 14:00',
  },
  {
    name: 'Dra. Claudia Romero',
    specialty: 'Traumatología',
    title: 'Traumatóloga',
    description:
      'Traumatología general, medicina del deporte y recuperación funcional.',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85',
    schedule: 'Mar, Jue 15:00 - 19:00',
  },
];

export const values = [
  {
    icon: Heart,
    title: 'Empatía y calidez',
    description: 'Tratamos a cada paciente con respeto, escucha y cercanía.',
  },
  {
    icon: Award,
    title: 'Excelencia profesional',
    description: 'Actualización permanente, protocolos claros y tecnología.',
  },
  {
    icon: Users,
    title: 'Trabajo en equipo',
    description: 'Mirada multidisciplinaria para una atención integral.',
  },
  {
    icon: CheckCircle2,
    title: 'Compromiso',
    description: 'Dedicados a mejorar la calidad de vida de la comunidad.',
  },
];

export const timeline = [
  { year: '2001', event: 'Fundación del Centro Médico Integral' },
  { year: '2005', event: 'Inauguración del área de diagnóstico por imágenes' },
  { year: '2010', event: 'Ampliación de especialidades y consultorios' },
  { year: '2015', event: 'Incorporación de tecnología de vanguardia' },
  { year: '2020', event: 'Implementación de telemedicina y turnos digitales' },
  { year: '2026', event: 'Más de 25 años al servicio de la comunidad' },
];

export const testimonials = [
  {
    name: 'Laura Fernández',
    text: 'Excelente atención y profesionalismo. Me sentí cuidada en todo momento.',
  },
  {
    name: 'Roberto Díaz',
    text: 'Instalaciones modernas, turnos ordenados y un trato muy humano.',
  },
  {
    name: 'Patricia López',
    text: 'Los médicos se toman el tiempo necesario para escuchar y explicar.',
  },
];
