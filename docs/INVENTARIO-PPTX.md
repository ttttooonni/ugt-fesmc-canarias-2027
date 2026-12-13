# Inventario de la presentación (PPTX)

Fuente: «Plan UGT FeSMC Canarias 2027 – Coordinación actualizada» (archivo .pptx de 108 MB facilitado por Toni el 13/12/2026). **El .pptx no se incluye en el repositorio.** Se ha descomprimido fuera del repositorio, se ha extraído el texto de las 23 diapositivas (no hay notas del orador), se han renderizado a PNG con LibreOffice y se ha inventariado `ppt/media` con ffprobe y Pillow. La procedencia se ha leído en los metadatos de cada archivo (manifiestos C2PA y etiquetas `aigc_info`).

## 1. Diapositiva → contenido y medios

| Diap. | Título | Medios en la diapositiva | Uso en el portal |
|---|---|---|---|
| 1 | Comunicación digital · Propuesta 2027 | image1 (logo UGT · FeSMC Canarias), image2 (maqueta de publicación), image3 (cartel Sindi y Cato «Últimas Elecciones Sindicales»), audio_player_button, ugt_inicio.mp3 | Lema y pilares → **Inicio (A)**. image3 → galería de Sindi y Cato y ficha «Elecciones sindicales» (Generado con IA · Ejemplo). image1 no se usa: se emplea el archivo oficial equivalente del repositorio de referencia. image2 y ugt_inicio.mp3: no se usan (ver §3). |
| 2 | Canales digitales | image1 | **Canales (C)** |
| 3 | Una estrategia regional | image1 | **Estrategia (B)**: ejes |
| 4 | Una Federación, muchas voces | image1 | **Estrategia (B)**: diagrama y mensaje destacado |
| 5 | Cinco líneas editoriales | image1 | **Líneas (D)**; UGT Creator Canarias → futuras ampliaciones; TikTok Live → tarjeta TikTok |
| 6 | Sindi y Cato: derechos laborales que se entienden | image10, image4, media1.mp4 | Textos → **Sindi y Cato (E)**. media1 → vídeo «Presentación de Sindi y Cato» (0:38). image10 → imagen principal del Inicio y galería. image4 no se usa (anuncia talleres con fechas sin confirmar). |
| 7 | Sindi y Cato: la realidad laboral | image14, media5.mp4 | media5 → vídeo «Sindi y Cato: la realidad laboral». Viñetas → situaciones laborales. |
| 8 | Historias de tus derechos | image19, media13.mp4 | Texto → tarjeta «Historias de tus derechos». Vídeo **no usado** (§3). |
| 9 | Servatur Altamar | image10*, media2.mp4 | Texto → ficha «Campañas de centros de trabajo» (sin medios). Vídeo **no usado**. |
| 10 | Campañas que visibilizan la acción sindical | image18, media12.mp4 | Concepto en la ficha de campañas. Vídeo **no usado**. |
| 11 | Tu sindicato, cerca de ti | image12, media3.mp4 | media3 → ficha «Servicios y atención sindical» (Generado con IA · Ejemplo · aviso de presentadora IA). |
| 12 | UGT en acción: contamos lo que hacemos | image13, media4.mp4 | Texto → **Actividad (G)** y ficha «UGT en acción». Vídeo **no usado**. |
| 13 | Acuerdo en el sector de limpieza | image6, media10.mp4 | Ficha «Acuerdos colectivos» sin medios. Vídeo y cartel **no usados**. |
| 14 | Voces desde el encuentro | image7, media11.mp4 | Concepto en «UGT en acción». Vídeo **no usado**. |
| 15 | Reportaje desde Maspalomas | image5, media9.mp4 | Ficha «Reportajes territoriales» sin medios. Vídeo **no usado**. |
| 16 | 29N · Las Palmas | image15, media6.mp4 | Ficha «Movilizaciones» sin medios. Vídeo **no usado**. |
| 17 | Formación sindical | image16, media7.mp4 | Texto → «Formación» en Actividad. Vídeo **no usado**. |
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
| media2.mp4 | 9 | HEVC · 720×1280 | 15,1 s | 5,6 MB | C2PA TikTok · IA | No usado |
| media3.mp4 | 11 | H.264 · 816×1104 | 15,0 s | 9,4 MB | C2PA Grok Imagine · IA | **Usado** → `ugt-gran-canaria-tu-sindicato-cerca.mp4` (1,88 MB, 720×974) |
| media4.mp4 | 12 | H.264 · 816×1104 | 15,0 s | 11,4 MB | C2PA Grok Imagine · IA | No usado |
| media5.mp4 | 7 | H.264 · 720×1264 | 15,0 s | 19,7 MB | C2PA Grok Imagine · IA | **Usado** → `sindi-y-cato-realidad-laboral.mp4` (4,81 MB) |
| media6.mp4 | 16 | H.264 · 478×850 | 15,0 s | 2,7 MB | **Sin metadatos de procedencia** | No usado |
| media7.mp4 | 17 | H.264 · 704×1248 | 15,0 s | 10,7 MB | C2PA Grok Imagine · IA | No usado |
| media8.mp4 | 18 | H.264 · 720×1280 | 10,0 s | 3,0 MB | C2PA Google · IA | **Usado** → `la-realidad-laboral-recreacion.mp4` (1,03 MB) |
| media9.mp4 | 15 | H.264 · 576×1024 | 57,2 s | 11,5 MB | C2PA TikTok · IA | No usado |
| media10.mp4 | 13 | HEVC · 944×1672 | 15,5 s | 4,2 MB | C2PA TikTok · IA | No usado |
| media11.mp4 | 14 | H.264 · 720×1280 | 10,0 s | 6,8 MB | C2PA Google · IA | No usado |
| media12.mp4 | 10 | H.264 · 576×1020 | 15,3 s | 2,7 MB | C2PA TikTok · IA | No usado |
| media13.mp4 | 8 | HEVC · 1080×1920 | 29,1 s | 12,0 MB | **Sin metadatos de procedencia** (editado con una app de montaje) | No usado |

Recodificación de los usados: H.264 High, yuv420p, CRF 26, ancho máximo 720 px, AAC 112 kb/s, `+faststart`, sin metadatos. Portadas: fotograma del propio vídeo en WebP de 540 px (`public/posters/`). Coincidencias con material ya auditado (SHA-256 idéntico): media2 = v10, media3 = v06, media4 = v08 y media7 = v02 del inventario de los 11 vídeos del 9/12/2026.

### Imágenes (17) y audio (1)

| Archivo | Tamaño · px | Qué es | Decisión |
|---|---|---|---|
| image1.png | 1536×275 | Logotipo UGT · FeSMC Canarias | No usado: se usa el archivo oficial `fesmc-canarias-color` (mismo logotipo) del repositorio de referencia, sin modificar |
| image2.png | 600×1100 | Maqueta de publicación «Derechos laborales» | No usado (no aporta información nueva) |
| image3.png | 865×1536 | Cartel ilustrado de Sindi y Cato «Últimas Elecciones Sindicales» | **Usado** (WebP 600 px), con etiquetas «Generado con IA» y «Ejemplo» |
| image4.png | 864×1536 | Cartel de Sindi y Cato con dos talleres y fechas | No usado: talleres sin confirmar |
| image5, 7, 13, 15, 17, 19 (.jpg) | 576–1080 px | Portadas de los vídeos 9, 11, 4, 6, 8 y 13 (personas fotorrealistas) | No usados (salvo como referencia; las portadas se regeneran del vídeo) |
| image6.jpg | 944×1672 | Cartel de un convenio de limpieza | No usado: acuerdo sin verificar |
| image10.jpg | 720×1280 | Sindi y Cato delante de una sede de UGT Canarias | **Usado**: imagen principal del Inicio y galería (WebP 720 px) y base de la imagen para compartir |
| image12, 14, 16, 18 (.jpg) | 576–816 px | Portadas de los vídeos 3, 5, 7 y 12 | No usados (portadas regeneradas desde el vídeo) |
| audio_player_button.png | 900×220 | Botón «Reproducir música» de la diapositiva | No usado (elemento de PowerPoint) |
| ugt_inicio.mp3 | 64,4 s | Canción «Una Voz, Ocho Islas» (C2PA Suno · IA) | No usado: termina presentando a una persona por su nombre (dato personal) y no es el recurso musical aprobado |

## 3. Material no usado y motivo

- **Recreaciones fotorrealistas de personas y actos** (media4, media9, media11; portadas image5, image7, image13): presentan reporteras, testimonios o asambleas generados con IA como si fueran cobertura real. Las reglas del proyecto impiden presentarlas como actividad real. media4 (= v08) anuncia además una huelga el «11 de noviembre», una fecha ya pasada.
- **Vídeos sin procedencia declarada con personas reconocibles** (media6, 29N; media13, «Historias de tus derechos»): no se puede saber si son personas reales o IA. Sin permiso de imagen, no se publican. **Pendiente de confirmar origen y permisos.**
- **Campañas con datos sin verificar**: media2 (Servatur Altamar, = v10: candidatura y mejoras no verificadas), media12 (UGT Santa Catalina Servicios: la propia diapositiva pide comprobar fecha, ámbito, entidad y vigencia), media10 e image6 (convenio de limpieza con CECAPYME, provincia de Las Palmas, 2027–2030: no se publica hasta verificarlo en fuente oficial).
- **Formación con fechas sin confirmar**: media7 (= v02, logo «UGT FeSMC Estatal») e image4.
- **ugt_inicio.mp3**: ver tabla.
- **Fotografías de personas reales**: no se ha identificado ninguna fotografía con procedencia de cámara; todas las imágenes de personas fotorrealistas son portadas de vídeos generados con IA o de procedencia desconocida (image15 e image19). Ninguna se publica.

## 4. Material del repositorio de referencia (`fesmc-canarias-presentacion`)

| Recurso | Uso |
|---|---|
| `assets/brand/fesmc-canarias-color-600.webp` | Cabecera e Inicio (sobre blanco) |
| `assets/brand/ugt-negativo-volumen-600.webp` | Pie y cierre (sobre rojo y oscuro) |
| `favicon.ico`, `apple-touch-icon.png` | Iconos del sitio (derivados del símbolo oficial sin alterar colores) |
| `assets/fonts/roboto-var-latin.woff2` | Tipografía Roboto alojada en el propio sitio |
| `assets/audio/mil-voces-un-corazon.mp3` | Recurso musical del proyecto (5,74 MB, sin modificar) |
