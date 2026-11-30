import { LOJA, ROTA, MAPA, wa } from '../data.js';
import { Reveal } from './Reveal.jsx';
import { MapArt } from './MapArt.jsx';
import { IcWhats, IcInsta, IcClock, IcPin, IcExpand, IcArrow } from './Icons.jsx';

export function Localizacao() {
  return (
    <section id="localizacao" className="section dark">
      <div className="wrap">
        <Reveal className="sec-head"><span className="eyebrow">Visite a loja</span><h2 className="h2">Venha provar o seu próximo óculos</h2></Reveal>
        <div className="local">
          <Reveal className="info">
            <ul className="ln">
              <li><i className="ico"><IcClock /></i><div><dt>Horário de funcionamento</dt><dd>{LOJA.horario}<br />{LOJA.horarioSab}</dd></div></li>
              <li><i className="ico ico--fill"><IcWhats /></i><div><dt>WhatsApp</dt><dd>{LOJA.whatsappTxt}</dd></div></li>
              <li><i className="ico"><IcInsta /></i><div><dt>Instagram</dt><dd><a href={'https://www.instagram.com/' + LOJA.instagram} target="_blank" rel="noopener noreferrer">@{LOJA.instagram}</a></dd></div></li>
            </ul>
            <div className="row">
              <a className="btn" href={ROTA} target="_blank" rel="noopener noreferrer">Traçar Rota</a>
              <a className="btn btn--ghost" href={wa('Olá! Gostaria de mais informações.')} target="_blank" rel="noopener noreferrer"><IcWhats />Chamar</a>
            </div>
          </Reveal>
          <Reveal delay={120} className="mapcell">
            <a className="map" href={MAPA} target="_blank" rel="noopener noreferrer" aria-label="Abrir a localização da Nobran Óticas no Google Maps">
              <MapArt />
              <span className="map__card"><i className="map__pin"><IcPin /></i><span><b>{LOJA.endereco}</b><small>Messejana · Fortaleza/CE</small></span></span>
              <span className="map__btn">Ver no Google Maps <IcArrow dir={1} /></span>
              <span className="map__fs"><IcExpand /></span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
