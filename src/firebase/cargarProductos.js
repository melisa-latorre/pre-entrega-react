import { collection, addDoc } from "firebase/firestore";
import { db } from "./config";

export async function cargarProductosAFirebase() {
  const respuesta = await fetch("/productos.json");
  const productos = await respuesta.json();

  const productosRef = collection(db, "productos");

  for (const prod of productos) {
    const { id, ...datosProducto } = prod;
    await addDoc(productosRef, datosProducto);
  }
}