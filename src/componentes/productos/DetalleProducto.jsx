import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { CartContext } from '../../context/CartContext';
import './DetalleProducto.css';
import { Spinner } from '../spinner/Spinner';
import { Helmet } from 'react-helmet-async';

export function DetalleProducto() {
  const { id } = useParams();
  const { agregarAlCarrito } = useContext(CartContext);
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        const docRef = doc(db, 'productos', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        } else {
          setProducto(null);
        }
      } catch (error) {
        console.error('Error al cargar el detalle desde Firebase:', error);
      } finally {
        setCargando(false);
      }
    };

    obtenerProducto();
  }, [id]);

  if (cargando) {
  return <Spinner mensaje="Cargando detalle del producto..." />;
}

  if (!producto) {
    return (
      <div className="detalle-no-encontrado">
        <h2 className="detalle-no-encontrado-titulo">
          No encontramos ese código en el catálogo
        </h2>
        <Link to="/productos" className="detalle-volver">
          VOLVER A LA TIENDA
        </Link>
      </div>
    );
  }

  const sinStock =
    producto.stock !== undefined && Number(producto.stock) <= 0;

  const manejarAgregar = () => {
    if (sinStock) return;
    agregarAlCarrito(producto);
    setAgregado(true);

    setTimeout(() => {
      setAgregado(false);
    }, 1800);
  };

  const claseBoton = sinStock
    ? 'detalle-boton detalle-boton-sin-stock'
    : agregado
      ? 'detalle-boton detalle-boton-agregado'
      : 'detalle-boton';

  return (
    <div className="detalle-contenedor">
      <Helmet>
        <title>{`${producto.titulo} | Editorial Ab Initio`}</title>
        <meta
          name="description"
          content={producto.descripcion || `Conseguí ${producto.titulo} en Editorial Ab Initio.`}
        />
      </Helmet>
      <Link to="/productos" className="detalle-volver">
        VOLVER A LA TIENDA
      </Link>

      <div className="detalle-ficha">
        <img
          src={producto.imagen}
          alt={producto.titulo}
          className="detalle-imagen"
        />

        <div className="detalle-info">
          {sinStock && (
            <span className="detalle-etiqueta-sin-stock">SIN STOCK</span>
          )}
          <h2 className="detalle-titulo">{producto.titulo}</h2>
          <p className="detalle-precio">
            ${Number(producto.precio).toLocaleString()}
          </p>
          {!sinStock && producto.stock !== undefined && (
            <p className="detalle-stock">
              Stock disponible: {producto.stock} unidades
            </p>
          )}
          <p className="detalle-descripcion">{producto.descripcion}</p>

          <button
            disabled={sinStock}
            className={claseBoton}
            onClick={manejarAgregar}
          >
            {sinStock ? 'SIN STOCK' : agregado ? '¡AGREGADO!' : 'AGREGAR AL CARRITO'}
          </button>
        </div>
      </div>
    </div>
  );
}