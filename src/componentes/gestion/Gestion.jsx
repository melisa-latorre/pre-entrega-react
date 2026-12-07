import { useEffect, useState } from 'react';
import {
  readProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from '../../services/ProductosService';
import { FormularioProducto } from './FormularioProducto';
import { ListadoProductos } from './ListadoProductos';
import { GestionCupones } from './GestionCupones';
import { Spinner } from '../spinner/Spinner';
import './Gestion.css';

const estadoInicialForm = {
  id: '',
  titulo: '',
  autor: '',
  categoria: '',
  precio: '',
  precioAnterior: '',
  stock: '',
  imagen: '',
  descripcion: '',
  oferta: false,
};

export function Gestion() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const datos = await readProductos();
        setProductos(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  useEffect(() => {
    if (productoAEditar) {
      setDatosForm({
        id: productoAEditar.id,
        titulo: productoAEditar.titulo ?? '',
        autor: productoAEditar.autor ?? '',
        categoria: productoAEditar.categoria ?? '',
        precio: String(productoAEditar.precio ?? ''),
        precioAnterior: productoAEditar.precioAnterior ? String(productoAEditar.precioAnterior) : '',
        stock: String(productoAEditar.stock ?? 0),
        imagen: productoAEditar.imagen ?? '',
        descripcion: productoAEditar.descripcion ?? productoAEditar.detalles ?? '',
        oferta: Boolean(productoAEditar.oferta),
      });
    } else {
      setDatosForm(estadoInicialForm);
    }
  }, [productoAEditar]);

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setDatosForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const manejarEditar = (producto) => {
    setProductoAEditar({ ...producto });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelarEdicion = () => {
    setProductoAEditar(null);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    const precioNum = Number(datosForm.precio);
    const stockNum = Number(datosForm.stock);
    const precioAnteriorNum =
      datosForm.oferta && datosForm.precioAnterior.trim() !== ''
        ? Number(datosForm.precioAnterior)
        : null;

    const producto = {
      id: datosForm.id.trim(),
      titulo: datosForm.titulo.trim(),
      autor: datosForm.autor.trim(),
      categoria: datosForm.categoria.trim(),
      precio: precioNum,
      precioAnterior: precioAnteriorNum,
      stock: stockNum,
      imagen: datosForm.imagen.trim(),
      descripcion: datosForm.descripcion.trim(),
      oferta: datosForm.oferta,
    };

    if (
      !producto.id ||
      !producto.titulo ||
      datosForm.precio.trim() === '' ||
      !Number.isFinite(producto.precio) ||
      producto.precio <= 0 ||
      datosForm.stock.trim() === '' ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0
    ) {
      alert('Verificá los datos: ID y título son obligatorios, el precio debe ser mayor a 0 y el stock un entero mayor o igual a 0.');
      return;
    }

    try {
      if (productoAEditar) {
        const actualizado = await actualizarProducto(producto);
        setProductos((prev) =>
          prev.map((prod) => (prod.id === actualizado.id ? actualizado : prod))
        );
        setProductoAEditar(null);
        alert('Producto actualizado correctamente.');
      } else {
        const creado = await crearProducto(producto);
        if (!creado) {
          alert('Ya existe un producto con ese ID.');
          return;
        }
        setProductos((prev) => [...prev, creado]);
        alert('Producto creado correctamente.');
      }

      setDatosForm(estadoInicialForm);
    } catch (err) {
      console.error(err);
      alert('No se pudo guardar el producto.');
    }
  };

  const solicitarEliminar = (id) => {
    const encontrado = productos.find((prod) => prod.id === id);
    setProductoAEliminar(encontrado || { id, titulo: id });
  };

  const cancelarEliminar = () => {
    if (!eliminando) {
      setProductoAEliminar(null);
    }
  };

  const confirmarEliminar = async () => {
    if (!productoAEliminar) return;
    setEliminando(true);

    try {
      await eliminarProducto(productoAEliminar.id);
      setProductos((prev) =>
        prev.filter((prod) => prod.id !== productoAEliminar.id)
      );

      if (productoAEditar?.id === productoAEliminar.id) {
        setProductoAEditar(null);
      }

      setProductoAEliminar(null);
    } catch (err) {
      console.error(err);
      alert('No se pudo eliminar el producto.');
    } finally {
      setEliminando(false);
    }
  };

  if (cargando) {
    return <Spinner mensaje="Cargando panel de gestión..." />;
  }

  if (error) {
    return <p className="gestion-estado gestion-estado-error">Error: {error}</p>;
  }

  return (
    <div className="gestion-contenedor">
      <h1 className="gestion-titulo">Panel de administración.</h1>

      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        modoEdicion={Boolean(productoAEditar)}
        onCancelar={cancelarEdicion}
      />

      <h2 className="gestion-subtitulo">
        Catálogo actual ({productos.length}):
      </h2>

      <ListadoProductos
        productos={productos}
        onEditar={manejarEditar}
        onEliminar={solicitarEliminar}
      />

      <GestionCupones />

      {productoAEliminar && (
        <div className="modal-overlay" onClick={cancelarEliminar}>
          <div
            className="modal-caja"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-eliminar-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="modal-eliminar-titulo" className="modal-titulo">
              CONFIRMAR ELIMINACIÓN
            </h3>
            <p className="modal-mensaje">
              ¿Estás seguro de que querés eliminar{' '}
              <strong>{productoAEliminar.titulo}</strong> del catálogo? Esta
              acción no se puede deshacer.
            </p>
            <div className="modal-acciones">
              <button
                type="button"
                onClick={cancelarEliminar}
                disabled={eliminando}
                className="modal-btn-cancelar"
              >
                CANCELAR
              </button>
              <button
                type="button"
                onClick={confirmarEliminar}
                disabled={eliminando}
                className="modal-btn-confirmar"
              >
                {eliminando ? 'Eliminando...' : 'SI, ELIMINAR'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}