import './Spinner.css';

export function Spinner({ mensaje = 'Cargando...' }) {
  return (
    <div className="spinner-contenedor" role="status" aria-live="polite">
      <div className="spinner-circulo" />
      {mensaje && <p className="spinner-texto">{mensaje}</p>}
    </div>
  );
}