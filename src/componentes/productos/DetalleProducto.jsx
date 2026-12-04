import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

export function DetalleProducto() {
  const { id } = useParams();
  const { agregarAlCarrito } = useContext(CartContext);
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('/productos.json')
      .then((respuesta) => respuesta.json())
      .then((datos) => {

        const encontrado = datos.find((item) => String(item.id) === id);
        setProducto(encontrado);
      })
      .catch((error) => console.error('Error al cargar el detalle:', error))
      .finally(() => {
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return <p style={{ textAlign: 'center', padding: '3rem' }}>Cargando detalle del producto...</p>;
  }

  if (!producto) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>No encontramos ese código en el catálogo</h2>
        <Link to="/productos" style={estilos.volver}>← Volver a la tienda</Link>
      </div>
    );
  }

  return (
    <div style={estilos.contenedor}>
      <Link to="/productos" style={estilos.volver}>← Volver a la tienda</Link>

      <div style={estilos.ficha}>
        <img src={producto.imagen} alt={producto.titulo} style={estilos.imagen} />
        
        <div style={estilos.info}>
          <h2 style={estilos.titulo}>{producto.titulo}</h2>
          <p style={estilos.precio}>${producto.precio.toLocaleString()}</p>
          <p style={estilos.descripcion}>{producto.descripcion}</p>

          <button 
            style={estilos.boton} 
            onClick={() => agregarAlCarrito(producto)}
          >
            AGREGAR AL CARRITO
          </button>
        </div>
      </div>
    </div>
  );
}

const estilos = {
  contenedor: { maxWidth: '900px', margin: '0 auto', padding: '2rem 1rem' },
  volver: { display: 'inline-block', marginBottom: '1.5rem', color: 'var(--color-primario)', textDecoration: 'none', fontWeight: 'bold' },
  ficha: { display: 'flex', flexWrap: 'wrap', gap: '2.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-borde)', alignItems: 'center' },
  imagen: { width: '320px', maxWidth: '100%', height: '380px', objectFit: 'cover', borderRadius: '6px' },
  info: { flex: 1, minWidth: '260px', display: 'flex', flexDirection: 'column', gap: '1rem' },
  titulo: { color: 'var(--color-primario)', margin: 0, fontSize: '1.8rem' },
  precio: { color: 'var(--color-acento)', fontSize: '1.6rem', fontWeight: 'bold', margin: 0 },
  descripcion: { color: '#444', lineHeight: '1.6', fontSize: '1rem' },
  boton: { backgroundColor: 'var(--color-primario)', color: 'white', border: 'none', padding: '14px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', marginTop: '1rem' }
};