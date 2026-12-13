import { useEffect, useRef, useState } from 'react';
import Icono from './Icono.jsx';
import logo from '../assets/brand/fesmc-canarias-color-600.webp';

export default function Encabezado({ enlaces, activa }) {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!abierto) return undefined;
    document.body.classList.add('sin-scroll');
    const primero = panel.current?.querySelector('a');
    primero?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
      if (e.key === 'Tab' && panel.current) {
        const foco = [boton.current, ...panel.current.querySelectorAll('a')];
        const i = foco.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          foco[foco.length - 1].focus();
        } else if (!e.shiftKey && i === foco.length - 1) {
          e.preventDefault();
          foco[0].focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('sin-scroll');
      document.removeEventListener('keydown', onKey);
    };
  }, [abierto]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const cerrar = () => mq.matches && setAbierto(false);
    mq.addEventListener('change', cerrar);
    return () => mq.removeEventListener('change', cerrar);
  }, []);

  return (
    <header className="encabezado">
      <div className="contenedor encabezado__barra">
        <a className="encabezado__marca" href="#inicio" aria-label="UGT FeSMC Canarias · Ir al inicio">
          <img src={logo} alt="UGT FeSMC Canarias" width="600" height="114" />
        </a>
        <nav className="nav-escritorio" aria-label="Secciones">
          <ul>
            {enlaces.map((e) => (
              <li key={e.id}>
                <a href={'#' + e.id} aria-current={activa === e.id ? 'true' : undefined}>
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          ref={boton}
          type="button"
          className="boton-menu"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto((v) => !v)}
        >
          <Icono nombre={abierto ? 'X' : 'Menu'} size={26} />
          <span className="visualmente-oculto">{abierto ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>
      </div>
      <nav
        id="menu-movil"
        ref={panel}
        className={'menu-movil' + (abierto ? ' menu-movil--abierto' : '')}
        aria-label="Secciones (menú móvil)"
        hidden={!abierto}
      >
        <ul>
          {enlaces.map((e) => (
            <li key={e.id}>
              <a href={'#' + e.id} aria-current={activa === e.id ? 'true' : undefined} onClick={() => setAbierto(false)}>
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
