import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Registro.css';

export function Registro() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEnviando(true);

    try {
      await signup(email, password);
      navigate('/');
    } catch (err) {
      console.error('Error en registro:', err.code);
      if (err.code === 'auth/email-already-in-use') {
        setError('Ese correo electrónico ya está registrado.');
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña debe tener al menos 6 caracteres.');
      } else {
        setError('No se pudo crear la cuenta. Verificá los datos.');
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="registro-contenedor">
      <form onSubmit={handleSubmit} className="registro-formulario">
        <h2 className="registro-titulo">Crea una cuenta.</h2>
        <p className="registro-subtitulo">Registrate en editorial Ab Initio para continuar.</p>

        <div className="registro-campo">
          <label htmlFor="email" className="registro-etiqueta">
            correo electrónico
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@correo.com"
            required
            className="registro-input"
          />
        </div>

        <div className="registro-campo">
          <label htmlFor="password" className="registro-etiqueta">
            contraseña (mín. 6 caracteres)
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            minLength={6}
            className="registro-input"
          />
        </div>

        {error && <p className="registro-error">{error}</p>}

        <button type="submit" disabled={enviando} className="registro-boton">
          {enviando ? 'Creando cuenta...' : 'Registrarme'}
        </button>

        <p className="registro-pie">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" className="registro-enlace">
            Iniciá sesión
          </Link>
        </p>
      </form>
    </div>
  );
}