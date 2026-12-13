export default function Seccion({ id, kicker, titulo, intro, children, variante = '' }) {
  return (
    <section id={id} className={'seccion ' + variante} aria-labelledby={id + '-titulo'}>
      <div className="contenedor">
        <header className="seccion__cabecera revelar">
          {kicker && <p className="kicker">{kicker}</p>}
          <h2 id={id + '-titulo'}>{titulo}</h2>
          {intro && <p className="seccion__intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
