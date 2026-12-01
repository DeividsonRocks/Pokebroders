export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#inicio" className="logo">
              <div className="logo-icon"></div>
              Pokebroders
            </a>
            <p>
              Organizamos eventos presenciales para reunir a aficionados de Pokémon.
              Comunidad, competición y pasión en un mismo espacio.
            </p>
          </div>

          <div>
            <h4>Navegación</h4>
            <ul className="footer-links">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#nosotros">Sobre nosotros</a></li>
              <li><a href="#eventos">Eventos</a></li>
              <li><a href="#infraestructura">Infraestructura</a></li>
            </ul>
          </div>

          <div>
            <h4>Eventos</h4>
            <ul className="footer-links">
              <li><a href="#eventos">Intercambio de cartas</a></li>
              <li><a href="#eventos">Pokémon TCG</a></li>
              <li><a href="#eventos">Torneos de videojuegos</a></li>
              <li><a href="#eventos">Zona comunidad</a></li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><a href="#">Aviso legal</a></li>
              <li><a href="#">Política de privacidad</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Pokebroders. Todos los derechos reservados.</span>
          <div>
            <a href="#">Aviso legal</a>
            <a href="#">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
