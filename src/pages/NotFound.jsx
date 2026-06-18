import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <h1>Página no encontrada</h1>
        <p>La sección que buscás no existe o fue movida.</p>
        <Button to="/">Volver al inicio</Button>
      </div>
    </section>
  );
}
