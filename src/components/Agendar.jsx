import { useState } from 'react';
import { LOJA, MOTIVOS, wa, img } from '../data.js';
import { Reveal } from './Reveal.jsx';
import { IcWhats } from './Icons.jsx';

/* ===== Funções do formulário ===== */
const maskPhone = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const diaSem = (v) => new Date(v + 'T12:00:00').getDay();
const slotsDe = (v) => { if (!v) return LOJA.slotsSem; const d = diaSem(v); return d === 6 ? LOJA.slotsSab : d === 0 ? [] : LOJA.slotsSem; };
const fmtData = (v) => v.split('-').reverse().join('/');
const F = ({ k, label, children, full, err }) => (<div className={'fld' + (full ? ' full' : '')}><label htmlFor={'f-' + k}>{label}</label>{children}<span className="err" id={'e-' + k} role="alert">{err[k]}</span></div>);
export function Agendar() {
  const [f, setF] = useState({ nome: '', fone: '', data: '', hora: '', motivo: '' });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const set = (k) => (e) => { const v = k === 'fone' ? maskPhone(e.target.value) : e.target.value; const nf = { ...f, [k]: v }; if (k === 'data' && !slotsDe(v).includes(nf.hora)) nf.hora = ''; setF(nf); if (err[k]) setErr({ ...err, [k]: '' }); };
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.nome.trim().length < 2) x.nome = 'Informe seu nome.';
    if (f.fone.replace(/\D/g, '').length < 10) x.fone = 'Informe um WhatsApp com DDD.';
    if (!f.data) x.data = 'Escolha uma data.'; else if (f.data < hoje()) x.data = 'Escolha uma data a partir de hoje.'; else if (diaSem(f.data) === 0) x.data = 'Não abrimos aos domingos. Escolha outro dia.';
    if (!f.hora || !slotsDe(f.data).includes(f.hora)) x.hora = 'Escolha um horário.';
    if (!f.motivo) x.motivo = 'Selecione o motivo.';
    setErr(x);
    if (Object.keys(x).length) { const first = Object.keys(x)[0]; const el = document.getElementById('f-' + first); if (el) el.focus(); return; }
    setDone({ ...f });
  };
  const msg = done && `Olá! Sou ${done.nome} e gostaria de agendar um atendimento na Nobran Óticas.\nData: ${fmtData(done.data)}\nHorário: ${done.hora}\nMotivo: ${done.motivo}\nMeu WhatsApp: ${done.fone}`;
  const common = (k) => ({ id: 'f-' + k, value: f[k], onChange: set(k), 'aria-invalid': err[k] ? 'true' : 'false', 'aria-describedby': 'e-' + k });
  return (
    <section id="agendar" className="section">
      <div className="wrap agd">
        <Reveal className="agd__side">
          <span className="eyebrow">Agendamento</span><h2 className="h2">Reserve seu horário.</h2>
          <p className="lead">Preencha os dados e confirme pelo WhatsApp. Nossa equipe retorna para fechar o melhor horário com você.</p>
          <div className="agd__arch"><img src={img('atendimento.jpg')} alt="Atendimento no balcão da Nobran Óticas" loading="lazy" /></div>
        </Reveal>
        <Reveal className="formwrap">
          {done ? (
            <div className="ok" aria-live="polite">
              <div className="tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
              <h3>Quase lá, {done.nome.trim().split(' ')[0]}!</h3>
              <p>Seu pedido de agendamento está pronto. Toque no botão abaixo para enviá-lo à nossa equipe pelo WhatsApp e confirmar o horário.</p>
              <div className="sum">{fmtData(done.data)} às {done.hora}<br />{done.motivo}</div>
              <a className="btn" href={wa(msg)} target="_blank" rel="noopener noreferrer"><IcWhats />Enviar pelo WhatsApp</a>
              <button type="button" className="btn btn--line btn--sm" onClick={() => { setDone(null); setF({ nome: '', fone: '', data: '', hora: '', motivo: '' }); }}>Fazer outro agendamento</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="grid2">
                <F err={err} k="nome" label="Nome"><input {...common('nome')} type="text" autoComplete="name" placeholder="Seu nome completo" /></F>
                <F err={err} k="fone" label="WhatsApp"><input {...common('fone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="(85) 90000-0000" /></F>
                <F err={err} k="data" label="Data"><input {...common('data')} type="date" min={hoje()} /></F>
                <F err={err} k="hora" label="Horário"><select {...common('hora')}><option value="">Selecione</option>{slotsDe(f.data).map((s) => <option key={s} value={s}>{s}</option>)}</select></F>
                <F err={err} k="motivo" label="Motivo" full><select {...common('motivo')}><option value="">Selecione</option>{MOTIVOS.map((s) => <option key={s} value={s}>{s}</option>)}</select></F>
              </div>
              <button className="btn" type="submit">Confirmar Agendamento</button>
              <p className="note">Seus dados são usados apenas para organizar o seu atendimento.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
