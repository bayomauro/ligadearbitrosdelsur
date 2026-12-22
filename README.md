# Liga de Árbitros del Sur: sitio web

Sitio estático de la Liga de Árbitros del Sur (LAS), con origen en Wilde, Avellaneda. Son archivos HTML, CSS y JavaScript sin build ni dependencias: se puede abrir, editar y publicar en cualquier hosting de sitios estáticos.

## Estructura

```text
liga-arbitros-del-sur/
├── index.html            Inicio
├── arbitros.html         Servicios de arbitraje y preguntas frecuentes
├── escuela.html          Escuela de árbitros y staff
├── nosotros.html         Historia y organización
├── contacto.html         Canales de contacto y formulario
├── 404.html              Página de error (la usan Netlify, Cloudflare Pages y GitHub Pages)
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── fonts/            Bebas Neue y Source Sans 3 (self-hosted)
│   └── img/              Fotos, logo, favicons y portada OG
└── design-system/        Referencia de diseño
```

## Créditos y licencias

- Tipografías: Bebas Neue y Source Sans 3, SIL Open Font License 1.1. Ver `assets/fonts/LICENCIAS.md`.
- Fotos: las de cancha, historia y partido provienen del Instagram público de la Liga de Árbitros del Sur; la foto principal (`equipo-arbitral.webp`) fue provista por la liga.
- Logo: provisto por la liga. Está aplicado en el header y el footer de las páginas, en `favicon-32.png`, `apple-touch-icon.png` y `og-cover.jpg`. Si consiguen una versión vectorial (SVG, PDF o AI), conviene reemplazar el PNG para usarlo en tamaños grandes.
