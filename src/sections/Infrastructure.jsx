const items = [
  {
    title: 'Ordenadores de torneo',
    description: 'Equipos preparados específicamente para competiciones de videojuegos Pokémon en un entorno controlado.',
    icon: '🖥️',
  },
  {
    title: 'Red local (LAN)',
    description: 'Conexión entre todos los dispositivos del evento para permitir partidas multijugador fluidas y sin latencia externa.',
    icon: '🌐',
  },
  {
    title: 'Switches de red',
    description: 'Dispositivos que interconectan los ordenadores y garantizan una red estable durante todo el evento.',
    icon: '🔌',
  },
  {
    title: 'Router de gestión',
    description: 'Control central de la red del evento, permitiendo gestionar el tráfico y la conectividad de forma ordenada.',
    icon: '📡',
  },
  {
    title: 'Servidor interno',
    description: 'Infraestructura para servicios internos del evento, gestión de recursos y soporte a las actividades.',
    icon: '🗄️',
  },
  {
    title: 'Sistema de registro',
    description: 'Herramientas de inscripción y gestión de participantes para organizar de forma eficiente cada jornada.',
    icon: '📋',
  },
]

export default function Infrastructure() {
  return (
    <section id="infraestructura" className="section infra">
      <div className="container">
        <h2 className="section-title fade-in">Infraestructura tecnológica</h2>
        <p className="section-subtitle fade-in">
          Nuestros eventos no solo se basan en actividades. Contamos con una base
          tecnológica que permite que las competiciones y la organización funcionen
          de forma profesional y fiable.
        </p>

        <div className="infra-grid">
          {items.map((item) => (
            <div className="infra-card fade-in" key={item.title}>
              <div className="infra-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
