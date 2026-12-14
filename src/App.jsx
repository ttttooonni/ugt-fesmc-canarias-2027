import { useEffect, useState } from 'react';
import Encabezado from './components/Encabezado.jsx';
import Seccion from './components/Seccion.jsx';
import Icono from './components/Icono.jsx';
import Etiqueta from './components/Etiqueta.jsx';
import Reproductor from './components/Reproductor.jsx';
import VolverArriba from './components/VolverArriba.jsx';
import Pie from './components/Pie.jsx';
import * as C from './data/contenido.js';
import logo from './assets/brand/fesmc-canarias-color-600.webp';
import logoNegativo from './assets/brand/ugt-negativo-volumen-600.webp';

const imagenes = import.meta.glob('./assets/images/*.webp', { eager: true, import: 'default' });
const img = (nombre) => imagenes['./assets/images/' + nombre + '.webp'];

function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(ids[0]);
  useEffect(() => {
    const visibles = new Map();
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => visibles.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let mejor = null;
        for (const id of ids) if ((visibles.get(id) || 0) > 0) { mejor = id; break; }
        if (mejor) setActiva(mejor);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.01] },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return activa;
}

function useRevelar() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const els = document.querySelectorAll('.revelar');
    els.forEach((el) => el.classList.add('revelar--oculto'));
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.remove('revelar--oculto'); obs.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

const ids = C.navegacion.map((n) => n.id);

export default function App() {
  const activa = useSeccionActiva(ids);
  useRevelar();
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Encabezado enlaces={C.navegacion} activa={activa} />
      <main id="contenido">
        {/* A. INICIO */}
        <section id="inicio" className="hero" aria-labelledby="inicio-titulo" tabIndex={-1}>
          <div className="contenedor hero__rejilla">
            <div className="hero__texto">
              <img className="hero__logo" src={logo} alt="UGT FeSMC Canarias" width="600" height="114" />
              <p className="kicker">{C.sitio.estado}</p>
              <h1 id="inicio-titulo">{C.sitio.titulo}</h1>
              <p className="hero__lema">{C.sitio.lema}</p>
              <div className="hero__botones">
                <a className="boton boton--primario" href="#estrategia">Conoce el proyecto <Icono nombre="ArrowDown" size={18} /></a>
                <a className="boton boton--secundario" href="#campanas">Descubre nuestras iniciativas <Icono nombre="ArrowRight" size={18} /></a>
              </div>
            </div>
            <figure className="hero__imagen">
              <img src={img('sindi-y-cato-hero')} alt="Ilustración de Sindi y Cato, personajes de divulgación de UGT, delante de una sede de UGT Canarias" width="720" height="1280" fetchPriority="high" />
              <figcaption><Etiqueta tipo="ia" /> Sindi y Cato · personajes ficticios</figcaption>
            </figure>
          </div>
          <div className="contenedor pilares">
            {C.pilares.map((p) => (
              <article key={p.titulo} className="pilar revelar">
                <Icono nombre={p.icono} size={30} />
                <h2>{p.titulo}</h2>
                <p>{p.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* B. ESTRATEGIA */}
        <Seccion id="estrategia" kicker="Una estrategia común" titulo={C.estrategia.titulo} intro={C.estrategia.intro}>
          <div className="rejilla rejilla--4">
            {C.estrategia.ejes.map((e) => (
              <article key={e.titulo} className="tarjeta revelar">
                <span className="tarjeta__icono"><Icono nombre={e.icono} /></span>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </article>
            ))}
          </div>
          <ol className="diagrama revelar" aria-label="Diagrama de la coordinación regional">
            {C.estrategia.diagrama.map((d, i) => (
              <li key={d.titulo} className={'diagrama__paso' + (i === C.estrategia.diagrama.length - 1 ? ' diagrama__paso--final' : '')}>
                <strong>{d.titulo}</strong>
                <span>{d.texto}</span>
              </li>
            ))}
          </ol>
          <blockquote className="destacado revelar"><p>«{C.estrategia.destacado}»</p></blockquote>
        </Seccion>

        {/* C. CANALES */}
        <Seccion id="canales" kicker="Canales digitales" titulo="Tres redes, una estrategia común" intro={C.canalesNota} variante="seccion--gris">
          <div className="rejilla rejilla--3">
            {C.canales.map((c) => (
              <article key={c.nombre} className="tarjeta tarjeta--canal revelar">
                <span className="tarjeta__icono tarjeta__icono--grande"><Icono nombre={c.icono} size={30} /></span>
                <h3>{c.nombre}</h3>
                <p className="tarjeta__resumen">{c.resumen}</p>
                <p>{c.texto}</p>
              </article>
            ))}
          </div>
        </Seccion>

        {/* D. LÍNEAS EDITORIALES */}
        <Seccion id="lineas" kicker="Líneas editoriales" titulo="Cinco líneas editoriales para mantener el equilibrio" intro={C.lineasNotas[0]}>
          <div className="lineas">
            {C.lineas.map((l) => (
              <article key={l.n} className="linea revelar">
                <div className="linea__cabecera">
                  <span className="linea__n" aria-hidden="true">{l.n}</span>
                  <Icono nombre={l.icono} size={26} />
                  <h3>{l.titulo}</h3>
                </div>
                <p>{l.texto}</p>
                <div className="linea__detalle">
                  <div>
                    <h4>Ejemplos de publicaciones</h4>
                    <ul>{l.ejemplos.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                  <div>
                    <h4>Formatos recomendados</h4>
                    <ul className="chips">{l.formatos.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="nota"><Icono nombre="Info" size={16} /> {C.lineasNotas[1]}</p>
        </Seccion>

        {/* E. SINDI Y CATO */}
        <Seccion id="sindi-y-cato" kicker="Formato propio" titulo={C.sindiCato.titulo} intro={C.sindiCato.intro} variante="seccion--sindi">
          <div className="sindi__presentacion">
            <ul className="lista-check revelar">
              {C.sindiCato.claves.map((c) => <li key={c}><Icono nombre="CircleCheck" size={20} /> {c}</li>)}
            </ul>
            <div className="galeria revelar" role="group" aria-label="Galería de Sindi y Cato">
              <figure>
                <img src={img('sindi-y-cato-hero')} alt="Sindi y Cato delante de una sede de UGT Canarias" width="720" height="1280" loading="lazy" />
                <figcaption><Etiqueta tipo="ia" /></figcaption>
              </figure>
              <figure>
                <img src={img('sindi-y-cato-elecciones-ejemplo')} alt="Cartel con Sindi y Cato: «Últimas Elecciones Sindicales»" width="600" height="1066" loading="lazy" />
                <figcaption><Etiqueta tipo="ia" /> <Etiqueta tipo="ejemplo" /></figcaption>
              </figure>
            </div>
          </div>
          <h3 className="subtitulo">Vídeos</h3>
          <div className="rejilla rejilla--videos">
            {C.videosSindi.map((v) => <Reproductor key={v.id} medio={v} />)}
          </div>
          <h3 className="subtitulo">Situaciones laborales</h3>
          <div className="rejilla rejilla--3">
            {C.sindiCato.situaciones.map((s) => (
              <article key={s.titulo} className="tarjeta revelar">
                <span className="tarjeta__icono"><Icono nombre={s.icono} /></span>
                <h4>{s.titulo}</h4>
                <p>{s.texto}</p>
              </article>
            ))}
          </div>
          <div className="sindi__inferior">
            <div className="faq">
              <h3 className="subtitulo">Preguntas frecuentes</h3>
              {C.sindiCato.faq.map((q) => (
                <details key={q.p}>
                  <summary>{q.p}</summary>
                  <p>{q.r}</p>
                </details>
              ))}
            </div>
            <article className="tarjeta tarjeta--historias">
              <h3><Icono nombre="BookOpen" /> {C.sindiCato.historias.titulo}</h3>
              <p>{C.sindiCato.historias.texto}</p>
              <Reproductor medio={C.sindiCato.historias.video} />
            </article>
          </div>
        </Seccion>

        {/* F. CAMPAÑAS */}
        <Seccion id="campanas" kicker="Campañas y comunicación" titulo="Campañas que visibilizan la acción sindical" intro="Galería de proyectos de comunicación. Cada ficha muestra el tipo de pieza; los materiales de la presentación aparecen solo cuando su uso es apropiado y se marcan como ejemplo.">
          <div className="campanas">
            {C.campanas.map((c) => (
              <article key={c.id} className="ficha revelar">
                <div className="ficha__medio">
                  {c.video ? (
                    <Reproductor medio={c.video} />
                  ) : c.imagen ? (
                    <img src={img(c.imagen)} alt={c.imagenAlt} width="600" height="1066" loading="lazy" />
                  ) : (
                    <div className="ficha__vacio">
                      <Icono nombre={c.icono} size={40} />
                      <span>Espacio para vídeo</span>
                    </div>
                  )}
                </div>
                <div className="ficha__texto">
                  <div className="ficha__etiquetas">
                    {c.ia && !c.video && <Etiqueta tipo="ia" />}
                    {c.ejemplo && <Etiqueta tipo="ejemplo" />}
                    {c.pendiente && <Etiqueta tipo="pendiente" />}
                    {c.validado && <Etiqueta tipo="validado" />}
                  </div>
                  {c.categoria && <p className="ficha__categoria">{c.categoria}</p>}
                  <h3><Icono nombre={c.icono} size={22} /> {c.titulo}</h3>
                  <p>{c.descripcion}</p>
                  {c.puntos && <ul className="ficha__puntos">{c.puntos.map((x) => <li key={x}>{x}</li>)}</ul>}
                  {c.pendiente && <p className="nota">{c.pendiente}</p>}
                  {c.aviso && <p className="nota">{c.aviso}</p>}
                  {c.validado && <p className="nota">{c.validado}</p>}
                </div>
              </article>
            ))}
          </div>
        </Seccion>

        {/* G. ACTIVIDAD */}
        <Seccion id="actividad" kicker="Actividad sindical" titulo="UGT en acción: contamos lo que hacemos" intro={C.actividad.intro} variante="seccion--gris">
          <ul className="actividad">
            {C.actividad.tipos.map((t) => (
              <li key={t.titulo} className={'actividad__item revelar' + (t.texto ? ' actividad__item--ancho' : '')}>
                <Icono nombre={t.icono} size={28} />
                <span><strong>{t.titulo}</strong>{t.texto && <small>{t.texto}</small>}</span>
              </li>
            ))}
          </ul>
          <div className="formacion revelar">
            <div className="formacion__texto">
              <h3 className="subtitulo formacion__titulo"><Icono nombre="GraduationCap" size={26} /> {C.actividad.formacion.titulo}</h3>
              <p>{C.actividad.formacion.intro}</p>
              <ul className="lista-check">
                {C.actividad.formacion.puntos.map((x) => <li key={x}><Icono nombre="CircleCheck" size={20} /> {x}</li>)}
              </ul>
              <h4 className="formacion__h">Talleres formativos de enero</h4>
              <ul className="talleres">
                {C.actividad.formacion.talleres.map((t) => (
                  <li key={t.titulo}><strong>{t.titulo}</strong><span><Icono nombre="CalendarDays" size={16} /> {t.fecha}</span></li>
                ))}
              </ul>
              <p className="nota"><Icono nombre="Info" size={16} /> {C.actividad.formacion.fuente}</p>
            </div>
            <figure className="formacion__cartel">
              <img src={img(C.actividad.formacion.imagen)} alt={C.actividad.formacion.imagenAlt} width="600" height="1066" loading="lazy" />
              <figcaption><Etiqueta tipo="ia" /></figcaption>
            </figure>
            <Reproductor medio={C.actividad.formacion.video} />
          </div>
          <div className="voces revelar">
            <div className="voces__texto">
              <p className="ficha__categoria">{C.actividad.voces.categoria}</p>
              <h3 className="subtitulo voces__titulo">{C.actividad.voces.titulo}</h3>
              <p>{C.actividad.voces.intro}</p>
              <div className="ficha__etiquetas"><Etiqueta tipo="ejemplo" /></div>
              <ul className="lista-check">
                {C.actividad.voces.puntos.map((x) => <li key={x}><Icono nombre="CircleCheck" size={20} /> {x}</li>)}
              </ul>
            </div>
            <Reproductor medio={C.actividad.voces.video} />
          </div>
          <p className="nota"><Icono nombre="Image" size={16} /> {C.actividad.nota}</p>
        </Seccion>

        {/* H. PLANIFICACIÓN */}
        <Seccion id="planificacion" kicker="Planificación editorial" titulo="Un ritmo inicial, sostenible y revisable" intro={C.calendarioIntro}>
          <ol className="calendario" aria-label="Calendario semanal">
            {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => {
              const p = C.calendario.find((c) => c.dia === d);
              return (
                <li key={d} className={'calendario__dia' + (p ? ' calendario__dia--' + p.color : '')}>
                  <span className="calendario__nombre">{d}</span>
                  {p ? (
                    <>
                      <strong>{p.titulo}</strong>
                      <span className="calendario__texto">{p.texto}</span>
                    </>
                  ) : (
                    <span className="calendario__libre">Sin publicación fija</span>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="aviso-urgente revelar"><Icono nombre="TriangleAlert" size={22} /> <span><strong>Avisos urgentes:</strong> {C.avisosUrgentes}</span></p>
        </Seccion>

        {/* I. RIGOR */}
        <Seccion id="rigor" kicker="Rigor y seguridad editorial" titulo="Un circuito editorial que protege la credibilidad" intro={C.rigorIntro} variante="seccion--oscura">
          <ol className="circuito">
            {C.circuito.map((p) => (
              <li key={p.n} className="circuito__paso revelar">
                <span className="circuito__n">{p.n}</span>
                <Icono nombre={p.icono} size={26} />
                <strong>{p.titulo}</strong>
                <span>{p.texto}</span>
              </li>
            ))}
          </ol>
          <ul className="garantias">
            {C.garantias.map((g) => <li key={g.titulo}><Icono nombre={g.icono} size={20} /> {g.titulo}</li>)}
          </ul>
        </Seccion>

        {/* J. IMPLANTACIÓN */}
        <Seccion id="implantacion" kicker="Implantación 2027" titulo="Piloto de tres meses: aprender antes de escalar">
          <p className="banda-propuesta revelar"><Etiqueta tipo="propuesta" /> {C.implantacion.aviso}</p>
          <ol className="linea-tiempo">
            {C.implantacion.piloto.map((m) => (
              <li key={m.mes} className="linea-tiempo__hito revelar">
                <span className="linea-tiempo__mes">{m.mes}</span>
                <h3>{m.titulo}</h3>
                <ul>{m.tareas.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
          <p className="nota"><Icono nombre="FileCheck" size={16} /> {C.implantacion.entregable}</p>
          <h3 className="subtitulo">Evolución tras el piloto</h3>
          <ol className="evolucion">
            {C.implantacion.evolucion.map((e) => (
              <li key={e.periodo} className="revelar">
                <span className="evolucion__periodo">{e.periodo}</span>
                <strong>{e.titulo}</strong>
                <span>{e.texto}</span>
              </li>
            ))}
          </ol>
          <p className="nota">{C.implantacion.condicion}</p>
        </Seccion>

        {/* K. EVALUACIÓN */}
        <Seccion id="evaluacion" kicker="Evaluación" titulo="Medir utilidad, no solo seguidores" intro={C.evaluacionIntro} variante="seccion--gris">
          <div className="indicadores">
            {C.indicadores.map((k) => (
              <article key={k.titulo} className="indicador revelar">
                <Icono nombre={k.icono} size={28} />
                <h3>{k.titulo}</h3>
                <p>{k.texto}</p>
                <p className="indicador__valor">Pendiente de datos reales</p>
              </article>
            ))}
          </div>
          <p className="nota"><Icono nombre="Info" size={16} /> {C.evaluacionNota}</p>
        </Seccion>

        {/* L. PROPUESTA */}
        <section id="propuesta" className="propuesta" aria-labelledby="propuesta-titulo">
          <div className="contenedor">
            <img src={logoNegativo} alt="UGT" width="600" height="188" className="propuesta__logo" loading="lazy" />
            <p className="kicker kicker--claro">UGT FeSMC Canarias · Propuesta para deliberación</p>
            <h2 id="propuesta-titulo">{C.propuesta.lema}</h2>
            <p className="propuesta__texto">{C.propuesta.texto}</p>
            <h3>Acuerdos que se proponen</h3>
            <ul className="propuesta__acuerdos">
              {C.propuesta.acuerdos.map((a) => <li key={a}><Icono nombre="CircleCheck" size={22} /> {a}</li>)}
            </ul>
            <p className="propuesta__aviso"><Icono nombre="Info" size={18} /> {C.propuesta.aviso}</p>
          </div>
        </section>

        {/* Futuras mejoras e identidad sonora */}
        <section className="seccion" aria-labelledby="futuro-titulo">
          <div className="contenedor futuro">
            <div>
              <p className="kicker">Hoja de ruta</p>
              <h2 id="futuro-titulo">Futuras ampliaciones</h2>
              <p className="seccion__intro">Funciones previstas para una fase posterior. Todavía no existen ni están operativas.</p>
              <ul className="futuro__lista">
                {C.futuro.map((x) => (
                  <li key={x.titulo}>
                    <Icono nombre={x.icono} size={22} />
                    <span><strong>{x.titulo}</strong>{x.texto && <small>{x.texto}</small>}</span>
                    <Etiqueta tipo="futuro" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="sonora">
              <p className="kicker">Identidad sonora</p>
              <h2>{C.recursoMusical.titulo}</h2>
              <p>{C.recursoMusical.descripcion}</p>
              <Reproductor tipo="audio" medio={{ id: 'mil-voces', titulo: C.recursoMusical.titulo, src: C.recursoMusical.src, ia: true }} />
              <p className="nota"><Etiqueta tipo="validado" /> {C.recursoMusical.nota} {C.recursoMusical.validado}</p>
              <h3 className="sonora__segundo">{C.audioInicio.titulo}</h3>
              <p>{C.audioInicio.descripcion}</p>
              <Reproductor tipo="audio" medio={{ id: 'una-voz-ocho-islas', titulo: C.audioInicio.titulo, src: C.audioInicio.src, ia: true }} />
              <p className="nota"><Etiqueta tipo="ejemplo" /> {C.audioInicio.nota}</p>
            </div>
          </div>
        </section>
      </main>
      <Pie />
      <VolverArriba />
    </>
  );
}
