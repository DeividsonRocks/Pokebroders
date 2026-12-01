export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="hero-badge">Eventos Pokémon presenciales</span>
          <h1>
            Pokebroders
            <span>Tu comunidad de entrenadores</span>
          </h1>
          <p className="hero-slogan">
            «Tu pasión por Pokémon, nuestra forma de reunir a entrenadores»
          </p>
          <p className="hero-desc">
            Organizamos eventos presenciales donde aficionados, coleccionistas y jugadores
            se encuentran para intercambiar cartas, competir y vivir la experiencia Pokémon
            de verdad.
          </p>
          <div className="hero-buttons">
            <a href="#eventos" className="btn btn-primary">
              Conocer nuestros eventos
            </a>
            <a href="#contacto" className="btn btn-secondary">
              Contactar
            </a>
          </div>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="pokeball"></div>
      </div>
    </section>
  )
}
