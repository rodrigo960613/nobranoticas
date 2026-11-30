import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Loja } from './components/Loja.jsx';
import { Colecao } from './components/Colecao.jsx';
import { Duvidas } from './components/Duvidas.jsx';
import { Localizacao } from './components/Localizacao.jsx';
import { Agendar } from './components/Agendar.jsx';
import { Footer } from './components/Footer.jsx';
import { Floaters } from './components/Floaters.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Loja /><Colecao /><Duvidas /><Localizacao /><Agendar />
      </main>
      <Footer />
      <Floaters />
    </>
  );
}
