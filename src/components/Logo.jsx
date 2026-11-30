import { img } from '../data.js';

export const Logo = ({ large }) => (
  <a className={'logo' + (large ? ' logo--lg' : '')} href="#inicio" aria-label="Nobran Óticas, início">
    <img className="logo__mark" src={img('logo.png')} alt="" width="40" height="46" />
    <span className="logo__word"><b>NOBRAN</b><small><i />ÓTICAS<i /></small></span>
  </a>
);
