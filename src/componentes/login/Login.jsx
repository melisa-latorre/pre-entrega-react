import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEnviando(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      console.error('Error en login:', err.code);
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/user-not-found' ||
        err.code === 'auth/wrong-password'
      ) {
        setError('Correo electrónico o contraseña incorrectos.');
      } else {
        setError('No se pudo iniciar sesión. Intentá nuevamente.');
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="login-contenedor">
      <form onSubmit={handleSubmit} className="login-formulario">
        <h2 className="login-titulo">Iniciar sesión.</h2>
        <p className="login-subtitulo">Ingresá a tu cuenta de editorial Ab Initio</p>

        <div className="login-campo">
          <label htmlFor="email" className="login-etiqueta">
            correo electrónico
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@correo.com"
            required
            className="login-input"
          />
        </div>

        <div className="login-campo">
          <label htmlFor="password" className="login-etiqueta">
            contraseña
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="login-input"
          />
        </div>

        {error && <p className="login-error">{error}</p>}

        <button type="submit" disabled={enviando} className="login-boton">
          {enviando ? 'Ingresando...' : 'Ingresar'}
        </button>

        <p className="login-pie">
          ¿No tenés cuenta?{' '}
          <Link to="/registro" className="login-enlace">
            Registrate aquí
          </Link>
        </p>
      </form>
    </div>
  );
}