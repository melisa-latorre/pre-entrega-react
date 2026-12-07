import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './ProtectedRoute.css';
import { Spinner } from '../spinner/Spinner';

export function ProtectedRoute({ children, rolesPermitidos = [] }) {
  const { user, loading } = useAuth();


  if (loading) {
  return <Spinner mensaje="Verificando sesión..." />;
}

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(user.rol)) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return children;
}