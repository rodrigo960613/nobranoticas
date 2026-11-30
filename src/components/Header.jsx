import { useEffect, useRef, useState } from 'react';
import { LINKS, wa } from '../data.js';
import { IcWhats } from './Icons.jsx';
import { Logo } from './Logo.jsx';

export function Header() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState('inicio');
  const [ind, setInd] = useState({ x: 0, w: 0, v: 0 });
  const navRef = useRef(null);
  const place = (id) => {
    const n = navRef.current; if (!n || window.innerWidth < 1100) return;
    const el = n.querySelector('[data-id="' + id + '"]'); if (!el) return;
    setInd({ x: el.offsetLeft, w: el.offsetWidth, v: 1 });
  };
  useEffect(() => {
    const ids = LINKS.map((l) => l[0]);
    const onScroll = () => {
      let cur = ids[0];
      ids.forEach((id) => { const e = document.getElementById(id); if (e && e.getBoundingClientRect().top < 140) cur = id; });
      setOn(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    place(on);
    const r = () => place(on);
    window.addEventListener('resize', r);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(r);
    return () => window.removeEventListener('resize', r);
  }, [on]);
  const close = () => setOpen(false);
  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Logo />
        <nav id="menu" ref={navRef} className={'nav' + (open ? ' open' : '')} aria-label="Principal" onMouseLeave={() => place(on)}>
          <span className="nav__ind" aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w, opacity: ind.v }} />
          {LINKS.map(([id, t], n) => (
            <a key={id} data-id={id} className={'lnk' + (on === id ? ' on' : '')} style={{ '--i': n }} href={'#' + id} onClick={close} onMouseEnter={() => place(id)} onFocus={() => place(id)}>{t}</a>
          ))}
          <a className="btn btn--sm nav__cta nav__cta--mob" href={wa('Olá! Vim pelo site da Nobran Óticas.')} target="_blank" rel="noopener noreferrer"><IcWhats />Fale Conosco</a>
        </nav>
        <a className="btn btn--sm nav__cta nav__cta--desk" href={wa('Olá! Vim pelo site da Nobran Óticas.')} target="_blank" rel="noopener noreferrer"><IcWhats />Fale Conosco</a>
        <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}><span /></button>
      </div>
    </header>
  );
}
