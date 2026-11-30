import { MONT, img } from '../data.js';
import { Reveal } from './Reveal.jsx';

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <svg className="hero__deco" viewBox="0 0 600 700" aria-hidden="true" fill="none" stroke="#C09B5A" strokeOpacity=".4" strokeWidth="1.2">
        <path d="M60 700V300a240 240 0 0 1 480 0v400" /><path d="M120 700V310a180 180 0 0 1 360 0v390" strokeOpacity=".25" />
      </svg>
      <div className="wrap hero__grid">
        <div className="hero__txt">
          <Reveal><span className="pill"><i />Messejana · Fortaleza</span></Reveal>
          <Reveal delay={80}><h1>Um <em>novo olhar</em> sobre o cuidado com a sua visão.</h1></Reveal>
          <Reveal delay={160}><p className="sub">Armações de grau e óculos de sol escolhidos com carinho, em um espaço acolhedor feito para você experimentar sem pressa.</p></Reveal>
        </div>
        <div className="mont" aria-label="Montagem de armações da loja">
          {MONT.map(([f, alt], i) => (
            <Reveal as="figure" key={f} delay={160 + i * 120} className="mont__i"><img src={img(f)} alt={alt} loading="eager" draggable="false" /></Reveal>
          ))}
        </div>
        <div className="hero__after">
          <Reveal delay={240} className="hero__cta">
            <a className="btn" href="#agendar">Agendar atendimento</a>
            <a className="btn btn--line" href="#colecao">Ver coleção</a>
          </Reveal>
          <Reveal delay={320} as="ul" className="facts"><li>Av. Frei Cirilo, 4290</li><li>Seg a Sex 9h às 18h · Sáb 9h às 14h</li><li>Grau e solar</li></Reveal>
        </div>
      </div>
    </section>
  );
}
