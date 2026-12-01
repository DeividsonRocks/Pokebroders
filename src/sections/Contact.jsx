import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio'
    if (!form.email.trim()) {
      newErrors.email = 'El correo es obligatorio'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Introduce un correo válido'
    }
    if (!form.message.trim()) newErrors.message = 'El mensaje es obligatorio'
    else if (form.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres'
    }
    return newErrors
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validate()
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contacto" className="section contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info fade-in">
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Contacto
            </h2>
            <p>
              ¿Quieres organizar un evento, colaborar o simplemente saber más sobre
              Pokebroders? Escríbenos y te responderemos lo antes posible.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon">✉️</div>
              <div>
                <strong>Correo (provisional)</strong>
                <span>contacto@pokebroders.ejemplo</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">📍</div>
              <div>
                <strong>Eventos presenciales</strong>
                <span>España — próximas fechas por confirmar</span>
              </div>
            </div>

            <div className="social-links">
              <a href="#" className="social-link" aria-label="Instagram" title="Instagram (próximamente)">
                📷
              </a>
              <a href="#" className="social-link" aria-label="Twitter / X" title="X (próximamente)">
                𝕏
              </a>
              <a href="#" className="social-link" aria-label="Discord" title="Discord (próximamente)">
                💬
              </a>
            </div>
          </div>

          <form className="contact-form fade-in" onSubmit={handleSubmit} noValidate>
            {submitted && (
              <div className="form-success">
                ¡Mensaje recibido! (Simulación — en producción se enviaría al servidor)
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Tu nombre"
              />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="tu@correo.com"
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Cuéntanos en qué podemos ayudarte..."
              />
              {errors.message && <p className="form-error">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Enviar consulta
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
