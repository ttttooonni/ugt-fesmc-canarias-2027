import { useEffect, useState } from 'react';
import Icono from './Icono.jsx';

export default function VolverArriba() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const subir = () => {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducir ? 'auto' : 'smooth' });
    document.getElementById('inicio')?.focus({ preventScroll: true });
  };
  return (
    <button
      type="button"
      className={'volver-arriba' + (visible ? ' volver-arriba--visible' : '')}
      onClick={subir}
      aria-label="Volver arriba"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <Icono nombre="ArrowUp" size={22} />
    </button>
  );
}
