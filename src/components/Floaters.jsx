import { useEffect, useState } from 'react';
import { wa } from '../data.js';
import { IcUp, IcWhats } from './Icons.jsx';

export function Floaters() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 300);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <button type="button" className={'fab fab--up' + (show ? ' show' : '')} aria-label="Voltar ao topo" tabIndex={show ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><IcUp /></button>
      <a className="fab fab--wa" href={wa('Olá! Vim pelo site da Nobran Óticas.')} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"><IcWhats /></a>
    </>
  );
}
