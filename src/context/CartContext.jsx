import { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

export const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const { user, loading } = useAuth();
  const [estadoCarrito, setEstadoCarrito] = useState({ clave: null, items: [] });
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  const claveActual = loading
    ? null
    : user
      ? `carrito_editorial_${user.uid}`
      : 'carrito_editorial_invitado';

  
  useEffect(() => {
    if (!claveActual) return;

    try {
      const guardado = localStorage.getItem(claveActual);
      setEstadoCarrito({
        clave: claveActual,
        items: guardado ? JSON.parse(guardado) : [],
      });
    } catch {
      setEstadoCarrito({ clave: claveActual, items: [] });
    }
  }, [claveActual]);

  
  useEffect(() => {
    if (!estadoCarrito.clave) return;

    try {
      localStorage.setItem(
        estadoCarrito.clave,
        JSON.stringify(estadoCarrito.items)
      );
    } catch (error) {
      console.error('Error al guardar el carrito en localStorage:', error);
    }
  }, [estadoCarrito]);

  const carrito = estadoCarrito.items;

  const agregarAlCarrito = (producto, cantidad = 1) => {
    setEstadoCarrito((prev) => {
      const existe = prev.items.find((item) => item.id === producto.id);
      let nuevosItems;

      if (existe) {
        nuevosItems = prev.items
          .map((item) =>
            item.id === producto.id
              ? { ...item, cantidad: (item.cantidad || 1) + cantidad }
              : item
          )
          .filter((item) => item.cantidad > 0);
      } else {
        if (cantidad <= 0) return prev;
        nuevosItems = [...prev.items, { ...producto, cantidad }];
      }

      return { ...prev, items: nuevosItems };
    });
  };

  const restarCantidad = (id) => {
    setEstadoCarrito((prev) => ({
      ...prev,
      items: prev.items
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: (item.cantidad || 1) - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0),
    }));
  };

  const eliminarProducto = (id) => {
    setEstadoCarrito((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const vaciarCarrito = () => {
    setEstadoCarrito((prev) => ({ ...prev, items: [] }));
  };

  const cantidadTotal = carrito.reduce(
    (acc, item) => acc + (item.cantidad || 1),
    0
  );

  const precioTotal = carrito.reduce(
    (acc, item) => acc + Number(item.precio) * (item.cantidad || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        restarCantidad,
        restarDelCarrito: restarCantidad,
        eliminarProducto,
        eliminarDelCarrito: eliminarProducto,
        vaciarCarrito,
        cantidadTotal,
        precioTotal,
        terminoBusqueda,
        setTerminoBusqueda,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}