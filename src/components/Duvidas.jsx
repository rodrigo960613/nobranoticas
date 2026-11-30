import { useState } from 'react';
import { FAQ } from '../data.js';
import { Reveal } from './Reveal.jsx';

export function Duvidas() {
  const [open, setOpen] = useState(0);
  return (
    <section id="duvidas" className="section band">
      <div className="wrap faqgrid">
        <Reveal className="faqside">
          <span className="eyebrow">Dúvidas</span><h2 className="h2">Perguntas frequentes.</h2>
        </Reveal>
        <div className="faq">
          {FAQ.map(([q, a], i) => (
            <Reveal key={q} delay={i * 50} className={'qa' + (open === i ? ' open' : '')}>
              <h3><button type="button" id={'q' + i} aria-expanded={open === i} aria-controls={'p' + i} onClick={() => setOpen(open === i ? -1 : i)}>{q}<span className="pm" aria-hidden="true" /></button></h3>
              <div className="pn" id={'p' + i} role="region" aria-labelledby={'q' + i}><div><p>{a}</p></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
