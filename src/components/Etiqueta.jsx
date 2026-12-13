import Icono from './Icono.jsx';

const tipos = {
  ia: { texto: 'Generado con IA', icono: 'Sparkles' },
  ejemplo: { texto: 'Ejemplo', icono: 'Info' },
  pendiente: { texto: 'Pendiente de validar', icono: 'TriangleAlert' },
  validado: { texto: 'Validado', icono: 'BadgeCheck' },
  propuesta: { texto: 'Propuesta', icono: 'Presentation' },
  futuro: { texto: 'Futura mejora · no operativa', icono: 'CalendarRange' },
};

export default function Etiqueta({ tipo }) {
  const t = tipos[tipo];
  if (!t) return null;
  return (
    <span className={'etiqueta etiqueta--' + tipo}>
      <Icono nombre={t.icono} size={14} />
      {t.texto}
    </span>
  );
}
