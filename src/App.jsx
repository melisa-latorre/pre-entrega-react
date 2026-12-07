import { Routes, Route, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Layout } from './componentes/layout/Layout';
import { ItemListContainer } from './componentes/productos/ItemListContainer';
import FormularioContainer from './componentes/formulario/FormularioContainer';
import { CartProvider } from './context/CartContext';
import { DetalleProducto } from './componentes/productos/DetalleProducto';
import { Contacto } from './componentes/contacto/Contacto';
import { Carrito } from './componentes/carrito/Carrito';
import { Nosotros } from './componentes/nosotros/Nosotros';
import { Login } from './componentes/login/Login';
import { Registro } from './componentes/registro/Registro';
import { ProtectedRoute } from './componentes/protectedRoute/ProtectedRoute';
import { AccesoDenegado } from './componentes/accesoDenegado/AccesoDenegado';
import { Gestion } from './componentes/gestion/Gestion';
import './App.css';

function Inicio() {
  return (
    <div>
      <Helmet>
        <title>editorial Ab Initio </title>
        <meta
          name="description"
          content="Códigos comentados, constituciones, jurisprudencia y doctrina actualizada para estudiantes y profesionales del derecho."
        />
      </Helmet>

      <section className="inicio-encabezado">
        <h1 className="inicio-titulo">editorial Ab Initio</h1>
        <p className="inicio-subtitulo">
          Códigos comentados, constituciones, jurisprudencia y doctrina actualizada para estudiantes y profesionales del derecho.
        </p>
      </section>

      <section className="inicio-ofertas">
        <ItemListContainer
          soloOfertas={true}
        />

        <div className="inicio-boton-contenedor">
          <Link to="/productos" className="inicio-boton-catalogo">
            VER TODO EL CATÁLOGO
          </Link>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="productos" element={<ItemListContainer />} />
          <Route path="categoria/:categoria" element={<ItemListContainer />} />
          <Route path="producto/:id" element={<DetalleProducto />} />
          <Route path="carrito" element={<Carrito />} />
          <Route
            path="agregar"
            element={
              <ProtectedRoute rolesPermitidos={['admin']}>
                <FormularioContainer />
              </ProtectedRoute>
            }
          />
          <Route path="contacto" element={<Contacto />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="login" element={<Login />} />
          <Route path="registro" element={<Registro />} />
          <Route path="acceso-denegado" element={<AccesoDenegado />} />
          <Route
            path="gestion"
            element={
              <ProtectedRoute rolesPermitidos={['admin']}>
                <Gestion />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </CartProvider>
  );
}

export default App;