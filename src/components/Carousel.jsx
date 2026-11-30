import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { img } from '../data.js';
import { IcArrow } from './Icons.jsx';

export function Carousel({ titulo, slides }) {
  const [k, setK] = useState(0);
  const [open, setOpen] = useState(false);
  const n = slides.length;
  const go = (d) => setK((v) => (v + d + n) % n);
  const cur = slides[k];
  const key = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };

  // Esc fecha, setas trocam de modelo, a página não rola ao fundo
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, n]);

  const alt = titulo + ', modelo ' + (k + 1);
  return (
    <div className="car" role="group" aria-roledescription="carrossel" aria-label={titulo} onKeyDown={key}>
      <div className="car__head"><h3>{titulo}</h3></div>
      <div className="stage">
        <button type="button" className="car__btn stage__btn" onClick={() => go(-1)} aria-label={'Modelo anterior, ' + titulo}><IcArrow dir={-1} /></button>
        <figure className="main" aria-live="polite">
          <div className="main__img zoomable" role="button" tabIndex={0} aria-label={'Ampliar imagem: ' + alt}
            onClick={() => setOpen(true)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(true); } }}>
            <img key={cur[0]} src={img(cur[0])} alt={alt} />
          </div>
        </figure>
        <button type="button" className="car__btn stage__btn" onClick={() => go(1)} aria-label={'Próximo modelo, ' + titulo}><IcArrow dir={1} /></button>
      </div>
      <div className="dots" aria-hidden="true">{slides.map((s, d) => <i key={s[0]} className={d === k ? 'on' : ''} />)}</div>
      {open && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
          <button type="button" className="car__btn lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Modelo anterior"><IcArrow dir={-1} /></button>
          <img key={cur[0]} className="lightbox__img" src={img(cur[0])} alt={alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="car__btn lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Próximo modelo"><IcArrow dir={1} /></button>
          <span className="lightbox__count">{k + 1} / {n}</span>
        </div>,
        document.body
      )}
    </div>
  );
}