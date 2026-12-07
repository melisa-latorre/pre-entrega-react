import { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Navbar, Container, Nav, NavDropdown } from 'react-bootstrap';
import {
  FaSearch,
  FaTimes,
  FaShoppingCart,
  FaUserCircle,
  FaSignOutAlt,
  FaCog,
} from 'react-icons/fa';
import { CartContext } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './MenudeNavegacion.css';

export function MenudeNavegacion() {
  const { cantidadTotal, terminoBusqueda, setTerminoBusqueda } = useContext(CartContext);
  const { user, logout } = useAuth();
  const [expandido, setExpandido] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const cerrarMenu = () => setExpandido(false);

  const manejarCambio = (e) => {
    const valor = e.target.value;
    setTerminoBusqueda(valor);

    if (location.pathname !== '/productos') {
      navigate('/productos');
    }
  };

  const manejarSubmit = (e) => {
    e.preventDefault();
    cerrarMenu();
    navigate('/productos');
  };

  const limpiarBusqueda = () => {
    setTerminoBusqueda('');
  };

  const manejarLogout = async () => {
    try {
      await logout();
      cerrarMenu();
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <Navbar
      expand="lg"
      sticky="top"
      expanded={expandido}
      onToggle={(estado) => setExpandido(estado)}
      className="ab-navbar"
    >
      <Container className="ab-navbar-contenedor">
        {}
        <div className="ab-navbar-superior">
          <Navbar.Brand
            as={Link}
            to="/"
            onClick={() => {
              limpiarBusqueda();
              cerrarMenu();
            }}
            className="ab-navbar-marca"
          >
            <img
              src="/logo-ab-initio.jpg"
              alt="Isotipo Editorial Ab Initio"
              className="ab-navbar-logo"
            />
            <span className="ab-navbar-nombre">editorial Ab Initio</span>
          </Navbar.Brand>

          <form onSubmit={manejarSubmit} className="ab-navbar-buscador">
            <input
              type="text"
              placeholder="CÓDIGO CIVIL Y COMERCIAL, CONSTITUCIÓN NACIONAL..."
              value={terminoBusqueda}
              onChange={manejarCambio}
              className="ab-navbar-input"
              aria-label="Buscar libros en el catálogo"
            />
            {terminoBusqueda && (
              <button
                type="button"
                onClick={limpiarBusqueda}
                className="ab-navbar-limpiar"
                aria-label="Limpiar búsqueda"
              >
                <FaTimes size={14} />
              </button>
            )}
            <button
              type="submit"
              className="ab-navbar-btn-buscar"
              aria-label="Buscar"
            >
              <FaSearch size={15} />
            </button>
          </form>

          <div className="ab-navbar-acciones">
            {user ? (
              <div className="ab-navbar-sesion">
                <span className="ab-navbar-usuario" title={user.email}>
                  <FaUserCircle size={17} />
                  <span className="ab-navbar-usuario-texto">{user.email}</span>
                </span>
                <button
                  type="button"
                  onClick={manejarLogout}
                  className="ab-navbar-btn-salir"
                  title="CERRAR SESIÓN"
                >
                  <FaSignOutAlt size={14} />
                  <span>SALIR</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={cerrarMenu}
                className="ab-nav-login"
              >
                <FaUserCircle size={18} />
                <span>INGRESAR</span>
              </Link>
            )}

            <Link
              to="/carrito"
              onClick={cerrarMenu}
              className="ab-nav-carrito"
              aria-label="Carrito de compras"
              title="CARRITO DE COMPRAS"
            >
              <FaShoppingCart size={22} />
              {cantidadTotal > 0 && (
                <span className="ab-navbar-contador">{cantidadTotal}</span>
              )}
            </Link>

            <Navbar.Toggle
              aria-controls="ab-navbar-collapse"
              className="ab-navbar-toggle"
            />
          </div>
        </div>

        {}
        <Navbar.Collapse id="ab-navbar-collapse" className="ab-navbar-inferior">
          <Nav className="ab-navbar-links">
            <Nav.Link
              as={Link}
              to="/"
              onClick={() => {
                limpiarBusqueda();
                cerrarMenu();
              }}
              className="ab-nav-link"
            >
              INICIO
            </Nav.Link>

            <NavDropdown
              title="TIENDA"
              id="nav-dropdown-tienda"
              className="ab-nav-dropdown"
            >
              <NavDropdown.Item
                as={Link}
                to="/productos"
                onClick={() => {
                  limpiarBusqueda();
                  cerrarMenu();
                }}
                className="ab-dropdown-item"
              >
                TODOS LOS PRODUCTOS
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item
                as={Link}
                to="/categoria/codigos"
                onClick={() => {
                  limpiarBusqueda();
                  cerrarMenu();
                }}
                className="ab-dropdown-item"
              >
                CÓDIGOS
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to="/categoria/constituciones"
                onClick={() => {
                  limpiarBusqueda();
                  cerrarMenu();
                }}
                className="ab-dropdown-item"
              >
                CONSTITUCIONES
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to="/categoria/doctrina"
                onClick={() => {
                  limpiarBusqueda();
                  cerrarMenu();
                }}
                className="ab-dropdown-item"
              >
                DOCTRINA
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to="/categoria/jurisprudencia"
                onClick={() => {
                  limpiarBusqueda();
                  cerrarMenu();
                }}
                className="ab-dropdown-item"
              >
                JURISPRUDENCIA
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link
              as={Link}
              to="/nosotros"
              onClick={cerrarMenu}
              className="ab-nav-link"
            >
              NOSOTROS
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/contacto"
              onClick={cerrarMenu}
              className="ab-nav-link"
            >
              CONTACTO
            </Nav.Link>

            {user?.rol === 'admin' && (
              <Nav.Link
                as={Link}
                to="/gestion"
                onClick={cerrarMenu}
                className="ab-nav-link ab-nav-admin"
              >
                <FaCog size={14} />
                <span>ADMINISTRACIÓN</span>
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}