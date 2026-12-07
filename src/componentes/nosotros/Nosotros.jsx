import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import './Nosotros.css';
import { Spinner } from '../spinner/Spinner';

export function Nosotros() {
  const [equipo, setEquipo] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerEquipo = async () => {
      try {
        const equipoRef = collection(db, 'equipo');
        const snapshot = await getDocs(equipoRef);
        const lista = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (Number(a.orden) || 99) - (Number(b.orden) || 99));
        setEquipo(lista);
      } catch (err) {
        console.error('Error al cargar el equipo desde Firestore:', err);
        setError('No pudimos cargar la información del equipo en este momento.');
      } finally {
        setCargando(false);
      }
    };

    obtenerEquipo();
  }, []);

  return (
    <div className="nosotros-contenedor">
      <section className="nosotros-presentacion">
        <h1 className="nosotros-titulo">Sobre Editorial Ab Initio</h1>
        <p className="nosotros-parrafo">
          Nacimos con el propósito de acercar bibliografía jurídica rigurosa, actualizada y accesible a estudiantes de grado, posgrado y profesionales del derecho en todo el país.
        </p>
        <p className="nosotros-parrafo">
          Cada edición es revisada bajo estrictos criterios doctrinarios y normativos para acompañar el estudio universitario y el ejercicio cotidiano de la profesión.
        </p>
      </section>

      <section className="nosotros-equipo">
        <h2 className="nosotros-subtitulo">Las personas detrás de Editorial Ab Initio</h2>

        {cargando && <Spinner mensaje="Cargando integrantes..." />}
        {error && (
          <p className="nosotros-mensaje nosotros-mensaje-error">{error}</p>
        )}

        {!cargando && !error && (
          <div className="nosotros-grilla">
            {equipo.map((persona) => {
              const descripcion =
                persona.descripcion ||
                persona['descripción'] ||
                persona.bio ||
                persona.resumen ||
                '';

              const iniciales = persona.nombre
                ? persona.nombre
                    .split(' ')
                    .filter((p) => p.length > 3)
                    .slice(0, 2)
                    .map((p) => p[0])
                    .join('')
                : 'AI';

              return (
                <article key={persona.id} className="nosotros-tarjeta">
                  <div className="nosotros-avatar">{iniciales}</div>
                  <h3 className="nosotros-nombre">{persona.nombre}</h3>
                  <span className="nosotros-rol">{persona.rol}</span>
                  {descripcion && (
                    <p className="nosotros-descripcion">{descripcion}</p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}