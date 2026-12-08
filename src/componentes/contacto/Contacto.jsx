import { useState } from 'react';
import './Contacto.css';

export function Contacto() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [provincia, setProvincia] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  const manejarBorrar = () => {
    setNombre('');
    setApellido('');
    setProvincia('');
    setEmail('');
    setMensaje('');
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !apellido.trim() || !email.trim() || !mensaje.trim()) return;

    setEnviado(true);
    manejarBorrar();
  };

  return (
    <section className="contacto-contenedor">
      <h2 className="contacto-titulo">
        Dejanos tu mensaje, <br />
        Nos contactaremos a la brevedad.
      </h2>

      {enviado ? (
        <div className="contacto-confirmacion">
          <h3 className="contacto-confirmacion-titulo">¡MENSAJE ENVIADO!</h3>
          <p className="contacto-confirmacion-texto">
            Gracias por escribirnos. Te responderemos a la brevedad.
          </p>
          <button
            type="button"
            onClick={() => setEnviado(false)}
            className="contacto-btn-enviar"
          >
            ENVIAR OTRO MENSAJE
          </button>
        </div>
      ) : (
        <form onSubmit={manejarEnvio} className="contacto-formulario">
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="NOMBRE"
            required
            className="contacto-cajon"
          />

          <input
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            placeholder="APELLIDO"
            required
            className="contacto-cajon"
          />

          <input
            type="text"
            value={provincia}
            onChange={(e) => setProvincia(e.target.value)}
            placeholder="PROVINCIA"
            required
            className="contacto-cajon"
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="MAIL"
            required
            className="contacto-cajon"
          />

          <textarea
            rows="5"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="ESCRIBÍ TU MENSAJE"
            required
            className="contacto-textarea"
          />

          <div className="contacto-fila-botones">
            <button type="submit" className="contacto-btn-enviar">
              ENVIAR
            </button>

            <button
              type="button"
              onClick={manejarBorrar}
              className="contacto-btn-borrar"
            >
              BORRAR
            </button>
          </div>
        </form>
      )}
    </section>
  );
}