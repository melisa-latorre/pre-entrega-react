import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { validarCupon } from '../../services/CuponesService';
import './Carrito.css';

export function Carrito() {
  const {
    carrito,
    agregarAlCarrito,
    restarCantidad,
    eliminarProducto,
    vaciarCarrito,
    precioTotal,
  } = useCart();

  const [codigoCupon, setCodigoCupon] = useState('');
  const [cuponAplicado, setCuponAplicado] = useState(null);
  const [errorCupon, setErrorCupon] = useState('');
  const [validando, setValidando] = useState(false);

  const montoDescuento = cuponAplicado
    ? Math.round((precioTotal * Number(cuponAplicado.descuento)) / 100)
    : 0;

  const totalFinal = Math.max(0, precioTotal - montoDescuento);

  const manejarAplicarCupon = async (e) => {
    e.preventDefault();
    setErrorCupon('');

    if (!codigoCupon.trim()) {
      setErrorCupon('Ingresá un código de cupón.');
      return;
    }

    setValidando(true);
    try {
      const cupon = await validarCupon(codigoCupon);
      if (!cupon) {
        setCuponAplicado(null);
        setErrorCupon('El cupón ingresado no existe o no es válido.');
        return;
      }

      setCuponAplicado(cupon);
      setCodigoCupon('');
    } catch (error) {
      console.error('Error al validar cupón:', error);
      setErrorCupon('No se pudo verificar el cupón. Intentá nuevamente.');
    } finally {
      setValidando(false);
    }
  };

  const quitarCupon = () => {
    setCuponAplicado(null);
    setErrorCupon('');
  };

  const manejarVaciar = () => {
    setCuponAplicado(null);
    setCodigoCupon('');
    setErrorCupon('');
    vaciarCarrito();
  };

  const finalizarCompra = () => {
    alert(
      `¡Gracias por tu compra! El total es de $${totalFinal.toLocaleString()}. Redirigiendo a pagos...`
    );
    setCuponAplicado(null);
    setCodigoCupon('');
    setErrorCupon('');
    vaciarCarrito();
  };

  return (
    <div className="carrito-contenedor">
      <h2 className="carrito-titulo">TU COMPRA</h2>
      <h3 className="carrito-subtitulo">
        ¡Por favor, revisá el pedido antes de finalizar!
      </h3>

      {carrito.length === 0 ? (
        <div className="carrito-vacio">
          <p className="carrito-vacio-texto">
            Aún no agregaste ningún código a tu carrito.
          </p>
          <Link to="/productos" className="carrito-btn-comprar">
            COMPRAR
          </Link>
        </div>
      ) : (
        <div>
          <div className="carrito-lista">
            {carrito.map((producto) => {
              const limiteStock =
                producto.stock !== undefined &&
                producto.cantidad >= Number(producto.stock);

              return (
                <div key={producto.id} className="carrito-item">
                  <div className="carrito-item-info">
                    <h4 className="carrito-item-titulo">{producto.titulo}</h4>
                    <p className="carrito-item-precio-unit">
                      Precio unitario: ${Number(producto.precio).toLocaleString()}
                    </p>
                  </div>

                  <div className="carrito-item-controles">
                    <button
                      onClick={() => restarCantidad(producto.id)}
                      className="carrito-btn-cantidad"
                      aria-label="Restar unidad"
                    >
                      -
                    </button>
                    <span className="carrito-cantidad-valor">{producto.cantidad}</span>
                    <button
                      disabled={limiteStock}
                      onClick={() => agregarAlCarrito(producto)}
                      className="carrito-btn-cantidad"
                      aria-label="Sumar unidad"
                    >
                      +
                    </button>
                  </div>

                  <div className="carrito-item-subtotal">
                    <p className="carrito-subtotal-monto">
                      ${(Number(producto.precio) * producto.cantidad).toLocaleString()}
                    </p>
                    <button
                      onClick={() => eliminarProducto(producto.id)}
                      className="carrito-btn-eliminar"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="carrito-cupon-caja">
            <form onSubmit={manejarAplicarCupon} className="carrito-cupon-form">
              <input
                type="text"
                placeholder="Código de cupón (ej: ABINITIO15)"
                value={codigoCupon}
                onChange={(e) => setCodigoCupon(e.target.value)}
                className="carrito-cupon-input"
              />
              <button
                type="submit"
                disabled={validando}
                className="carrito-cupon-btn"
              >
                {validando ? 'Verificando...' : 'Aplicar cupón'}
              </button>
            </form>

            {errorCupon && <p className="carrito-cupon-error">{errorCupon}</p>}

            {cuponAplicado && (
              <div className="carrito-cupon-aplicado">
                <span>
                  Cupón {cuponAplicado.codigo} aplicado ({cuponAplicado.descuento}% OFF)
                </span>
                <button
                  type="button"
                  onClick={quitarCupon}
                  className="carrito-cupon-quitar"
                >
                  Quitar
                </button>
              </div>
            )}
          </div>

          <div className="carrito-resumen">
            {cuponAplicado && (
              <>
                <div className="carrito-resumen-fila">
                  Subtotal: ${precioTotal.toLocaleString()}
                </div>
                <div className="carrito-resumen-descuento">
                  Descuento ({cuponAplicado.descuento}%): -${montoDescuento.toLocaleString()}
                </div>
              </>
            )}

            <div className="carrito-total">
              Total a Pagar: ${totalFinal.toLocaleString()}
            </div>
          </div>

          <div className="carrito-acciones">
            <button onClick={manejarVaciar} className="carrito-btn-vaciar">
              Vaciar Carrito
            </button>

            <button onClick={finalizarCompra} className="carrito-btn-finalizar">
              Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
}