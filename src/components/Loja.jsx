import { img, video } from '../data.js';
import { Reveal } from './Reveal.jsx';
import { IcSnow, IcHeart, IcGlass } from './Icons.jsx';

export function Loja() {
  return (
    <section id="loja" className="section band">
      <div className="wrap loja">
        <div className="loja__txt">
          <Reveal><span className="eyebrow">Conheça a loja</span><h2 className="h2">Um espaço pensado para receber você com cuidado.</h2></Reveal>
          <Reveal delay={100}><p className="lead">A Nobran é uma extensão do seu bem-estar: prateleiras douradas, tons suaves e um atendimento que começa ouvindo você.</p></Reveal>
          <ul className="feats">
            {[[<IcSnow />, 'Ambiente climatizado', 'Conforto para escolher com calma, olhar cada armação e se ver no espelho sem pressa.'],
              [<IcHeart />, 'Atendimento humanizado', 'Nossa equipe escuta sua rotina e ajuda a encontrar o modelo certo para o seu rosto e o seu estilo.'],
              [<IcGlass />, 'Marcas selecionadas', 'Armações de grau e solares escolhidas com cuidado para combinar com o seu estilo.']].map(([ic, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 120}><i>{ic}</i><div><h3>{t}</h3><p>{d}</p></div></Reveal>
            ))}
          </ul>
        </div>
        <div className="loja__media">
          <Reveal className="vidwrap">
            <div className="vid">
              <video controls playsInline muted={false} onPlay={(e) => { e.currentTarget.muted = false; if (e.currentTarget.volume === 0) e.currentTarget.volume = 1; }} preload="metadata" poster={img('poster.jpg')} aria-label="Apresentação da Nobran Óticas">
              <source src={video('loja.mp4')} type="video/mp4" />
              </video>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
