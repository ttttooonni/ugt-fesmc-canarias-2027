# Inventario de la presentación (PPTX)

Fuente: «Plan UGT FeSMC Canarias 2027 – Coordinación actualizada» (archivo .pptx de 108 MB facilitado por Toni el 13/12/2026; actualizado el mismo día con el contenido validado). **El .pptx no se incluye en el repositorio.** Se ha descomprimido fuera del repositorio, se ha extraído el texto de las 23 diapositivas (no hay notas del orador), se han renderizado a PNG con LibreOffice y se ha inventariado `ppt/media` con ffprobe y Pillow. La procedencia se ha leído en los metadatos de cada archivo (manifiestos C2PA y etiquetas `aigc_info`).

## 1. Diapositiva → contenido y medios

| Diap. | Título | Medios en la diapositiva | Uso en el portal |
|---|---|---|---|
| 1 | Comunicación digital · Propuesta 2027 | image1 (logo UGT · FeSMC Canarias), image2 (maqueta de publicación), image3 (cartel Sindi y Cato «Últimas Elecciones Sindicales»), audio_player_button, ugt_inicio.mp3 | Lema y pilares → **Inicio (A)**. image3 → galería de Sindi y Cato y ficha «Elecciones sindicales». image1 no se usa: se emplea el archivo oficial equivalente. ugt_inicio.mp3 («Una Voz, Ocho Islas») → **Identidad sonora** (**añadido el 14/12/2026** por decisión del responsable). image2 no se usa. |
| 2 | Canales digitales | image1 | **Canales (C)** |
| 3 | Una estrategia regional | image1 | **Estrategia (B)**: ejes |
| 4 | Una Federación, muchas voces | image1 | **Estrategia (B)**: diagrama y mensaje destacado |
| 5 | Cinco líneas editoriales | image1 | **Líneas (D)**; UGT Creator Canarias → futuras ampliaciones; TikTok Live → tarjeta TikTok |
| 6 | Sindi y Cato: derechos laborales que se entienden | image10, image4, media1.mp4 | Textos → **Sindi y Cato (E)**. media1 → vídeo «Presentación de Sindi y Cato» (0:38). image10 → imagen principal del Inicio y galería. image4 no se usa (anuncia talleres con fechas sin confirmar). |
| 7 | Sindi y Cato: la realidad laboral | image14, media5.mp4 | media5 → vídeo «Sindi y Cato: la realidad laboral». Viñetas → situaciones laborales. |
| 8 | Historias de tus derechos | image19, media13.mp4 | Texto y vídeo → tarjeta «Historias de tus derechos» en Sindi y Cato (**añadido el 13/12/2026**, Generado con IA). image19 (portada) no se usa; la portada se regenera del vídeo. |
| 9 | Servatur Altamar | image10*, media2.mp4 | Texto y vídeo → ficha «Servatur Altamar» en Campañas de centros de trabajo (**añadido**; Generado con IA · Ejemplo). |
| 10 | Campañas que visibilizan la acción sindical | image18, media12.mp4 | Texto y vídeo → ficha «Lo que se consigue, se defiende» en Campañas de centros de trabajo (**añadido**; Generado con IA). |
| 11 | Tu sindicato, cerca de ti | image12, media3.mp4 | media3 → ficha «Servicios y atención sindical» (Generado con IA · Ejemplo · aviso de presentadora IA). |
| 12 | UGT en acción: contamos lo que hacemos | image13, media4.mp4 | Texto → **Actividad (G)**; texto y vídeo → ficha «UGT en acción» de la galería de campañas (**añadido 14/12/2026**; Generado con IA · Ejemplo). |
| 13 | Acuerdo en el sector de limpieza | image6, media10.mp4 | Texto con el lenguaje de la diapositiva y vídeo → ficha «Acuerdo en el sector de limpieza» en Acuerdos colectivos (**añadido**; Generado con IA). image6 es la portada del vídeo. |
| 14 | Voces desde el encuentro | image7, media11.mp4 | Texto y vídeo → bloque «Voces desde el encuentro» en **Actividad sindical** (**añadido 14/12/2026**; Generado con IA · Ejemplo). |
| 15 | Reportaje desde Maspalomas | image5, media9.mp4 | Texto y vídeo → ficha «Reportajes territoriales» (**añadido 14/12/2026**; Generado con IA · Ejemplo). |
| 16 | 29N · Las Palmas | image15, media6.mp4 | Texto y vídeo → ficha «29N · Las Palmas» en Movilizaciones (**añadido**; Generado con IA, con aviso de recreación). |
| 17 | Formación sindical | image16, media7.mp4 | Texto, vídeo e image4 (cartel con las dos fechas) → bloque «Formación» en Actividad sindical (**añadido**; Generado con IA). |
| 18 | La realidad laboral (recreación) | image17, media8.mp4 | media8 → ficha «Historias de derechos laborales» (Generado con IA · Ejemplo). |
| 19 | Rigor y seguridad | image1 | **Rigor (I)** |
| 20 | Planificación | image1 | **Planificación (H)** |
| 21 | Implantación | image1 | **Implantación (J)**, presentada como propuesta sujeta a aprobación |
| 22 | Evaluación | image1 | **Evaluación (K)**, sin cifras: «Pendiente de datos reales» |
| 23 | Comunicar también es defender derechos | image1 | **Propuesta (L)**, como documento para deliberación |

\* En la diapositiva 9 la imagen de portada del vídeo reutiliza image10.

## 2. Inventario técnico de `ppt/media`

### Vídeos (13)

| Archivo | Diap. | Códec · resolución | Duración | Tamaño | Procedencia declarada | Decisión |
|---|---|---|---:|---:|---|---|
| media1.mp4 | 6 | H.264 · 720×1280 | 38,1 s | 7,5 MB | Sin metadatos de procedencia; personajes ilustrados Sindi y Cato | **Usado** → `public/videos/sindi-y-cato-presentacion.mp4` (7,25 MB) |
| media2.mp4 | 9 | HEVC · 720×1280 | 15,1 s | 5,6 MB | C2PA TikTok · IA | **Usado (13/12/2026)** → `public/videos/servatur-altamar-campana.mp4` (3,01 MB) |
| media3.mp4 | 11 | H.264 · 816×1104 | 15,0 s | 9,4 MB | C2PA Grok Imagine · IA | **Usado** → `ugt-gran-canaria-tu-sindicato-cerca.mp4` (1,88 MB, 720×974) |
| media4.mp4 | 12 | H.264 · 816×1104 | 15,0 s | 11,4 MB | C2PA Grok Imagine · IA | **Usado (14/12/2026)** → `public/videos/ugt-en-accion-asamblea.mp4` (2,31 MB, 720×974) |
| media5.mp4 | 7 | H.264 · 720×1264 | 15,0 s | 19,7 MB | C2PA Grok Imagine · IA | **Usado** → `sindi-y-cato-realidad-laboral.mp4` (4,81 MB) |
| media6.mp4 | 16 | H.264 · 478×850 | 15,0 s | 2,7 MB | Sin metadatos de procedencia; **coincide con 79403.mp4 del ZIP auditado** (mismas imágenes; C2PA Grok Imagine · IA) | **Usado (13/12/2026)** → `public/videos/movilizacion-29n-las-palmas.mp4` (2,88 MB), etiquetado como IA y recreación |
| media7.mp4 | 17 | H.264 · 704×1248 | 15,0 s | 10,7 MB | C2PA Grok Imagine · IA | **Usado (13/12/2026)** → `public/videos/taller-formativo-enero.mp4` (3,16 MB) |
| media8.mp4 | 18 | H.264 · 720×1280 | 10,0 s | 3,0 MB | C2PA Google · IA | **Usado** → `la-realidad-laboral-recreacion.mp4` (1,03 MB) |
| media9.mp4 | 15 | H.264 · 576×1024 | 57,2 s | 11,5 MB | C2PA TikTok · IA | **Usado (14/12/2026)** → `public/videos/reportaje-maspalomas.mp4` (7,35 MB, 576×1024) |
| media10.mp4 | 13 | HEVC · 944×1672 | 15,5 s | 4,2 MB | C2PA TikTok · IA | **Usado (13/12/2026)** → `public/videos/acuerdo-limpieza-cecapyme.mp4` (1,37 MB, 720×1276) |
| media11.mp4 | 14 | H.264 · 720×1280 | 10,0 s | 6,8 MB | C2PA Google · IA | **Usado (14/12/2026)** → `public/videos/voces-desde-el-encuentro.mp4` (1,67 MB) |
| media12.mp4 | 10 | H.264 · 576×1020 | 15,3 s | 2,7 MB | C2PA TikTok · IA | **Usado (13/12/2026)** → `public/videos/santa-catalina-servicios-campana.mp4` (2,23 MB) |
| media13.mp4 | 8 | HEVC · 1080×1920 | 29,1 s | 12,0 MB | Sin metadatos de procedencia (editado con una app de montaje); aspecto sintético | **Usado (13/12/2026)** → `public/videos/historias-de-tus-derechos.mp4` (4,14 MB, 720×1280), etiquetado como IA |

Recodificación de los usados: H.264 High, yuv420p, CRF 26, ancho máximo 720 px, AAC 112 kb/s, `+faststart`, sin metadatos. Portadas: fotograma del propio vídeo en WebP de 540 px (`public/posters/`). Coincidencias con material ya auditado (SHA-256 idéntico): media2 = v10, media3 = v06, media4 = v08 y media7 = v02 del inventario de los 11 vídeos del 9/12/2026.

### Imágenes (17) y audio (1)

| Archivo | Tamaño · px | Qué es | Decisión |
|---|---|---|---|
| image1.png | 1536×275 | Logotipo UGT · FeSMC Canarias | No usado: se usa el archivo oficial `fesmc-canarias-color` (mismo logotipo) del repositorio de referencia, sin modificar |
| image2.png | 600×1100 | Maqueta de publicación «Derechos laborales» | No usado (no aporta información nueva) |
| image3.png | 865×1536 | Cartel ilustrado de Sindi y Cato «Últimas Elecciones Sindicales» | **Usado** (WebP 600 px), con etiquetas «Generado con IA» y «Ejemplo» |
| image4.png | 864×1536 | Cartel de Sindi y Cato con dos talleres y fechas | **Usado (13/12/2026)**: cartel en el bloque «Formación» (WebP 600 px) |
| image5, 7, 13, 15, 17, 19 (.jpg) | 576–1080 px | Portadas de los vídeos 9, 11, 4, 6, 8 y 13 (personas fotorrealistas) | No usados (salvo como referencia; las portadas se regeneran del vídeo) |
| image6.jpg | 944×1672 | Cartel de un convenio de limpieza | **Usado (13/12/2026)** como portada del vídeo de la ficha «Acuerdo en el sector de limpieza» (WebP 540 px) |
| image10.jpg | 720×1280 | Sindi y Cato delante de una sede de UGT Canarias | **Usado**: imagen principal del Inicio y galería (WebP 720 px) y base de la imagen para compartir |
| image12, 14, 16, 18 (.jpg) | 576–816 px | Portadas de los vídeos 3, 5, 7 y 12 | No usados (portadas regeneradas desde el vídeo) |
| audio_player_button.png | 900×220 | Botón «Reproducir música» de la diapositiva | No usado (elemento de PowerPoint) |
| ugt_inicio.mp3 | 64,4 s | Canción «Una Voz, Ocho Islas» (C2PA Suno · IA) | **Usado (14/12/2026)** → `public/audio/una-voz-ocho-islas.mp3` (1,03 MB, MP3 128 kb/s, sin carátula ni metadatos). Nombra a una persona al final. |

## 3. Validaciones del 13/12/2026 y material que sigue sin usarse

El **13/12/2026** el responsable de comunicación (Toni) indicó «Todo ok» y validó los puntos siguientes. Esa validación es una confirmación del responsable; **este repositorio no contiene documentación externa que la respalde** (autorizaciones, acuerdos, contratos ni licencias).

| Elemento | Validación | Dónde se publica |
|---|---|---|
| media6 (29N) y media13 («Historias de tus derechos») | Origen y permisos de imagen | Campañas › Movilizaciones; Sindi y Cato › Historias de tus derechos |
| media2 (Servatur Altamar) | Autorización de imagen y logotipos | Campañas › centros de trabajo (Ejemplo) |
| media12 (Santa Catalina) | Fecha, ámbito y vigencia, usando solo lo que dice la diapositiva | Campañas › centros de trabajo |
| media10 e image6 (convenio de limpieza con CECAPYME 2027–2030) | Acuerdo, con la redacción de la diapositiva | Campañas › Acuerdos colectivos |
| media7 e image4 (talleres de enero) | Talleres y fechas, tal como aparecen en el cartel | Actividad sindical › Formación |
| Presentadora generada con IA (UGT Gran Canaria) | Uso aprobado | Campañas › Servicios y atención sindical |
| Condiciones del plan de Suno de «Mil Voces, Un Corazón» | Aprobadas | Identidad sonora |
| Uso de los logotipos por la Oficina de la Marca | Aprobado | Todo el sitio |

### Observaciones sobre lo publicado (para el responsable)

- **media6**: sus imágenes coinciden con `79403.mp4` del ZIP auditado el 9/12/2026, un vídeo generado con IA (C2PA Grok Imagine) que recrea una manifestación con banderas de otra organización sindical. Por eso se publica con «Generado con IA» y el aviso «no es una grabación real de la manifestación», aunque la diapositiva la describa como cobertura.
- **media13**: no declara procedencia; por su aspecto de escena recreada se etiqueta como «Generado con IA». Se puede retirar la etiqueta si el responsable confirma otro origen.
- **media2**: el vídeo muestra durante unos segundos la lista de 12 apellidos de la candidatura y la fecha «9 de diciembre», ya pasada. Son contenidos del propio vídeo; se avisa de ello para que el responsable decida si se mantiene.
- **media7 / image4**: el cartel lleva el rótulo «UGT FESMC | Estatal» y los logotipos de ChatGPT y Gemini. Se publica sin modificar.
- **image6 / media10**: el cartel incluye las cifras y mejoras que aparecen en él; no se ha añadido ningún dato propio.
- Las fichas con material validado se etiquetan «Generado con IA» cuando el archivo lo declara (metadatos C2PA/aigc_info) o, en media6 y media13, por lo indicado arriba. «Ejemplo» solo se mantiene donde la propia diapositiva lo dice (Servatur Altamar) y en las piezas de demostración.

### Sigue sin usarse

- **media4** (reportera, «11 de noviembre»), **media9** (reportaje en Maspalomas) y **media11** (testimonio): recreaciones con IA de reporteras, testimonios y asambleas que podrían pasar por actividad real; no estaban entre los puntos validados. media4 (= v08) anuncia además una huelga en una fecha ya pasada.
- **ugt_inicio.mp3**: termina presentando a una persona por su nombre (dato personal) y no es el recurso musical aprobado.
- **Enlaces a redes sociales**: siguen vacíos hasta disponer de URL oficiales.
- **Referencias a la sentencia del TSJ** (7.500 € / 7.501 €): no se incluyen.
- **Fotografías de personas reales**: no se ha identificado ninguna con procedencia de cámara; las portadas de los vídeos no se usan como imágenes de página (las portadas web se regeneran desde cada vídeo).

## 4. Material del repositorio de referencia (`fesmc-canarias-presentacion`)

| Recurso | Uso |
|---|---|
| `assets/brand/fesmc-canarias-color-600.webp` | Cabecera e Inicio (sobre blanco) |
| `assets/brand/ugt-negativo-volumen-600.webp` | Pie y cierre (sobre rojo y oscuro) |
| `favicon.ico`, `apple-touch-icon.png` | Iconos del sitio (derivados del símbolo oficial sin alterar colores) |
| `assets/fonts/roboto-var-latin.woff2` | Tipografía Roboto alojada en el propio sitio |
| `assets/audio/mil-voces-un-corazon.mp3` | Recurso musical del proyecto (5,74 MB, sin modificar) |

## 5. Piezas añadidas el 14/12/2026

El responsable de comunicación decidió incluir las cuatro piezas que se habían dejado fuera, sabiendo los riesgos. Se publican como ejemplo y con la etiqueta «Generado con IA» cuando corresponde.

| Pieza | Diapositiva | Dónde | Observaciones |
|---|---|---|---|
| media4 | 12 | Campañas › «UGT en acción: contamos lo que hacemos» | Reportera generada con IA en una asamblea («Somos UGT»). Según la transcripción automática del inventario del 9/12/2026 (v08, archivo idéntico), anuncia una huelga general el «11 de noviembre», fecha ya pasada. Contenido sin editar. |
| media11 | 14 | Actividad sindical › «Voces desde el encuentro» | Testimonio generado con IA en un acto con asistentes; en la pantalla del fondo se lee «Organizar la militancia». |
| media9 | 15 | Campañas › «Reportajes territoriales» | Reportera generada con IA en un paseo de Maspalomas. La diapositiva indicaba «Material sujeto a revisión editorial y permisos». |
| ugt_inicio.mp3 | 1 | Identidad sonora, junto a «Mil Voces, Un Corazón» | Al final presenta por su nombre a «Antonio Guardia». |
