# Contenido a confirmar antes de publicar

Datos relevados de fuentes públicas (Google Site, Instagram, Facebook, guías y mapas) en diciembre de 2026. Lo que sigue hay que validarlo con la liga antes de subir el sitio.

## 1. Bloqueantes

- [x] **Logo.** La liga definió el logo a usar. Ya está aplicado en el header y el footer de las páginas, en `favicon-32.png`, `apple-touch-icon.png` y `og-cover.jpg`. Si tienen una versión vectorial (SVG, PDF o AI), se puede reemplazar el PNG para impresiones grandes.
- [ ] **Datos vigentes del curso** (`escuela.html` y bloque "Escuela" de `index.html`). Se tomaron de un flyer de 2023:
  - Modalidad: a confirmar. La liga cerró la sede física; el sitio dice "Consultar por WhatsApp".
  - Duración de un año.
  - Edad mínima: desde 17 años.
  - Instructor: Fernando Torres (confirmado por la liga).
  - ¿Cambió la edad mínima, la duración o la modalidad?
  - Fechas de la próxima camada, horarios y costo: hoy el sitio dice "Consultar fechas" y no publica precios. Definir si se publican o se responden por WhatsApp.
  - Certificación: hoy dice "Consultar condiciones". Confirmar qué certificado o constancia entrega la escuela.
- [ ] **Requisitos para sumarse al staff** (`escuela.html`): ser árbitro recibido, tener entre 18 y 35 años y residir en CABA o AMBA. Confirmar si siguen vigentes y si se agrega algún requisito más.
- [ ] **Nombres de autoridades.** El sitio no nombra coordinador, secretario ni presidente. Si quieren publicar nombres y cargos, pasarlos. El sitio viejo menciona al Coordinador General sin nombre; en `nosotros.html` su bloque quedó como "Coordinación general: Dirección técnica y capacitación en Reglas de Juego". Confirmar que la descripción es correcta y si sigue siendo la misma persona.
- [ ] **Permiso para nombrar clientes** (`index.html` y `arbitros.html`): Liga Country Sur, Liga Municipal Femenina de Avellaneda, Sindicato Curtidores de la República Argentina, Sindicato Gastronómicos de CABA y la línea "Y cientos de torneos más...". Ya no se muestran años ni torneos específicos. Confirmar que los nombres se pueden publicar.
- [ ] **Uso de las fotos.** La foto principal (`equipo-arbitral.webp`, "Parte del Equipo arbitral de LAS") fue provista por la liga. Las otras tres (cancha, historia y partido) salen del Instagram público. Confirmar autorización para esas tres y si prefieren reemplazarlas por otras más nuevas o de mejor calidad; `arbitros-en-partido.webp` tiene baja resolución (640×352).

## 2. Datos institucionales

- [x] **Sede física.** La liga confirmó que cierra la sede y no tendrá dirección física. Se quitaron la dirección, el mapa, el teléfono asociado a la sede y las referencias a "sede en Wilde" de todas las páginas y del JSON-LD. Wilde y Avellaneda quedan solo como origen histórico.
- [x] **Teléfonos y email:** WhatsApp +54 9 11 4418-0158, teléfono fijo 11 4418-0158 (confirmado activo; se muestra sin +54) y `ligaarbitrossur@gmail.com`.
- [ ] **Nombres de la sede anterior:** si en algún momento quieren mencionar en qué lugar funcionó históricamente, pasarlo.
- [ ] **Redacción sobre historia** (`nosotros.html`):
  - La liga se fundó en 1971 (año definido por la liga; ya no se muestra la fecha exacta).
  - "Más de 50 años de vigencia" (confirmado por la liga).
  - "La foto más antigua del archivo es de mayo de 1973", con Jorge Bagur.
  - ¿Hay más datos para ampliar la historia (sede anterior, torneos, presidentes, aniversarios)?
- [ ] **Récords o logros.** No se incluyeron. Si existen datos verificables, se pueden sumar.

## 3. Textos comerciales y alcance

- [x] **Cobertura:** CABA y AMBA (definido por la liga).
- [ ] **Torneos de verano en enero y febrero.** Confirmar que siguen trabajando esos meses.
- [x] **Servicios listados:** ternas y equipos arbitrales, amistosos y pretemporada, ligas y torneos amateur/femeninos/de countries, y torneos particulares o privados (countries, clubes), gremiales, municipales y empresariales. La liga confirmó que trabaja con todo tipo de organizadores.
- [x] **Planilla e informe disciplinario:** confirmado por la liga. La planilla resume el partido; el informe disciplinario se entrega cuando surge algo puntual. Se reemplazó "planillón" por "planilla".
- [x] **Lo que resolvemos:** confirmado por la liga: confirmación anticipada, llegada antes del inicio y reemplazo si falta un árbitro; uniforme oficial para todo el staff, incluidos asistentes; en partidos calientes asignan árbitros con experiencia, coordinan la previa con el organizador y suman personal si hace falta; trabajan todos los días, con mayor movimiento en fines de semana y feriados, sin exigir reserva anticipada; emiten factura o comprobante para organizaciones, clubes y empresas si se necesita.
- [ ] **Aranceles y presupuestos.** El sitio no publica precios: propone pedir presupuesto por WhatsApp. Confirmar que esa es la modalidad.
- [ ] **Claims descartados.** A propósito no se usan frases como "mejores aranceles", "salida laboral garantizada" ni "avalados por AFA/IAF", porque no hay respaldo público. Si la liga puede probarlos, se evalúan antes de sumarlos.

## 4. Redes y canales

- [ ] **Instagram:** https://www.instagram.com/ligadearbitrosdelsur/
- [ ] **Facebook:** https://www.facebook.com/ligadearbitrosdelsur/
- [ ] Confirmar que ambas cuentas siguen activas y son las únicas oficiales.
- [x] **Link de Google Maps:** se quitó de `contacto.html` junto con el mapa, porque la liga ya no tiene sede física.

## 5. Publicación y SEO

- [x] **Publicación:** GitHub Pages en `https://bayomauro.github.io/ligadearbitrosdelsur/` (repo `bayomauro/ligadearbitrosdelsur`). `canonical`, `og:url`, `og:image` absoluta, `sitemap.xml`, `robots.txt` y `404.html` ya están configurados para esa ruta base.
- [ ] **Dominio final** (sugerencia: `ligadearbitrosdelsur.com.ar`, a chequear en nic.ar). Si se pasa a dominio propio en la raíz, actualizar `canonical`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt` y las rutas de `404.html`.
- [x] **JSON-LD:** se quitó la dirección porque no hay sede física. Mantiene email, teléfono, área de cobertura y redes.
- [x] **Google Tag Manager:** `GTM-MTRXRMP4` instalado en el `<head>` y el `<noscript>` de las seis páginas.
- [ ] El formulario de `contacto.html` no tiene backend: arma un mensaje y abre WhatsApp. Si quieren recibir consultas por email o guardar datos, eso requiere un servicio externo y un aviso de privacidad.
- [ ] Tener a mano la versión final de estos datos permite actualizar el sitio sin tocar el diseño.
