
import React from 'react';
import { ShieldCheck, Zap, Award, Sparkles, Binary, Cpu } from 'lucide-react';

const About: React.FC = () => {
  const handleAgendarClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contato');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      document.getElementById('name')?.focus();
    }, 800);
  };

  return (
    <section id="sobre" className="py-32 bg-white relative overflow-hidden">
      {/* Background Decor - Grid de Precisão Digital */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
      
      {/* Elemento de Brilho de Lente (Lens Flare) para dar profundidade */}
      <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* LADO ESQUERDO: Composição Visual Assimétrica */}
          <div className="lg:col-span-5 relative">
            <div className="relative group">
              {/* Moldura Flutuante Decorativa */}
              <div className="absolute -inset-4 border border-slate-100 rounded-[50px] pointer-events-none transition-transform duration-700 group-hover:scale-105"></div>
              
              <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl relative z-10 bg-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=800&auto=format&fit=crop" 
                  alt="Dra. Letícia Carvalho" 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
                
                {/* Efeito de Scanner Digital (Animação) */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-teal-400/50 shadow-[0_0_15px_rgba(45,212,191,0.8)] animate-[scan_4s_ease-in-out_infinite] z-20"></div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                
                {/* Label Dra. */}
                <div className="absolute bottom-8 left-8 text-white z-30">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-[1px] bg-teal-400"></span>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400">Head of Clinical Design</p>
                  </div>
                  <p className="text-3xl font-bold font-display">Dra. Letícia Carvalho</p>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute -top-6 -right-6 bg-white p-5 rounded-3xl shadow-xl z-30 border border-slate-50 flex items-center gap-4 animate-bounce-slow">
                <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600">
                  <Cpu size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400 leading-none mb-1">Protocolo</p>
                  <p className="text-sm font-bold text-slate-900">Digital-First</p>
                </div>
              </div>

              <div className="absolute top-1/2 -left-10 bg-slate-900 p-6 rounded-3xl shadow-2xl z-30 border border-white/10 hidden xl:block">
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold text-white font-display">12</div>
                  <div className="text-[9px] font-bold text-teal-400 uppercase tracking-widest leading-tight">Anos de <br/>Especialização</div>
                </div>
              </div>
            </div>
          </div>

          {/* LADO DIREITO: Conteúdo Narrativo */}
          <div className="lg:col-span-7 lg:pl-10 pt-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full mb-8 border border-slate-100">
              <Binary size={14} className="text-teal-600" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">The New Standard of Care</span>
            </div>

            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 font-display leading-[1.1] mb-10">
              Onde a <span className="text-teal-600 italic">Precisão</span> <br/> 
              Encontra a <span className="underline decoration-teal-400/30 underline-offset-8">Arte.</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                  <Sparkles size={24} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 font-display">Visão Estética</h4>
                <p className="text-slate-500 leading-relaxed text-sm">
                  Não apenas dentes, mas harmonia facial. Cada sorriso é desenhado digitalmente respeitando a anatomia e a personalidade de cada paciente.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-lg">
                  <Zap size={24} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 font-display">Execução Digital</h4>
                <p className="text-slate-500 leading-relaxed text-sm">
                  Eliminamos o erro humano com fluxos 100% guiados por computador, desde o escaneamento inicial até a fresagem robótica.
                </p>
              </div>
            </div>

            <div className="p-8 bg-slate-50 rounded-[30px] border border-slate-100 mb-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
              <p className="text-slate-700 leading-relaxed italic relative z-10">
                "Minha missão é provar que a tecnologia, quando usada com sensibilidade, não afasta o paciente, mas cria uma ponte de confiança inabalável."
              </p>
              <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mt-4 relative z-10">— Dra. Letícia Carvalho</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <a 
                href="#contato" 
                onClick={handleAgendarClick}
                className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white font-bold rounded-full hover:bg-teal-600 hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300 flex items-center justify-center gap-4"
              >
                Solicitar Planejamento 3D
                <Award size={18} />
              </a>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                       <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Patient" />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">850+ Pacientes este ano</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0%, 100% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default About;
