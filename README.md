# Pokebroders

Página web oficial de **Pokebroders**, empresa dedicada a la organización de eventos y actividades relacionadas con el universo Pokémon.

## Descripción

Pokebroders organiza eventos presenciales donde aficionados, coleccionistas y jugadores de Pokémon se reúnen para:

- Intercambiar cartas
- Jugar Pokémon TCG
- Participar en torneos de videojuegos en red local (LAN)
- Disfrutar de espacios de comunidad y descanso

Esta web presenta la empresa, sus eventos, la infraestructura tecnológica utilizada y permite contactar con el equipo.

## Tecnologías

- **React 18** — Interfaz de usuario
- **Vite 5** — Build tool y servidor de desarrollo
- **CSS3** moderno (variables, Grid, Flexbox, animaciones)
- **HTML5** semántico
- Tipografías: Inter + Orbitron (Google Fonts)

## Estructura del proyecto

```
Pokebroders/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Events.jsx
│   │   ├── Infrastructure.jsx
│   │   ├── Gallery.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Requisitos

- Node.js 18 o superior
- npm (incluido con Node)

## Instalación y ejecución

```bash
# Clonar el repositorio
git clone https://github.com/DeividsonRocks/Pokebroders.git
cd Pokebroders

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Scripts disponibles

| Comando         | Descripción                          |
|-----------------|--------------------------------------|
| `npm run dev`   | Servidor de desarrollo con hot-reload |
| `npm run build` | Genera la versión de producción en `/dist` |
| `npm run preview` | Previsualiza la build de producción |

## Despliegue

### GitHub Pages

1. Ejecuta `npm run build`
2. Sube el contenido de la carpeta `dist/` a la rama `gh-pages` o configura GitHub Pages apuntando a `/dist`
3. En `vite.config.js` ya está configurado `base: './'` para rutas relativas

### Otras plataformas

Compatible con Vercel, Netlify, Cloudflare Pages, etc. Simplemente conecta el repositorio y usa el comando de build `npm run build` y el directorio de salida `dist`.

## Formulario de contacto

El formulario de contacto incluye validaciones en el cliente.  
**Actualmente es una simulación** (no envía datos a ningún servidor).  

Para hacerlo funcional se necesita:

- Un endpoint de backend (API, serverless function, Formspree, etc.)
- O integración con un servicio de formularios

## Notas sobre imágenes

Las imágenes de la galería son placeholders de Unsplash de uso libre.  
Se recomienda sustituirlas por fotografías reales de los eventos de Pokebroders.

## Licencia

Proyecto privado de Pokebroders.  
Todos los derechos reservados.
