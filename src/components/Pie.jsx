import Icono from './Icono.jsx';
import logoNegativo from '../assets/brand/ugt-negativo-volumen-600.webp';
import { redesSociales } from '../config/redes.js';
import { sitio } from '../data/contenido.js';

export default function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__rejilla">
        <div>
          <img src={logoNegativo} alt="UGT" width="600" height="188" className="pie__logo" loading="lazy" />
          <p className="pie__titulo">{sitio.nombre} · {sitio.titulo}</p>
          <p>{sitio.estado}. Los contenidos de este portal describen una propuesta y no sustituyen a la información oficial ni al asesoramiento sindical.</p>
        </div>
        <div>
          <h2 className="pie__h">Redes sociales</h2>
          <ul className="pie__redes">
            {redesSociales.map((r) =>
              r.url ? (
                <li key={r.id}>
                  <a href={r.url} rel="noopener noreferrer" target="_blank">
                    <Icono nombre="Link2" size={16} /> {r.nombre}
                  </a>
                </li>
              ) : (
                <li key={r.id} className="pie__red-pendiente">
                  <Icono nombre="Link2" size={16} /> {r.nombre} · enlace pendiente de configurar
                </li>
              ),
            )}
          </ul>
        </div>
        <div>
          <h2 className="pie__h">Sobre los materiales</h2>
          <p>Las piezas marcadas «Generado con IA» son recreaciones o ilustraciones; no muestran actividad real. Los logotipos son archivos oficiales usados sin modificar.</p>
        </div>
      </div>
      <p className="contenedor pie__legal">UGT FeSMC Canarias · Federación de Servicios, Movilidad y Consumo · Propuesta de comunicación digital 2027</p>
    </footer>
  );
}
