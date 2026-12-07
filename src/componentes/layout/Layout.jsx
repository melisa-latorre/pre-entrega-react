import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { MenudeNavegacion } from './MenudeNavegacion';
import { PieDePagina } from './PieDePagina';
import './Layout.css';

export function Layout() {
  return (
    <div className="layout-contenedor">
      <Header />
      <MenudeNavegacion />

      <main className="layout-principal">
        <Outlet />
      </main>

      <PieDePagina />
    </div>
  );
}