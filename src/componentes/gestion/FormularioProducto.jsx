import './FormularioProducto.css';

export function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  modoEdicion = false,
  onCancelar,
}) {
  return (
    <form onSubmit={manejarEnvio} className="form-producto">
      <h3 className="form-producto-subtitulo">
        {modoEdicion ? 'Editar libro' : 'Agregar nuevo libro'}
      </h3>

      <div className="form-producto-fila">
        <div className="form-producto-campo">
          <label htmlFor="id" className="form-producto-etiqueta">
            ID del documento *
          </label>
          <input
            id="id"
            type="text"
            name="id"
            placeholder="ej: codigo-civil-2026"
            value={datosForm.id}
            onChange={manejarCambio}
            disabled={modoEdicion}
            required
            className="form-producto-input"
          />
        </div>

        <div className="form-producto-campo">
          <label htmlFor="titulo" className="form-producto-etiqueta">
            Título *
          </label>
          <input
            id="titulo"
            type="text"
            name="titulo"
            placeholder="Código Civil y Comercial..."
            value={datosForm.titulo}
            onChange={manejarCambio}
            required
            className="form-producto-input"
          />
        </div>
      </div>

      <div className="form-producto-fila">
        <div className="form-producto-campo">
          <label htmlFor="autor" className="form-producto-etiqueta">
            Autor / Editorial
          </label>
          <input
            id="autor"
            type="text"
            name="autor"
            placeholder="Editorial Ab Initio"
            value={datosForm.autor}
            onChange={manejarCambio}
            className="form-producto-input"
          />
        </div>

        <div className="form-producto-campo">
          <label htmlFor="categoria" className="form-producto-etiqueta">
            Categoría
          </label>
          <input
            id="categoria"
            type="text"
            name="categoria"
            placeholder="Códigos / Doctrina / Constitución"
            value={datosForm.categoria}
            onChange={manejarCambio}
            className="form-producto-input"
          />
        </div>
      </div>

      <div className="form-producto-fila">
        <div className="form-producto-campo">
          <label htmlFor="precio" className="form-producto-etiqueta">
            Precio ($) *
          </label>
          <input
            id="precio"
            type="number"
            name="precio"
            value={datosForm.precio}
            onChange={manejarCambio}
            min="0.01"
            step="0.01"
            required
            className="form-producto-input"
          />
        </div>

        <div className="form-producto-campo">
          <label htmlFor="stock" className="form-producto-etiqueta">
            Stock *
          </label>
          <input
            id="stock"
            type="number"
            name="stock"
            value={datosForm.stock}
            onChange={manejarCambio}
            min="0"
            step="1"
            required
            className="form-producto-input"
          />
        </div>
      </div>

      <div className="form-producto-campo">
        <label htmlFor="imagen" className="form-producto-etiqueta">
          Imagen (URL o ruta local)
        </label>
        <input
          id="imagen"
          type="text"
          name="imagen"
          placeholder="/portadas/codigo-civil.jpg o https://..."
          value={datosForm.imagen}
          onChange={manejarCambio}
          className="form-producto-input"
        />
      </div>

      <div className="form-producto-campo">
        <label htmlFor="descripcion" className="form-producto-etiqueta">
          Descripción
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows="3"
          value={datosForm.descripcion}
          onChange={manejarCambio}
          className="form-producto-input form-producto-textarea"
        />
      </div>

      <div className="form-producto-fila-oferta">
        <label htmlFor="oferta" className="form-producto-check">
          <input
            id="oferta"
            type="checkbox"
            name="oferta"
            checked={datosForm.oferta}
            onChange={manejarCambio}
          />
          Producto en oferta
        </label>

        {datosForm.oferta && (
          <div className="form-producto-campo">
            <label htmlFor="precioAnterior" className="form-producto-etiqueta">
              Precio anterior (opcional, para mostrar % OFF)
            </label>
            <input
              id="precioAnterior"
              type="number"
              name="precioAnterior"
              value={datosForm.precioAnterior}
              onChange={manejarCambio}
              min="0.01"
              step="0.01"
              className="form-producto-input"
            />
          </div>
        )}
      </div>

      <div className="form-producto-botones">
        <button type="submit" className="form-producto-btn-guardar">
          {modoEdicion ? 'Actualizar producto' : 'Guardar producto'}
        </button>

        {modoEdicion && (
          <button
            type="button"
            onClick={onCancelar}
            className="form-producto-btn-cancelar"
          >
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  );
}