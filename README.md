# Liga de Árbitros del Sur: sitio web

Sitio estático de la Liga de Árbitros del Sur (LAS), Wilde, Avellaneda. Son archivos HTML, CSS y JavaScript sin build ni dependencias: se puede abrir, editar y publicar en cualquier hosting de sitios estáticos.

## Estructura

```text
liga-arbitros-del-sur/
├── index.html            Inicio
├── arbitros.html         Servicios de arbitraje y preguntas frecuentes
├── escuela.html          Escuela de árbitros y staff
├── nosotros.html         Historia y organización
├── contacto.html         Canales de contacto, formulario y sede
├── 404.html              Página de error (la usan Netlify, Cloudflare Pages y GitHub Pages)
├── robots.txt
├── sitemap.xml
├── CONTENIDO-A-CONFIRMAR.md   Datos a validar antes de publicar
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── fonts/            Bebas Neue y Source Sans 3 (self-hosted)
│   └── img/              Fotos, logo, favicons, portada OG y mapa
└── design-system/        Referencia de diseño
```

## Ver el sitio en tu computadora

Desde la carpeta del sitio:

```bash
python3 -m http.server 8000
```

Después abrí `http://localhost:8000`. Abrir los HTML con doble clic puede fallar porque algunos navegadores bloquean las fuentes locales.

## Cómo editar

Los datos de contacto, el menú y el pie se repiten en cada página HTML. Si cambiás algo global (teléfono, WhatsApp, email, redes, dirección o una sección del menú), hacelo en los seis archivos `.html` con "Buscar y reemplazar en archivos".

- **WhatsApp:** el número aparece como `5491144180158` dentro de links `https://wa.me/...`. Los mensajes precargados van codificados después de `?text=`. Si cambiás el texto de un mensaje, probá el link en el navegador para confirmar que abre WhatsApp con el texto correcto.
- **Teléfono fijo:** `tel:1144180158` y el texto visible `11 4418-0158` (sin +54: solo llamadas locales).
- **Email:** `ligaarbitrossur@gmail.com`.
- **Fotos:** están en `assets/img/`. Para reemplazar una, usá el mismo nombre de archivo y formato WebP, conservando las proporciones (5:3 la de `equipo-arbitral.webp`; cuadradas las de `arbitros-en-cancha.webp` e `historia-las.webp`; 16:9 la de `arbitros-en-partido.webp` y el mapa). Las medidas están en los atributos `width` y `height` de cada `<img>`.
- **Curso:** fechas, requisitos, instructor y condiciones están en `escuela.html` y en el bloque "Escuela de árbitros" de `index.html`.
- **Año del pie:** se actualiza solo con JavaScript (`data-year`).
- **Formulario de contacto:** no envía datos a un servidor. Arma un mensaje y abre WhatsApp con el texto listo para enviar. Si JavaScript está desactivado, muestra los datos de contacto.

Antes de publicar, revisá `CONTENIDO-A-CONFIRMAR.md`.

## Publicar

El sitio está publicado con GitHub Pages en **https://bayomauro.github.io/ligadearbitrosdelsur/** (repositorio `bayomauro/ligadearbitrosdelsur`, rama `main`, carpeta raíz). No requiere comando de build ni carpeta de salida: cada push a `main` republica el sitio.

- La URL base es `/ligadearbitrosdelsur/`. Las páginas usan rutas relativas para assets y enlaces; `404.html` usa rutas absolutas con ese prefijo (`/ligadearbitrosdelsur/assets/...`) para que carguen aunque la URL del error sea una subruta. Si el sitio pasa a un dominio propio en la raíz, hay que quitar ese prefijo de `404.html` y actualizar `canonical`, `og:url`, `og:image`, `sitemap.xml` y `robots.txt`.
- `sitemap.xml` lista las cinco páginas principales y `robots.txt` apunta a él.
- Las redes y el WhatsApp siguen siendo los canales de atención; el sitio no tiene backend ni base de datos.
- Google Tag Manager (`GTM-MTRXRMP4`) está instalado en el `<head>` y en el `<noscript>` de las seis páginas. Las etiquetas y cookies que se activen se administran desde la interfaz de GTM.

## Créditos y licencias

- Tipografías: Bebas Neue y Source Sans 3, SIL Open Font License 1.1. Ver `assets/fonts/LICENCIAS.md`.
- Mapa de la sede: datos de © colaboradores de OpenStreetMap, con atribución visible en la página de contacto.
- Fotos: las de cancha, historia y partido provienen del Instagram público de la Liga de Árbitros del Sur; la foto principal (`equipo-arbitral.webp`) fue provista por la liga.
- Logo: provisto por la liga. Está aplicado en el header y el footer de las páginas, en `favicon-32.png`, `apple-touch-icon.png` y `og-cover.jpg`. Si consiguen una versión vectorial (SVG, PDF o AI), conviene reemplazar el PNG para usarlo en tamaños grandes.
