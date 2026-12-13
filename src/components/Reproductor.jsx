import { useEffect, useRef, useState } from 'react';
import Icono from './Icono.jsx';
import Etiqueta from './Etiqueta.jsx';

const base = import.meta.env.BASE_URL;

// Reproductor de vídeo o audio: controles nativos, sin reproducción automática,
// precarga solo de metadatos y mensaje de error con enlace de descarga.
// La portada y el archivo se piden cuando el reproductor se acerca a la pantalla,
// para no competir con la imagen principal en conexiones móviles lentas.
export default function Reproductor({ medio, tipo = 'video' }) {
  const [error, setError] = useState(false);
  const [cerca, setCerca] = useState(typeof IntersectionObserver === 'undefined');
  const ref = useRef(null);
  const src = base + medio.src;

  useEffect(() => {
    if (cerca || !ref.current) return undefined;
    const obs = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setCerca(true);
          obs.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [cerca]);

  const comun = {
    controls: true,
    preload: 'metadata',
    onError: () => setError(true),
    'aria-label': medio.titulo,
  };
  return (
    <figure ref={ref} className={'reproductor reproductor--' + tipo + (medio.orientacion ? ' reproductor--' + medio.orientacion : '')}>
      {tipo === 'video' ? (
        <video {...comun} playsInline poster={cerca && medio.poster ? base + medio.poster : undefined} data-medio={medio.id}>
          {cerca && <source src={src} type="video/mp4" onError={() => setError(true)} />}
        </video>
      ) : (
        <audio {...comun} data-medio={medio.id}>
          {cerca && <source src={src} type="audio/mpeg" onError={() => setError(true)} />}
        </audio>
      )}
      {error && (
        <p className="reproductor__error" role="alert">
          No se ha podido cargar «{medio.titulo}». Comprueba la conexión o{' '}
          <a href={src} download>
            descarga el archivo
          </a>
          .
        </p>
      )}
      <figcaption>
        <span className="reproductor__titulo">
          <Icono nombre={tipo === 'video' ? 'Video' : 'Music'} size={16} /> {medio.titulo}
        </span>
        {medio.ia && <Etiqueta tipo="ia" />}
        {medio.descripcion && <span className="reproductor__desc">{medio.descripcion}</span>}
      </figcaption>
    </figure>
  );
}
