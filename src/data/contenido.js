// Contenido editable del portal. Todos los textos proceden de la presentación
// «Plan UGT FeSMC Canarias 2027 – Coordinación actualizada» (23 diapositivas)
// y del prompt maestro del proyecto. No se incluyen cifras, fechas, convenios,
// representantes, direcciones, teléfonos ni enlaces oficiales que no consten en la fuente.

export const sitio = {
  nombre: 'UGT FeSMC Canarias',
  titulo: 'Comunicación Digital 2027',
  lema:
    'Una estrategia común para que el trabajo sindical se vea, se entienda y llegue a las personas trabajadoras de todas las islas.',
  estado: 'Propuesta 2027 · Documento para deliberación',
};

export const navegacion = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'estrategia', texto: 'Estrategia' },
  { id: 'canales', texto: 'Canales' },
  { id: 'lineas', texto: 'Líneas editoriales' },
  { id: 'sindi-y-cato', texto: 'Sindi y Cato' },
  { id: 'campanas', texto: 'Campañas' },
  { id: 'actividad', texto: 'Actividad' },
  { id: 'planificacion', texto: 'Planificación' },
  { id: 'rigor', texto: 'Rigor' },
  { id: 'implantacion', texto: 'Implantación' },
  { id: 'evaluacion', texto: 'Evaluación' },
  { id: 'propuesta', texto: 'Propuesta' },
];

export const pilares = [
  { icono: 'Megaphone', titulo: 'Informar', texto: 'Explicar derechos, convenios y actuaciones con información clara y contrastada.' },
  { icono: 'Network', titulo: 'Conectar', texto: 'Construir una voz regional reconocible con aportaciones de todas las islas.' },
  { icono: 'Scale', titulo: 'Defender derechos', texto: 'Reforzar la acción sindical: hacerla más visible, comprensible y accesible.' },
];

export const estrategia = {
  titulo: 'Una estrategia regional, no solo una gestión de redes',
  intro:
    'Propuesta de organización, contenidos y evaluación para los canales digitales de FeSMC Canarias. Conectar los canales que ya existen para dar coherencia y más alcance a la comunicación sindical.',
  ejes: [
    { icono: 'Eye', titulo: 'Visibilidad', texto: 'Mostrar el trabajo sindical de sectores, delegados y estructuras insulares.' },
    { icono: 'HeartHandshake', titulo: 'Utilidad', texto: 'Explicar derechos, convenios y actuaciones con información clara y contrastada a las personas trabajadoras.' },
    { icono: 'Network', titulo: 'Coordinación', texto: 'Coordinar sectores y territorios para que la comunicación avance en una misma dirección.' },
    { icono: 'MapPin', titulo: 'Todas las islas', texto: 'Una voz regional reconocible con aportaciones de cada isla.' },
  ],
  diagrama: [
    { titulo: 'Coordinación regional FeSMC Canarias', texto: 'Estrategia común · Calendario · Identidad · Contenidos compartidos' },
    { titulo: 'Sectores + territorios', texto: 'Convenios, campañas y actividad sindical · Noticias, presencia y realidad de cada isla' },
    { titulo: 'Intercambio de contenidos', texto: 'Intercambio bidireccional · Compartir · Coordinar · Amplificar' },
    { titulo: 'Instagram + Facebook + TikTok + Web', texto: 'Red de canales existentes' },
    { titulo: 'Mayor visibilidad y alcance', texto: 'Para las personas trabajadoras' },
  ],
  destacado: 'No necesitamos más cuentas. Necesitamos más coordinación.',
};

export const canales = [
  { icono: 'Camera', nombre: 'Instagram', resumen: 'Reels, historias y carruseles.', texto: 'Para explicar derechos, mostrar actividad y acercar la Federación.' },
  { icono: 'Newspaper', nombre: 'Facebook', resumen: 'Noticias, campañas, convocatorias y contenidos de servicio.', texto: 'Para informar y mantener el vínculo con la comunidad.' },
  { icono: 'Clapperboard', nombre: 'TikTok', resumen: 'Vídeos breves, Sindi y Cato y directos.', texto: 'Para divulgar derechos laborales con un lenguaje cercano. TikTok Live: directos con representantes para preguntas generales; anunciar, moderar y verificar.' },
];
export const canalesNota = 'Tres plataformas, una misma identidad: adaptar el formato sin perder rigor, coordinación ni voz sindical.';

export const lineas = [
  { n: 1, icono: 'Scale', titulo: 'Derechos laborales', texto: 'Preguntas frecuentes, permisos, jornada, salarios y prevención.',
    ejemplos: ['Respuesta a una duda frecuente sobre permisos', 'Explicación de un concepto de la nómina', 'Recordatorio de prevención de riesgos'],
    formatos: ['Carrusel', 'Reel breve', 'Sindi y Cato'] },
  { n: 2, icono: 'Users', titulo: 'Actividad sindical', texto: 'Visitas, reuniones, asambleas y actuaciones en empresas.',
    ejemplos: ['Crónica breve de una visita a un centro de trabajo', 'Resumen de una asamblea', 'Presentación de una actuación sindical'],
    formatos: ['Reportaje breve', 'Historias', 'Vídeo resumen'] },
  { n: 3, icono: 'Handshake', titulo: 'Convenios y negociación', texto: 'Procesos, reivindicaciones, acuerdos y resultados contrastados.',
    ejemplos: ['Estado de una negociación con fuente oficial', 'Explicación de lo que cambia con un acuerdo firmado', 'Calendario de un proceso negociador'],
    formatos: ['Carrusel informativo', 'Publicación de noticia', 'Directo moderado'] },
  { n: 4, icono: 'Vote', titulo: 'Campañas y participación', texto: 'Afiliación, elecciones sindicales, igualdad y movilización.',
    ejemplos: ['Invitación a participar en unas elecciones sindicales', 'Campaña de afiliación', 'Convocatoria de una movilización'],
    formatos: ['Vídeo de campaña', 'Cartel', 'Historias con enlace'] },
  { n: 5, icono: 'GraduationCap', titulo: 'Formación y servicio', texto: 'Talleres, recursos, orientación y vías de contacto.',
    ejemplos: ['Anuncio de un taller confirmado', 'Recurso descargable', 'Cómo y dónde pedir orientación'],
    formatos: ['Cartel', 'Carrusel', 'Publicación fijada'] },
];
export const lineasNotas = [
  'La selección de temas debe responder a prioridades sindicales y a información contrastada.',
  'Los ejemplos de publicaciones son orientativos: ilustran el tipo de contenido, no anuncian actividades concretas.',
];

export const sindiCato = {
  titulo: 'Sindi y Cato: derechos laborales que se entienden',
  intro: 'Una sección audiovisual complementaria para acercar la información sindical a situaciones cotidianas: «Sindi y Cato te lo cuentan».',
  claves: [
    'Situaciones laborales reconocibles y preguntas habituales.',
    'Vídeos breves, viñetas y explicaciones con lenguaje cercano.',
    'Humor respetuoso, sin perder rigor ni credibilidad.',
    'Personajes ficticios: no sustituyen a portavoces ni al asesoramiento sindical o profesional.',
  ],
  situaciones: [
    { icono: 'Briefcase', titulo: 'Situaciones reconocibles', texto: 'Escenas de distintos trabajos para acercar la divulgación laboral.' },
    { icono: 'ShieldCheck', titulo: 'Derechos, condiciones y prevención', texto: 'Temas laborales explicados con un lenguaje cercano.' },
    { icono: 'Smartphone', titulo: 'Piezas breves', texto: 'Formatos para Instagram, TikTok y Facebook.' },
  ],
  historias: {
    titulo: 'Historias de tus derechos',
    texto: 'Los derechos también tienen historias. Narrativa audiovisual para despertar interés, situaciones laborales y reflexión sobre los derechos, con contenido adaptable a distintas actividades y sectores.',
    nota: 'La pieza audiovisual de la presentación para este formato queda pendiente de confirmar su procedencia y permisos antes de publicarse.',
  },
  faq: [
    { p: '¿Quiénes son Sindi y Cato?', r: 'Son personajes ficticios de divulgación de UGT. Explican situaciones laborales cotidianas con un lenguaje cercano.' },
    { p: '¿Sustituyen al asesoramiento sindical?', r: 'No. Su función es divulgar y acercar los derechos laborales. Para un caso concreto hay que acudir al sindicato.' },
    { p: '¿Son personas reales?', r: 'No. Las imágenes y vídeos de Sindi y Cato están generados con inteligencia artificial y se identifican siempre como tales.' },
    { p: '¿Quién revisa lo que cuentan?', r: 'Cada pieza sigue el circuito editorial: los contenidos jurídicos y los generados con IA pasan revisión humana antes de publicarse.' },
  ],
};

// Medios: rutas relativas a /public. ia: true añade la etiqueta «Generado con IA».
export const videosSindi = [
  { id: 'sindi-presentacion', titulo: 'Presentación de Sindi y Cato', descripcion: 'Los personajes se presentan. Duración: 0:38.', src: 'videos/sindi-y-cato-presentacion.mp4', poster: 'posters/sindi-y-cato-presentacion.webp', ia: true, orientacion: 'vertical' },
  { id: 'sindi-realidad', titulo: 'Sindi y Cato: la realidad laboral', descripcion: 'Pieza breve con una situación laboral reconocible. Duración: 0:15.', src: 'videos/sindi-y-cato-realidad-laboral.mp4', poster: 'posters/sindi-y-cato-realidad-laboral.webp', ia: true, orientacion: 'vertical' },
];

export const campanas = [
  { id: 'elecciones', icono: 'Vote', titulo: 'Campañas de elecciones sindicales', descripcion: 'Piezas para animar a participar y dar a conocer las candidaturas de UGT.', imagen: 'sindi-y-cato-elecciones-ejemplo', imagenAlt: 'Cartel ilustrado de Sindi y Cato con el texto «Últimas Elecciones Sindicales»', ia: true, ejemplo: true },
  { id: 'centros', icono: 'Building2', titulo: 'Campañas de centros de trabajo', descripcion: 'Una campaña en un centro de trabajo que se convierte en comunicación: identidad, presentación del equipo e invitación a participar.', pendiente: 'El material de la presentación (campaña en un hotel) queda fuera hasta confirmar autorización de imagen, datos y vigencia.', ejemplo: true },
  { id: 'accion', icono: 'Users', titulo: 'UGT en acción', descripcion: 'Contamos lo que hacemos: reuniones, asambleas, jornadas, visitas y testimonios en reportajes breves.', pendiente: 'Las piezas de la presentación son recreaciones con IA de personas y actos; no se publican como actividad real. Se incorporarán grabaciones reales con autorización de imagen.' },
  { id: 'acuerdos', icono: 'Handshake', titulo: 'Acuerdos colectivos', descripcion: 'Dar visibilidad a los acuerdos y avances colectivos con información contrastada.', pendiente: 'La pieza sobre un convenio de limpieza no se publica hasta verificar el acuerdo, su ámbito, su vigencia y su contenido en fuente oficial.' },
  { id: 'servicios', icono: 'MapPin', titulo: 'Servicios y atención sindical', descripcion: 'Tu sindicato, cerca de ti: asesoramiento laboral y sindical, información sobre convenios y condiciones, defensa de derechos y atención.', video: { id: 'servicios-video', titulo: 'UGT Gran Canaria · Tu sindicato, cerca de ti', src: 'videos/ugt-gran-canaria-tu-sindicato-cerca.mp4', poster: 'posters/ugt-gran-canaria-tu-sindicato-cerca.webp', ia: true, orientacion: 'vertical' }, aviso: 'La presentadora es una persona generada con IA. Pendiente de validar su uso para una oficina real y la vigencia de los servicios.', ejemplo: true },
  { id: 'territorial', icono: 'Map', titulo: 'Reportajes territoriales', descripcion: 'La presencia sindical también se cuenta desde la calle y los espacios de nuestras islas.', pendiente: 'El reportaje de calle de la presentación muestra una reportera generada con IA; queda pendiente de revisión editorial y permisos.' },
  { id: 'movilizaciones', icono: 'Flag', titulo: 'Movilizaciones', descripcion: 'Mostrar la movilización, sus reivindicaciones y la participación de las personas trabajadoras.', pendiente: 'La pieza de la presentación no indica su procedencia y muestra personas reconocibles; queda pendiente de confirmar origen y permisos.' },
  { id: 'historias', icono: 'BookOpen', titulo: 'Historias de derechos laborales', descripcion: 'Una recreación audiovisual para acercar las consultas laborales al día a día: dudas, documentación, condiciones y convenio aplicable.', video: { id: 'historias-video', titulo: 'La realidad laboral · recreación', src: 'videos/la-realidad-laboral-recreacion.mp4', poster: 'posters/la-realidad-laboral-recreacion.webp', ia: true, orientacion: 'vertical' }, ejemplo: true },
];

export const actividad = {
  intro: 'Mostrar la actividad real de la organización también es comunicar. Formato: reportajes breves, entrevistas y vídeos resumen para Instagram, Facebook y TikTok.',
  tipos: [
    { icono: 'Users', titulo: 'Reuniones' },
    { icono: 'Megaphone', titulo: 'Asambleas' },
    { icono: 'CalendarDays', titulo: 'Jornadas y encuentros' },
    { icono: 'Building2', titulo: 'Visitas a centros de trabajo' },
    { icono: 'GraduationCap', titulo: 'Formación', texto: 'Delegados y delegadas que se forman para defender mejor: herramientas digitales e IA, comunicación sindical, excedencias.' },
    { icono: 'Mic', titulo: 'Testimonios' },
    { icono: 'MapPin', titulo: 'Participación territorial' },
  ],
  nota: 'Esta sección mostrará fotografías y vídeos reales de actividad sindical cuando se disponga de la autorización de imagen de las personas que aparecen.',
};

export const calendario = [
  { dia: 'Martes', titulo: 'Conoce tus derechos', texto: 'Convenios, salarios, permisos, prevención y respuestas a dudas frecuentes.', color: 'rojo' },
  { dia: 'Jueves', titulo: 'FeSMC en acción', texto: 'Campañas, formación, movilizaciones, visitas y actividad sindical en las islas.', color: 'azul' },
  { dia: 'Sábado', titulo: 'Historias que conectan', texto: 'Sindi y Cato, memoria sindical, conquistas laborales y testimonios.', color: 'amarillo' },
];
export const calendarioIntro = 'Tres publicaciones fijas por semana: una programación reconocible, sostenible y adaptable a la actualidad.';
export const avisosUrgentes = 'Los avisos urgentes y las noticias relevantes se publicarán cualquier día, con información verificada y sin esperar al calendario.';

export const circuito = [
  { n: '01', icono: 'ClipboardList', titulo: 'Recopilar', texto: 'Fuente, fecha, contexto y persona responsable.' },
  { n: '02', icono: 'PenLine', titulo: 'Preparar', texto: 'Redactar y adaptar al canal y al público.' },
  { n: '03', icono: 'Search', titulo: 'Verificar', texto: 'Contrastar datos, normas, cifras y enlaces.' },
  { n: '04', icono: 'BadgeCheck', titulo: 'Validar', texto: 'Revisar contenido sensible y criterio institucional.' },
  { n: '05', icono: 'Send', titulo: 'Publicar', texto: 'Difundir con permisos y atribuciones correctas.' },
  { n: '06', icono: 'ChartLine', titulo: 'Evaluar', texto: 'Medir resultados y registrar correcciones.' },
];
export const garantias = [
  { icono: 'Lock', titulo: 'Protección de datos' },
  { icono: 'Image', titulo: 'Derechos de imagen' },
  { icono: 'ShieldCheck', titulo: 'Confidencialidad' },
  { icono: 'Landmark', titulo: 'Fuentes oficiales' },
  { icono: 'UserCheck', titulo: 'Revisión humana de contenidos jurídicos y generados con IA' },
];
export const rigorIntro = 'La rapidez nunca debe estar por encima de la verificación, la privacidad y la coherencia institucional. Contrastar con el Plan Integral, el Decálogo y fuentes oficiales vigentes.';

export const implantacion = {
  aviso: 'Propuesta de implantación gradual, sujeta a aprobación y a la disponibilidad de recursos. La coordinación regional organiza; sectores e islas aportan información y materiales autorizados.',
  piloto: [
    { mes: 'Mes 1', titulo: 'Preparar', tareas: ['Revisión de canales y accesos', 'Plantillas e identidad', 'Responsables y validación'] },
    { mes: 'Mes 2', titulo: 'Activar', tareas: ['Publicación regular', 'Coordinación sectorial e insular', 'Primer seguimiento'] },
    { mes: 'Mes 3', titulo: 'Evaluar', tareas: ['Revisión de métricas', 'Incidencias y aprendizajes', 'Propuesta de continuidad'] },
  ],
  entregable: 'Entregable final del piloto: informe breve con actividad, resultados, incidencias y recomendación de continuidad.',
  evolucion: [
    { periodo: 'Meses 4–6', titulo: 'Consolidación', texto: 'Consolidar calendario, referentes y biblioteca.' },
    { periodo: 'Meses 7–9', titulo: 'Ampliación', texto: 'Ampliar formatos y participación territorial.' },
    { periodo: 'Meses 10–12', titulo: 'Evaluación y planificación', texto: 'Revisar impacto y planificar el siguiente ciclo.' },
  ],
  condicion: 'Cada fase depende de resultados, capacidad operativa y validación organizativa.',
};

export const indicadores = [
  { icono: 'Activity', titulo: 'Actividad', texto: 'Publicaciones realizadas y regularidad.' },
  { icono: 'Radio', titulo: 'Alcance', texto: 'Personas alcanzadas y visualizaciones.' },
  { icono: 'MessageCircle', titulo: 'Interés', texto: 'Retención, compartidos, guardados y comentarios.' },
  { icono: 'HeartHandshake', titulo: 'Servicio', texto: 'Consultas recibidas y derivaciones adecuadas.' },
  { icono: 'Users', titulo: 'Participación', texto: 'Aportaciones de sectores e islas.' },
];
export const evaluacionIntro = 'Medir utilidad, no solo seguidores. Indicadores propuestos: las metas numéricas se fijarán después de conocer la línea base de cada canal.';
export const evaluacionNota = 'No fijar objetivos de crecimiento sin datos de partida; comparar por canal y formato.';

export const propuesta = {
  lema: 'Comunicar también es defender derechos',
  texto: 'Que el trabajo sindical se vea, se entienda y llegue a las personas trabajadoras de todas las islas.',
  acuerdos: ['Aprobar el piloto', 'Designar responsables', 'Activar referentes', 'Evaluar al cierre'],
  aviso: 'Documento de propuesta para deliberación. Los acuerdos que aquí se enumeran se proponen; no han sido adoptados.',
};

export const futuro = [
  { icono: 'FolderOpen', titulo: 'Gestor de publicaciones' },
  { icono: 'Library', titulo: 'Biblioteca de recursos gráficos' },
  { icono: 'CalendarRange', titulo: 'Calendario colaborativo' },
  { icono: 'LayoutDashboard', titulo: 'Panel de coordinación insular' },
  { icono: 'Bot', titulo: 'Integración de UGT Creator Canarias', texto: 'Asistente de IA basado en el Plan Integral y el Decálogo de Comunicación de UGT para investigar, verificar y crear contenidos.' },
];

export const recursoMusical = {
  titulo: 'Mil Voces, Un Corazón',
  descripcion: 'Recurso musical del proyecto. No es un himno oficial.',
  src: 'audio/mil-voces-un-corazon.mp3',
  nota: 'Canción generada con IA (Suno). Pendiente de confirmar las condiciones de uso del plan de Suno.',
};
