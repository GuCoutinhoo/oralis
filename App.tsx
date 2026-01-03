
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen selection:bg-teal-100 selection:text-teal-900">
      <Header isScrolled={scrolled} />
      
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <Testimonials />
        
        {/* Banner de Conversão Intermediário */}
        <section className="py-24 bg-slate-900 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[120%] bg-teal-500 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[100%] bg-blue-600 rounded-full blur-[100px]"></div>
          </div>
          
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 font-display leading-tight">
              Sua saúde bucal não pode <br/><span className="text-teal-400">ficar para depois.</span>
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-light">
              Agende sua avaliação inicial e descubra como a tecnologia digital pode transformar seu tratamento.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="#contato" 
                className="w-full sm:w-auto px-12 py-5 bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-teal-500/20"
              >
                Agendar Consulta
              </a>
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank" 
                className="w-full sm:w-auto px-12 py-5 border-2 border-white/20 hover:border-white text-white font-bold rounded-full transition-all duration-300"
              >
                Falar com Atendimento
              </a>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>

      <Footer />

      {/* Botão WhatsApp Flutuante */}
      <a 
        href="https://wa.me/5511999999999" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Falar no WhatsApp"
      >
        <div className="absolute -top-12 right-0 bg-white text-slate-900 text-xs font-bold py-2 px-4 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Dúvidas? Fale conosco!
          <div className="absolute -bottom-1 right-5 w-2 h-2 bg-white rotate-45"></div>
        </div>
        <MessageCircle size={32} fill="currentColor" />
      </a>
      
      {/* Sticky Mobile CTA (Exibido apenas em telas pequenas ao scrollar) */}
      <div className={`fixed bottom-0 left-0 w-full p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 z-40 md:hidden transition-transform duration-300 ${scrolled ? 'translate-y-0' : 'translate-y-full'}`}>
        <a 
          href="#contato" 
          className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl flex items-center justify-center gap-2"
        >
          Agendar Avaliação
        </a>
      </div>
    </div>
  );
};

export default App;
