import { Logo } from './Logo.jsx';

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__top"><Logo large /></div>
        <p className="ft__bot">© 2024 Nobran Óticas. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
