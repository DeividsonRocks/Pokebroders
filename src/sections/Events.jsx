const events = [
  {
    title: 'Zona de intercambio de cartas',
    description:
      'Espacio dedicado para que los asistentes intercambien cartas Pokémon, conozcan a otros coleccionistas y amplíen sus colecciones de forma segura y organizada.',
    tag: 'Coleccionismo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="10" rx="1" />
        <rect x="14" y="3" width="7" height="10" rx="1" />
        <path d="M7 17h10M7 20h10" />
      </svg>
    ),
  },
  {
    title: 'Zona de Pokémon TCG',
    description:
      'Mesas preparadas para jugar partidas de Pokémon Trading Card Game. Ideal tanto para partidas amistosas como para enfrentamientos más serios entre jugadores.',
    tag: 'TCG',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <circle cx="12" cy="12" r="3" />
        <path d="M2 12h4M18 12h4" />
      </svg>
    ),
  },
  {
    title: 'Torneo competitivo de videojuegos',
    description:
      'Competición de videojuegos Pokémon en ordenadores conectados a una red local (LAN). Los participantes se enfrentan en un entorno controlado y competitivo.',
    tag: 'Esports',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8l3 3 3-3 3 3" />
      </svg>
    ),
  },
  {
    title: 'Zona de inscripción y recepción',
    description:
      'Punto de registro de participantes, entrega de información del evento y organización de las diferentes actividades a lo largo de la jornada.',
    tag: 'Organización',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M9 14l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Zona de descanso y comunidad',
    description:
      'Espacio pensado para relajarse, charlar con otros asistentes, compartir experiencias y reforzar la sensación de comunidad que define a Pokebroders.',
    tag: 'Comunidad',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
]

export default function Events() {
  return (
    <section id="eventos" className="section events">
      <div className="container">
        <h2 className="section-title fade-in">Nuestros eventos</h2>
        <p className="section-subtitle fade-in">
          Cada evento de Pokebroders está diseñado para ofrecer diferentes formas de
          vivir el universo Pokémon: desde el coleccionismo hasta la competición.
        </p>

        <div className="events-grid">
          {events.map((event) => (
            <article className="event-card fade-in" key={event.title}>
              <div className="event-image">{event.icon}</div>
              <div className="event-body">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <span className="event-tag">{event.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
