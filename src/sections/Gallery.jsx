const images = [
  {
    src: 'https://images.unsplash.com/photo-1606144042614-b2417e232c70?w=600&h=400&fit=crop',
    alt: 'Cartas coleccionables',
    label: 'Cartas Pokémon',
  },
  {
    src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
    alt: 'Setup de gaming',
    label: 'Competiciones',
  },
  {
    src: 'https://images.unsplash.com/photo-1593305841991-05c029ba5832?w=600&h=400&fit=crop',
    alt: 'Ordenadores gaming',
    label: 'Ordenadores de torneo',
  },
  {
    src: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=600&h=400&fit=crop',
    alt: 'Espacio de evento',
    label: 'Espacios de eventos',
  },
  {
    src: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop',
    alt: 'Comunidad de jugadores',
    label: 'Comunidad',
  },
  {
    src: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&h=400&fit=crop',
    alt: 'Ambiente gaming',
    label: 'Ambiente del evento',
  },
]

export default function Gallery() {
  return (
    <section id="galeria" className="section gallery">
      <div className="container">
        <h2 className="section-title fade-in">Galería</h2>
        <p className="section-subtitle fade-in">
          Un vistazo al ambiente que buscamos crear en cada evento: cartas, competición,
          tecnología y sobre todo, comunidad.
        </p>

        <div className="gallery-grid">
          {images.map((img) => (
            <div className="gallery-item fade-in" key={img.label}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span>{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
