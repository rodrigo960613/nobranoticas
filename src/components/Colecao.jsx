import { useState } from 'react';
import { GRAU, SOL, INFANTIL, LOJA, wa } from '../data.js';
import { Reveal } from './Reveal.jsx';
import { Carousel } from './Carousel.jsx';
import { IcWhats, IcInsta } from './Icons.jsx';

export function Colecao() {
  const [tab, setTab] = useState('grau');
  const abas = [['grau', 'Grau'], ['sol', 'Sol'], ['infantil', 'Infantil']];
  return (
    <section id="colecao" className="section">
      <div className="wrap colwrap">
        <Reveal className="colcenter">
          <span className="eyebrow">Coleção</span><h2 className="h2">Encontre o seu próximo óculos.</h2>
          <p className="lead">Veja algumas de nossas armações passando pro lado e chame a gente para provar de perto. Ajudamos você a decidir.</p>
          <div className="tabs" role="tablist" aria-label="Tipo de óculos">
            {abas.map(([k, n]) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} className={'tab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>{n}</button>
            ))}
          </div>
        </Reveal>
        <div className="colpanels">
          <div className={'colpanel' + (tab === 'grau' ? '' : ' off')}>
            <Carousel titulo="Óculos de grau" slides={GRAU} />
          </div>
          <div className={'colpanel' + (tab === 'sol' ? '' : ' off')}>
            <Carousel titulo="Óculos de sol" slides={SOL} />
          </div>
          <div className={'colpanel' + (tab === 'infantil' ? '' : ' off')}>
            <Carousel titulo="Óculos infantil" slides={INFANTIL} />
          </div>
        </div>
        <Reveal className="nofind">
          <h3>Não achou o seu modelo?</h3>
          <p>Chame a gente no WhatsApp ou veja mais modelos no Instagram.</p>
          <div className="nofind__btns">
            <a className="btn" href={wa('Olá! Não achei o meu modelo na coleção da Nobran Óticas. Podem me ajudar?')} target="_blank" rel="noopener noreferrer"><IcWhats />Chamar no WhatsApp</a>
            <a className="btn btn--line" href={'https://instagram.com/' + LOJA.instagram} target="_blank" rel="noopener noreferrer"><IcInsta />Ver no Instagram</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
