export default function About() {
  const values = [
    { icon: '🤝', label: 'Comunidad' },
    { icon: '🎉', label: 'Diversión' },
    { icon: '🏆', label: 'Competición' },
    { icon: '💻', label: 'Tecnología' },
    { icon: '⚡', label: 'Pasión por Pokémon' },
  ]

  return (
    <section id="nosotros" className="section about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text fade-in">
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Sobre nosotros
            </h2>
            <p>
              Pokebroders nace con un objetivo claro: crear espacios reales donde los
              aficionados al universo Pokémon puedan reunirse, compartir su pasión y
              disfrutar de experiencias únicas.
            </p>
            <p>
              Organizamos eventos presenciales que combinan entretenimiento, videojuegos,
              cartas coleccionables y tecnología. Desde zonas de intercambio hasta torneos
              competitivos en red local, cada actividad está pensada para que todos los
              asistentes se sientan parte de algo especial.
            </p>
            <p>
              Creemos en la fuerza de la comunidad. Por eso diseñamos nuestros eventos
              para que sean accesibles, dinámicos y memorables, tanto para jugadores
              experimentados como para quienes se inician en el mundo Pokémon.
            </p>

            <div className="values">
              {values.map((v) => (
                <div className="value-item" key={v.label}>
                  <div className="value-icon">{v.icon}</div>
                  <span>{v.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual fade-in">
            <div className="about-card">
              <h3>Pokebroders</h3>
              <p>
                Experiencias reales para entrenadores reales.  
                Eventos, competiciones y comunidad.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
