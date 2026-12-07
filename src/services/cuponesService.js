import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import { db } from '../firebase/config';

const cuponesRef = collection(db, 'cupones');


export const readCupones = async () => {
  const resp = await getDocs(cuponesRef);
  return resp.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
};


export const crearCupon = async ({ codigo, descuento }) => {
  const codigoLimpio = codigo.trim().toUpperCase();

  if (!codigoLimpio) {
    throw new Error('El código del cupón es obligatorio.');
  }

  const docRef = doc(db, 'cupones', codigoLimpio);
  const existente = await getDoc(docRef);

  if (existente.exists()) {
    return null;
  }

  const datosCupon = {
    codigo: codigoLimpio,
    descuento: Number(descuento),
  };

  await setDoc(docRef, datosCupon);
  return { ...datosCupon, id: codigoLimpio };
};


export const eliminarCupon = async (id) => {
  const docRef = doc(db, 'cupones', id);
  await deleteDoc(docRef);
};


export const validarCupon = async (codigo) => {
  const codigoLimpio = codigo.trim().toUpperCase();
  if (!codigoLimpio) return null;

  const docRef = doc(db, 'cupones', codigoLimpio);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return {
    ...docSnap.data(),
    id: docSnap.id,
  };
};