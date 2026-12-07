import './ListadoProductos.css';

export function ListadoProductos({ productos, onEditar, onEliminar }) {
  if (productos.length === 0) {
    return <p className="listado-vacio">No hay productos cargados.</p>;
  }

  return (
    <ul className="listado-productos">
      {productos.map((producto) => (
        <li key={producto.id} className="listado-item">
          <div className="listado-info">
            <strong className="listado-titulo">{producto.titulo}</strong>
            <span className="listado-dato">ID: {producto.id}</span>
            <span className="listado-dato">
              ${Number(producto.precio).toLocaleString()}
            </span>
            <span className="listado-dato">Stock: {producto.stock ?? 0}</span>
            {producto.oferta && (
              <span className="listado-badge-oferta">OFERTA</span>
            )}
          </div>

          <div className="listado-acciones">
            <button
              type="button"
              onClick={() => onEditar(producto)}
              className="listado-btn-editar"
            >
              Editar
            </button>

            <button
              type="button"
              onClick={() => onEliminar(producto.id)}
              className="listado-btn-eliminar"
            >
              Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}