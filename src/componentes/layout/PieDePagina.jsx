import './PieDePagina.css';

export function PieDePagina() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <div className="footer-columna">
          <span className="footer-marca">editorial Ab Initio</span>
          <p className="footer-descripcion">
            Bibliografía jurídica actualizada para estudiantes de grado, posgrado y profesionales del derecho.
          </p>
        </div>

        <div className="footer-columna">
          <h4 className="footer-subtitulo">Nuestras redes</h4>
          <ul className="footer-lista">
            <li>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-enlace"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-enlace"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-enlace"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-columna">
          <h4 className="footer-subtitulo">Atención y Ubicación</h4>
          <p className="footer-texto">Av. Corrientes 1234, CABA</p>
          <p className="footer-texto">Lunes a viernes de 9 a 18 hs</p>
          <p className="footer-texto">consultas@editorialabinitio.com.ar</p>
        </div>
      </div>

      <div className="footer-copyright">
        <p>
          &copy; {new Date().getFullYear()} Editorial Ab Initio. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}