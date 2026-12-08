import './PieDePagina.css';

export function PieDePagina() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <div className="footer-columna">
          <span className="footer-subtitulo">Ab Initio</span>
          <p className="footer-texto"> Ante reclamos o consultas, contactarse a través de nuestras redes sociales o vía correo electrónico.</p>
          <p className="footer-texto">Defensa de los consumidores, Disposición 954/2025 - BOTÓN DE ARREPENTIMIENTO.</p>
        </div>

        <div className="footer-columna">
          <h4 className="footer-subtitulo">Seguinos</h4>
          <ul className="footer-lista">
            <li>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-enlace"
              >
                INSTAGRAM
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-enlace"
              >
                LINKEDIN
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-enlace"
              >
                FACEBOOK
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
          &copy; {new Date().getFullYear()} Proyecto final del curso React JS - Talento Tech. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}