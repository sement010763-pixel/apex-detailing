import Header from './components/Header';
import Hero from './components/Hero';
import Works from './components/Works';
import BeforeAfter from './components/BeforeAfter';
import Services from './components/Services';
import Calculator from './components/Calculator';
import Process from './components/Process';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased">
      <Header />
      <main>
        <Hero />
        <Works />
        <BeforeAfter />
        <Services />
        <Calculator />
        <Process />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
