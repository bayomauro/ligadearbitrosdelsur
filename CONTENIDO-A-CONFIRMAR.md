# Contenido a confirmar antes de publicar

Datos relevados de fuentes públicas (Google Site, Instagram, Facebook, guías y mapas) en diciembre de 2026. Lo que sigue hay que validarlo con la liga antes de subir el sitio.

## 1. Bloqueantes

- [x] **Logo.** La liga definió el logo a usar. Ya está aplicado en el header y el footer de las páginas, en `favicon-32.png`, `apple-touch-icon.png` y `og-cover.jpg`. Si tienen una versión vectorial (SVG, PDF o AI), se puede reemplazar el PNG para impresiones grandes.
- [ ] **Datos vigentes del curso** (`escuela.html` y bloque "Escuela" de `index.html`). Se tomaron de un flyer de 2023:
  - Modalidad presencial en Wilde.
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

- [ ] **Código postal.** No se muestra en el sitio. Las fuentes públicas muestran dos valores: B1875 y B1874BEO (OpenStreetMap). Confirmar cuál corresponde y si se agrega a la dirección y al JSON-LD.
- [ ] **Teléfonos y email vigentes:** WhatsApp +54 9 11 4418-0158, teléfono fijo 11 4418-0158 (se muestra sin +54) y `ligaarbitrossur@gmail.com`. Confirmar que el fijo sigue activo y quién atiende el WhatsApp.
- [ ] **Dirección de la sede:** Cangallo 6512, Wilde, partido de Avellaneda. Confirmar que las designaciones y los cursos se hacen ahí.
- [ ] **"Escribinos antes de acercarte".** Si la sede recibe visitas sin aviso, revisar esa frase en `contacto.html`.
- [ ] **Referencia de ubicación.** `contacto.html` dice "a pocos minutos del centro de Avellaneda". Si quieren una referencia más precisa (estación, colectivos, avenida), pasarla y se reemplaza.
- [ ] **Redacción sobre historia** (`nosotros.html`):
  - La liga se fundó en 1971 (año definido por la liga; ya no se muestra la fecha exacta).
  - "Más de 50 años de vigencia" (confirmado por la liga).
  - "La foto más antigua del archivo es de mayo de 1973", con Jorge Bagur.
  - ¿Hay más datos para ampliar la historia (sede anterior, torneos, presidentes, aniversarios)?
- [ ] **Récords o logros.** No se incluyeron. Si existen datos verificables, se pueden sumar.

## 3. Textos comerciales y alcance

- [x] **Cobertura:** CABA y AMBA (definido por la liga).
- [ ] **Torneos de verano en enero y febrero.** Confirmar que siguen trabajando esos meses.
- [ ] **Servicios listados:** ternas y equipos arbitrales, amistosos y pretemporada, ligas y torneos amateur/femeninos/de countries, sindicatos y empresas. Confirmar que todos siguen vigentes.
- [ ] **"Planillón y coordinación administrativa"**: el sitio menciona que se entrega planilla. Confirmar si es así en todos los torneos.
- [ ] **Aranceles y presupuestos.** El sitio no publica precios: propone pedir presupuesto por WhatsApp. Confirmar que esa es la modalidad.
- [ ] **Claims descartados.** A propósito no se usan frases como "mejores aranceles", "salida laboral garantizada" ni "avalados por AFA/IAF", porque no hay respaldo público. Si la liga puede probarlos, se evalúan antes de sumarlos.

## 4. Redes y canales

- [ ] **Instagram:** https://www.instagram.com/ligadearbitrosdelsur/
- [ ] **Facebook:** https://www.facebook.com/ligadearbitrosdelsur/
- [ ] Confirmar que ambas cuentas siguen activas y son las únicas oficiales.
- [x] **Link de Google Maps** de `contacto.html`: apunta al enlace corto oficial de la liga (`https://maps.app.goo.gl/8uFvpD4J1kBzraCY6`).

## 5. Publicación y SEO

- [ ] **Dominio final** (sugerencia: `ligadearbitrosdelsur.com.ar`, a chequear en nic.ar). Hoy `og:image` usa una ruta relativa; al publicar hay que pasarla a URL absoluta en las seis páginas.
- [ ] Agregar `og:url`, `link rel="canonical"` y `sitemap.xml` cuando exista dominio.
- [ ] En `index.html`, el JSON-LD usa dirección y redes. Si confirman código postal o coordenadas, se agregan.
- [ ] Si quieren medir visitas, definir herramienta (por ejemplo Plausible o Cloudflare Web Analytics) y avisar antes de instalar cookies o scripts de terceros.
- [ ] El formulario de `contacto.html` no tiene backend: arma un mensaje y abre WhatsApp. Si quieren recibir consultas por email o guardar datos, eso requiere un servicio externo y un aviso de privacidad.
- [ ] Tener a mano la versión final de estos datos permite actualizar el sitio sin tocar el diseño.
