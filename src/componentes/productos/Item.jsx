import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useCart } from '../../context/CartContext';
import './Item.css';

const TarjetaLibro = styled.article`
  border: 1px solid var(--color-borde);
  border-radius: 20px;
  overflow: hidden;
  width: 100%;
  background-color: var(--color-fondo);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  }
`;

const Etiqueta = styled.span`
  font-size: ${({ $variante }) => ($variante === 'envio' ? '0.72rem' : '0.7rem')};
  font-weight: bold;
  letter-spacing: 0.5px;
  color: #ffffff;
  padding: 2px 7px;
  border-radius: 4px;
  background-color: ${({ $variante }) => {
    if ($variante === 'oferta') return 'var(--color-acento)';
    if ($variante === 'envio') return 'var(--color-primario)';
    return '#555555';
  }};
  border: ${({ $variante }) =>
    $variante === 'envio' ? '1px solid var(--color-primario)' : 'none'};
`;

const BotonAgregar = styled.button`
  width: 85%;
  align-self: center;
  margin-bottom: 1rem;
  padding: 9px 14px;
  border-radius: 20px;
  font-size: 0.84rem;
  font-weight: bold;
  cursor: pointer;
  box-sizing: border-box;
  color: #ffffff;
  background-color: ${({ $agregado }) =>
    $agregado ? '#275265' : 'var(--color-primario)'};
  border: 1px solid
    ${({ $agregado }) => ($agregado ? '#275265' : 'var(--color-primario)')};
  transition: background-color 0.25s ease, border-color 0.25s ease;

  &:hover:not(:disabled) {
    background-color: ${({ $agregado }) =>
      $agregado ? '#275265' : 'var(--color-acento)'};
    border-color: ${({ $agregado }) =>
      $agregado ? '##275265' : 'var(--color-acento)'};
  }

  &:disabled {
    background-color: #888888;
    border-color: #888888;
    cursor: not-allowed;
    opacity: 0.75;
  }
`;

export function Item({ producto }) {
  const { agregarAlCarrito } = useCart();
  const [agregado, setAgregado] = useState(false);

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

  return (
    <TarjetaLibro>
      <Link to={`/producto/${producto.id}`} className="item-enlace">
        <img
          src={producto.imagen}
          alt={producto.titulo}
          className="item-imagen"
        />
        <div className="item-contenido">
          <h3 className="item-titulo">{producto.titulo}</h3>

          <div className="item-bloque-precio">
            <div className="item-fila-etiquetas">
              {sinStock && (
                <Etiqueta $variante="sin-stock">SIN STOCK</Etiqueta>
              )}
              {!sinStock && producto.oferta && (
                <Etiqueta $variante="oferta">OFERTA</Etiqueta>
              )}
              {!sinStock && producto.precio > 50000 && (
                <Etiqueta $variante="envio">ENVÍO GRATIS</Etiqueta>
              )}
            </div>

            {producto.oferta && producto.precioAnterior && (
              <div className="item-fila-anterior">
                <span className="item-precio-anterior">
                  ${Number(producto.precioAnterior).toLocaleString()}
                </span>
                <span className="item-descuento">
                  {Math.round((1 - producto.precio / producto.precioAnterior) * 100)}% OFF
                </span>
              </div>
            )}

            <p className="item-precio">
              ${Number(producto.precio).toLocaleString()}
            </p>
            <p className="item-cuotas">Hasta 6 cuotas sin interés</p>
          </div>
        </div>
      </Link>

      <BotonAgregar
        type="button"
        disabled={sinStock}
        $agregado={agregado}
        onClick={manejarAgregar}
      >
        {sinStock ? 'SIN STOCK' : agregado ? '¡AGREGADO!' : 'AGREGAR AL CARRITO'}
      </BotonAgregar>
    </TarjetaLibro>
  );
}