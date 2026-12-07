import { Link } from 'react-router-dom';
import './AccesoDenegado.css';

export function AccesoDenegado() {
  return (
    <div className="acceso-denegado-contenedor">
      <div className="acceso-denegado-tarjeta">
        <h2 className="acceso-denegado-titulo">Acceso denegado</h2>
        <p className="acceso-denegado-mensaje">
          No tenés permisos de administrador para ingresar a esta sección.
        </p>
        <Link to="/" className="acceso-denegado-boton">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}