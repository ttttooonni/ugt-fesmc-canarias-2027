# UGT FeSMC Canarias · Comunicación Digital 2027

Portal web de la propuesta de comunicación digital de UGT FeSMC Canarias para 2027:

> «Una estrategia común para que el trabajo sindical se vea, se entienda y llegue a las personas trabajadoras de todas las islas».

Está elaborado a partir de la presentación «Plan UGT FeSMC Canarias 2027 – Coordinación actualizada» y del prompt maestro del proyecto. **Es un documento de propuesta para deliberación**: la implantación y los acuerdos que aparecen están sujetos a aprobación.

## Tecnología

- React 19 + Vite 8, con JavaScript y CSS moderno (sin preprocesadores).
- Iconos [Lucide](https://lucide.dev) (`lucide-react`); solo se importan los que se usan.
- Sitio estático: sin backend, sin bases de datos y sin servicios de terceros. La tipografía Roboto se aloja en el propio sitio.
- Publicación en GitHub Pages mediante GitHub Actions (`.github/workflows/deploy.yml`).

## Ejecutar en local

Requisitos: Node.js 20 o superior y npm.

```bash
npm ci          # instala las dependencias exactas del package-lock.json
npm run dev     # servidor de desarrollo: http://localhost:5173/ugt-fesmc-canarias-2027/
npm run build   # genera la web estática en dist/
npm run preview # sirve dist/ en http://localhost:4173/ugt-fesmc-canarias-2027/
```

## Cómo publicarlo en GitHub Pages

GitHub Pages **todavía no está activado**. Para publicar:

1. En el repositorio, ve a **Settings → Pages** y, en **Build and deployment → Source**, elige **GitHub Actions**.
2. Revisa y fusiona en `main` el Pull Request de la rama `desarrollo/portal-2027`.
3. El flujo «Desplegar en GitHub Pages» se ejecuta con cada push a `main` (también se puede lanzar a mano desde **Actions → Desplegar en GitHub Pages → Run workflow**).
4. La web quedará en `https://ttttooonni.github.io/ugt-fesmc-canarias-2027/`. Comprueba que carga, que los vídeos se reproducen y que no hay errores antes de darla por publicada.

Si se cambia el nombre del repositorio, hay que actualizar `base` en `vite.config.js` y las URL absolutas (canonical y Open Graph) de `index.html`.

## Estructura

```
├── .github/workflows/deploy.yml   # despliegue oficial (actions/deploy-pages)
├── docs/INVENTARIO-PPTX.md        # diapositiva → contenido y medios; material descartado y motivo
├── index.html                     # metadatos SEO, canonical y Open Graph
├── public/
│   ├── videos/                    # vídeos H.264 comprimidos (faststart)
│   ├── posters/                   # portadas WebP de los vídeos
│   ├── audio/                     # recurso musical del proyecto
│   └── og-portal-2027.jpg, favicon.ico, apple-touch-icon.png
├── src/
│   ├── main.jsx                   # arranque y regla «un solo medio a la vez»
│   ├── App.jsx                    # secciones A–L y futuras ampliaciones
│   ├── components/                # Encabezado, Seccion, Reproductor, Etiqueta, Icono, VolverArriba, Pie
│   ├── data/contenido.js          # TODOS los textos editables
│   ├── config/redes.js            # enlaces a redes sociales (vacíos hasta configurarlos)
│   ├── assets/brand/              # logotipos oficiales (sin modificar)
│   ├── assets/images/             # imágenes optimizadas (WebP)
│   ├── assets/fonts/              # Roboto variable (latín)
│   └── styles/global.css          # estilos globales y paleta
└── vite.config.js                 # base: '/ugt-fesmc-canarias-2027/'
```

## Secciones

| | Sección | Contenido |
|---|---|---|
| A | Inicio | Logotipo, título, lema, botones «Conoce el proyecto» y «Descubre nuestras iniciativas», imagen de Sindi y Cato y bloques Informar · Conectar · Defender derechos |
| B | Una estrategia común | Visibilidad, utilidad, coordinación y todas las islas; diagrama de coordinación regional; «No necesitamos más cuentas. Necesitamos más coordinación» |
| C | Canales digitales | Instagram, Facebook y TikTok |
| D | Cinco líneas editoriales | Icono, descripción, ejemplos orientativos y formatos recomendados |
| E | Sindi y Cato | Presentación, galería, vídeos, situaciones laborales, preguntas frecuentes e «Historias de tus derechos» |
| F | Campañas y comunicación | 9 fichas: 7 con imagen o vídeo y 2 con espacio para vídeo (UGT en acción y Reportajes territoriales) |
| G | Actividad sindical | Reuniones, asambleas, jornadas, visitas, formación (con los talleres de enero), testimonios y participación territorial |
| H | Planificación editorial | Calendario semanal (martes, jueves y sábado) y avisos urgentes |
| I | Rigor y seguridad | Circuito de 6 pasos y garantías |
| J | Implantación 2027 | Piloto de 3 meses y evolución posterior, **como propuesta sujeta a aprobación** |
| K | Evaluación | 5 indicadores **pendientes de datos reales**, sin cifras |
| L | Propuesta y acuerdos | «Comunicar también es defender derechos» y acuerdos **propuestos**, para deliberación |

Funcionalidades: navegación fija con sección activa, menú móvil (cierre con Escape, foco atrapado y devuelto al botón), enlace para saltar al contenido, tarjetas con animación ligera (desactivada con `prefers-reduced-motion`), reproductores con controles, `playsinline`, `preload="metadata"`, portada, sin reproducción automática, aviso de error con `role="alert"` y enlace de descarga, y un solo medio sonando a la vez; botón para volver arriba; pie institucional; enlaces a redes configurables.

## Editar contenidos

- Textos: `src/data/contenido.js`.
- Redes sociales: `src/config/redes.js`. Las URL están **vacías a propósito**; mientras lo estén, el pie muestra «enlace pendiente de configurar». Escribe solo direcciones oficiales comprobadas.
- Vídeos nuevos: H.264 + AAC con `-movflags +faststart`, idealmente < 15 MB (nunca > 100 MB; no se usa Git LFS). Ejemplo:
  `ffmpeg -i original.mp4 -map_metadata -1 -c:v libx264 -crf 26 -preset slow -vf "scale='min(720,iw)':-2" -c:a aac -b:a 112k -movflags +faststart public/videos/nombre.mp4`

## Identidad visual

- Logotipos: archivos **oficiales** tomados del repositorio `fesmc-canarias-presentacion` (`assets/brand/`), usados sin redibujar, recolorear ni deformar. UGT FeSMC Canarias a color solo sobre blanco (no existe versión en negativo); sobre rojo u oscuro se usa el negativo de UGT.
- Rojo UGT **#E4002B** (oficial, manual de marca UGT). Blanco #FFFFFF. Textos #1E2126 y grises de apoyo (elección de diseño, no oficiales).
- **Azul #3263AC y amarillo #F0E50F**: muestreados por recuento de píxeles en el logotipo oficial de UGT FeSMC Canarias (`fesmc-canarias-color.png`, franja de la bandera de Canarias), que es el mismo que aparece en la presentación (`ppt/media/image1.png`). Se usan solo como acentos complementarios. No son códigos corporativos publicados por la Oficina de la Marca. La presentación usa además #0069AA y #DCA519 en la diapositiva 20 (calendario); no se han usado.
- Tipografía: Roboto (alternativa a Panton indicada en el manual de UGT), licencia SIL OFL 1.1.

## Procedencia de los recursos

| Recurso | Origen | Notas |
|---|---|---|
| `public/videos/sindi-y-cato-presentacion.mp4` | PPTX, diap. 6 (media1) | Generado con IA (personajes ficticios). 7,25 MB |
| `public/videos/sindi-y-cato-realidad-laboral.mp4` | PPTX, diap. 7 (media5) | C2PA Grok Imagine · IA. 4,81 MB |
| `public/videos/ugt-gran-canaria-tu-sindicato-cerca.mp4` | PPTX, diap. 11 (media3) | C2PA Grok Imagine · IA; presentadora sintética. 1,88 MB |
| `public/videos/la-realidad-laboral-recreacion.mp4` | PPTX, diap. 18 (media8) | C2PA Google · IA. 1,03 MB |
| `public/videos/servatur-altamar-campana.mp4` | PPTX, diap. 9 (media2) | C2PA TikTok · IA. 3,01 MB. Validado 13/12/2026 |
| `public/videos/santa-catalina-servicios-campana.mp4` | PPTX, diap. 10 (media12) | C2PA TikTok · IA. 2,23 MB. Validado 13/12/2026 |
| `public/videos/acuerdo-limpieza-cecapyme.mp4` | PPTX, diap. 13 (media10; portada image6) | C2PA TikTok · IA. 1,37 MB. Validado 13/12/2026 |
| `public/videos/movilizacion-29n-las-palmas.mp4` | PPTX, diap. 16 (media6) | Coincide con un vídeo generado con IA (ZIP del 9/12/2026). 2,88 MB. Validado 13/12/2026 |
| `public/videos/taller-formativo-enero.mp4` | PPTX, diap. 17 (media7) | C2PA Grok Imagine · IA. 3,16 MB. Validado 13/12/2026 |
| `public/videos/historias-de-tus-derechos.mp4` | PPTX, diap. 8 (media13) | Sin metadatos de procedencia; etiquetado como IA. 4,14 MB. Validado 13/12/2026 |
| `src/assets/images/talleres-enero-cartel.webp` | PPTX, image4 | Cartel de los talleres, sin modificar |
| `public/videos/ugt-en-accion-asamblea.mp4` | PPTX, diap. 12 (media4) | C2PA Grok Imagine · IA. 2,31 MB. Añadido 14/12/2026 |
| `public/videos/voces-desde-el-encuentro.mp4` | PPTX, diap. 14 (media11) | C2PA Google · IA. 1,67 MB. Añadido 14/12/2026 |
| `public/videos/reportaje-maspalomas.mp4` | PPTX, diap. 15 (media9) | C2PA TikTok · IA. 7,35 MB. Añadido 14/12/2026 |
| `public/audio/una-voz-ocho-islas.mp3` | PPTX, diap. 1 (ugt_inicio.mp3) | C2PA Suno · IA. 1,03 MB. Añadido 14/12/2026 |
| `public/posters/*.webp` | Fotograma de cada vídeo | — |
| `src/assets/images/sindi-y-cato-hero.webp` | PPTX, image10 | Ilustración IA de Sindi y Cato |
| `src/assets/images/sindi-y-cato-elecciones-ejemplo.webp` | PPTX, image3 | Cartel IA, marcado como ejemplo |
| `public/og-portal-2027.jpg` | Composición: logotipo oficial UGT en negativo + image10 + texto | Imagen para compartir 1200×630 |
| `public/audio/mil-voces-un-corazon.mp3` | Repositorio de referencia | Suno · IA. Recurso musical del proyecto, no himno oficial |
| Logotipos, favicon, Roboto | Repositorio de referencia | Ver tabla de identidad |

El detalle diapositiva por diapositiva y el material descartado están en [`docs/INVENTARIO-PPTX.md`](docs/INVENTARIO-PPTX.md).

## Validaciones y pendientes

### Validado por el responsable de comunicación (13/12/2026)

Toni, responsable de comunicación, indicó «Todo ok» el 13/12/2026 sobre los puntos siguientes. Es una confirmación del responsable: **el repositorio no incluye documentación externa que la respalde**.

- Origen y permisos de imagen de media6 (29N) y media13 («Historias de tus derechos»).
- Autorización de imagen y logotipos de Servatur Altamar (media2).
- Fecha, ámbito y vigencia de la campaña de Santa Catalina (media12), usando solo lo que dice la diapositiva.
- Convenio de limpieza con CECAPYME 2027–2030 (media10 e image6), con la redacción de la diapositiva.
- Talleres de enero (media7 e image4), con las fechas del cartel.
- Presentadora generada con IA para la oficina de UGT Gran Canaria.
- Condiciones de uso del plan de Suno para «Mil Voces, Un Corazón».
- Uso de los logotipos por la Oficina de la Marca.

Observaciones sobre este material (media6 coincide con un vídeo generado con IA, media2 muestra una lista de apellidos y una fecha pasada, el cartel de los talleres lleva el rótulo «Estatal», etc.) en [`docs/INVENTARIO-PPTX.md`](docs/INVENTARIO-PPTX.md#3-validaciones-del-13122026-y-material-que-sigue-sin-usarse).

### Sigue pendiente

- **Redes sociales**: facilitar las URL oficiales para `src/config/redes.js` (siguen vacías).
- **Contenido jurídico**: no se incluye ninguna referencia a la sentencia del TSJ (la cifra de 7.500 € frente a 7.501 € no está resuelta); cualquier referencia jurídica debe contrastarse antes de publicarse.
- **Piezas añadidas el 14/12/2026**: por decisión del responsable de comunicación se publicaron media4, media9, media11 y `ugt_inicio.mp3` como ejemplo. Siguen las observaciones de contenido (media4 anuncia una huelga el «11 de noviembre», fecha ya pasada; el audio nombra a una persona) recogidas en `docs/INVENTARIO-PPTX.md`.
- **Actividad real**: «UGT en acción» y «Reportajes territoriales» muestran ahora recreaciones generadas con IA marcadas como ejemplo; para sustituirlas harían falta grabaciones reales con autorización de imagen. La web no publica fotografías de personas reales.
- **Indicadores**: incorporar datos reales cuando exista una línea base por canal.
- **Originales vectoriales** de los logotipos y versión en negativo de FeSMC Canarias, si existen.

## Futuras mejoras (no operativas)

Documentadas como trabajo futuro; **no existen todavía** ni se simulan en la web:

- Gestor de publicaciones.
- Biblioteca de recursos gráficos.
- Calendario colaborativo.
- Panel de coordinación insular.
- Integración de UGT Creator Canarias (asistente de IA basado en el Plan Integral y el Decálogo de Comunicación de UGT).
