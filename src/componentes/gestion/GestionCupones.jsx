import { useEffect, useState } from 'react';
import {
  readCupones,
  crearCupon,
  eliminarCupon,
} from '../../services/cuponesService';
import './GestionCupones.css';

export function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState('');
  const [descuento, setDescuento] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarCupones = async () => {
      try {
        const datos = await readCupones();
        setCupones(datos);
      } catch (error) {
        console.error('Error al cargar cupones:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarCupones();
  }, []);

  const manejarCrear = async (e) => {
    e.preventDefault();

    const porcentaje = Number(descuento);
    if (!codigo.trim() || !Number.isFinite(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
      alert('Ingresá un código válido y un descuento entre 1% y 100%.');
      return;
    }

    try {
      const creado = await crearCupon({ codigo, descuento: porcentaje });
      if (!creado) {
        alert('Ya existe un cupón con ese código.');
        return;
      }

      setCupones((prev) => [...prev, creado]);
      setCodigo('');
      setDescuento('');
      alert('Cupón creado correctamente.');
    } catch (error) {
      console.error(error);
      alert('No se pudo crear el cupón.');
    }
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm(`¿Eliminar el cupón ${id}?`);
    if (!confirmar) return;

    try {
      await eliminarCupon(id);
      setCupones((prev) => prev.filter((c) => c.id !== id));
      alert('Cupón eliminado.');
    } catch (error) {
      console.error(error);
      alert('No se pudo eliminar el cupón.');
    }
  };

  return (
    <section className="cupones-seccion">
      <h2 className="cupones-titulo">Gestión de Cupones</h2>

      <form onSubmit={manejarCrear} className="cupones-formulario">
        <input
          type="text"
          placeholder="Código (ej: ABINITIO15)"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          required
          className="cupones-input"
        />
        <input
          type="number"
          placeholder="% Descuento (ej: 15)"
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
          min="1"
          max="100"
          required
          className="cupones-input-numero"
        />
        <button type="submit" className="cupones-btn-crear">
          Crear cupón
        </button>
      </form>

      {cargando ? (
        <p className="cupones-estado">Cargando cupones...</p>
      ) : cupones.length === 0 ? (
        <p className="cupones-vacio">No hay cupones cargados.</p>
      ) : (
        <ul className="cupones-lista">
          {cupones.map((cupon) => (
            <li key={cupon.id} className="cupones-item">
              <span className="cupones-info">
                <strong>{cupon.codigo}</strong> — {cupon.descuento}% de descuento
              </span>
              <button
                type="button"
                onClick={() => manejarEliminar(cupon.id)}
                className="cupones-btn-eliminar"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}