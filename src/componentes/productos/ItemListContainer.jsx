import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Pagination } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { CartContext } from '../../context/CartContext';
import { Item } from './Item';
import { Spinner } from '../spinner/Spinner';
import './ItemListContainer.css';

const PRODUCTOS_POR_PAGINA = 6;

const normalizarTexto = (str) =>
  String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const titulosCategorias = {
  codigos: 'Códigos',
  constituciones: 'Constituciones',
  doctrina: 'Doctrina',
  jurisprudencia: 'Jurisprudencia',
};

export function ItemListContainer({ soloOfertas = false, titulo }) {
  const { categoria } = useParams();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [paginaActual, setPaginaActual] = useState(1);
  const { terminoBusqueda, setTerminoBusqueda } = useContext(CartContext);

  useEffect(() => {
    const obtenerProductos = async () => {
      setCargando(true);
      setError(null);
      try {
        const productosRef = collection(db, 'productos');
        const consulta = soloOfertas
          ? query(productosRef, where('oferta', '==', true))
          : productosRef;

        const snapshot = await getDocs(consulta);
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProductos(lista);
      } catch (err) {
        console.error('Error al cargar productos desde Firebase:', err);
        setError('No pudimos cargar el catálogo en este momento. Intentá nuevamente.');
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, [soloOfertas]);

  // Volver a la página 1 cuando cambia la búsqueda o la categoría
  useEffect(() => {
    setPaginaActual(1);
  }, [terminoBusqueda, categoria, soloOfertas]);

  const texto = normalizarTexto(terminoBusqueda);
  const categoriaNormalizada = normalizarTexto(categoria);

  const productosFiltrados = productos.filter((prod) => {
    const coincideCategoria =
      !categoriaNormalizada ||
      normalizarTexto(prod.categoria) === categoriaNormalizada;

    const coincideBusqueda =
      soloOfertas ||
      !texto ||
      [prod.titulo, prod.categoria, prod.autor, prod.descripcion]
        .filter(Boolean)
        .some((campo) => normalizarTexto(campo).includes(texto));

    return coincideCategoria && coincideBusqueda;
  });

  // Cálculo de paginación (solo en catálogo completo o por categoría)
  const totalPaginas = Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA);
  const paginaSegura = Math.min(paginaActual, Math.max(totalPaginas, 1));
  const indicePrimero = (paginaSegura - 1) * PRODUCTOS_POR_PAGINA;
  const indiceUltimo = indicePrimero + PRODUCTOS_POR_PAGINA;

  const productosVisibles = soloOfertas
    ? productosFiltrados
    : productosFiltrados.slice(indicePrimero, indiceUltimo);

  const cambiarPagina = (numeroPagina) => {
    setPaginaActual(numeroPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (cargando) {
    return <Spinner mensaje="¡Aguarde un instante mientras cargamos el catálogo!" />;
  }

  if (error) {
    return (
      <p className="catalogo-estado catalogo-estado-error">
        {error}
      </p>
    );
  }

  const tituloCategoria = categoria
    ? titulosCategorias[categoriaNormalizada] || categoria
    : null;

  const tituloSeo = tituloCategoria
    ? `${tituloCategoria} | Editorial Ab Initio`
    : 'Catálogo Jurídico | Editorial Ab Initio';

  return (
    <Container className="catalogo-contenedor">
      {!soloOfertas && (
        <Helmet>
          <title>{tituloSeo}</title>
          <meta
            name="description"
            content={`Explorá nuestro catálogo de ${tituloCategoria || 'libros jurídicos, códigos y doctrina'} en Editorial Ab Initio.`}
          />
        </Helmet>
      )}

      {soloOfertas && (
        <div className="catalogo-encabezado">
        </div>
      )}

      {!soloOfertas && tituloCategoria && (
        <div className="catalogo-encabezado">
          <h2 className="catalogo-titulo-ofertas">{tituloCategoria}</h2>
        </div>
      )}

      {productosFiltrados.length === 0 ? (
        <div className="catalogo-sin-resultados">
          <p>No encontramos ejemplares que coincidan con tu búsqueda.</p>
          <Link
            to="/productos"
            onClick={() => setTerminoBusqueda('')}
            className="catalogo-btn-limpiar"
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            VER TODO EL CATÁLOGO
          </Link>
        </div>
      ) : (
        <>
          <Row className="g-4">
            {productosVisibles.map((producto) => (
              <Col
                key={producto.id}
                xs={12}
                sm={6}
                md={4}
                className="d-flex"
              >
                <Item producto={producto} />
              </Col>
            ))}
          </Row>

          {!soloOfertas && totalPaginas > 1 && (
            <div className="catalogo-paginacion-contenedor">
              <p className="catalogo-paginacion-info">
                Mostrando {indicePrimero + 1}–
                {Math.min(indiceUltimo, productosFiltrados.length)} de{' '}
                {productosFiltrados.length} productos.
              </p>

              <Pagination className="ab-paginacion mb-0">
                <Pagination.Prev
                  onClick={() => cambiarPagina(paginaSegura - 1)}
                  disabled={paginaSegura === 1}
                />

                {Array.from({ length: totalPaginas }, (_, idx) => {
                  const numero = idx + 1;
                  return (
                    <Pagination.Item
                      key={numero}
                      active={numero === paginaSegura}
                      onClick={() => cambiarPagina(numero)}
                    >
                      {numero}
                    </Pagination.Item>
                  );
                })}

                <Pagination.Next
                  onClick={() => cambiarPagina(paginaSegura + 1)}
                  disabled={paginaSegura === totalPaginas}
                />
              </Pagination>
            </div>
          )}
        </>
      )}
    </Container>
  );
}