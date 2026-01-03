
import React from 'react';
import { ArrowRight, ShieldCheck, Star, Calendar, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('name')?.focus(), 800);
  };

  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden bg-white">
      {/* Mesh Background Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-teal-50 rounded-full blur-[150px] opacity-60 pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative z-10 space-y-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-white border border-slate-100 text-slate-700 rounded-full text-[11px] font-bold uppercase tracking-[0.15em] shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-ping"></span>
            Agenda aberta para novos pacientes
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold text-slate-900 leading-[0.95] font-display">
            A arte de <br />
            <span className="text-teal-600 italic">sorrir</span> com <br />
            confiança.
          </h1>
          
          <p className="text-xl text-slate-500 leading-relaxed max-w-lg font-light">
            No Oralis Studio, transformamos tratamentos odontológicos em experiências de <span className="text-slate-900 font-medium">bem-estar e tecnologia.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a 
              href="#contato" 
              onClick={handleScrollToContact}
              className="w-full sm:w-auto px-12 py-6 bg-slate-900 text-white font-bold rounded-full hover:bg-teal-600 transition-all duration-500 flex items-center justify-center gap-4 group shadow-2xl hover:shadow-teal-500/40 relative overflow-hidden"
            >
              <span className="relative z-10">Agendar Avaliação</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform duration-500" />
            </a>
            
            <div className="flex flex-col gap-1">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+50}/64/64`} alt="Paciente" className="w-10 h-10 rounded-full border-4 border-white object-cover shadow-sm" />
                ))}
                <div className="w-10 h-10 rounded-full bg-teal-50 border-4 border-white flex items-center justify-center text-teal-600 text-[10px] font-bold">+5k</div>
              </div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider ml-1">Sorrisos transformados</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <CheckCircle2 size={18} className="text-teal-500" />
              Scan 3D Gratuito
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <CheckCircle2 size={18} className="text-teal-500" />
              Estacionamento VIP
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <CheckCircle2 size={18} className="text-teal-500" />
              Atendimento 24h WhatsApp
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="relative z-10 aspect-[4/5] md:aspect-square rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)]">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=95&w=1000" 
              alt="Consultório de Luxo" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/60 via-transparent to-transparent"></div>
            
            {/* Play Button Overlay (Optional Aesthetic) */}
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 cursor-pointer hover:scale-110 transition-transform duration-300 group/play">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-slate-900 group-hover/play:bg-teal-500 group-hover/play:text-white transition-colors">
                    <Calendar size={28} />
                  </div>
               </div>
            </div>
          </div>

          {/* Floating Experience Badge */}
          <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[40px] shadow-2xl z-20 hidden xl:block border border-slate-100 group-hover:-translate-y-4 transition-transform duration-700">
            <div className="space-y-4 text-center">
              <div className="text-6xl font-black text-slate-900 font-display">4.9</div>
              <div className="flex justify-center text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                Avaliação média <br/> baseada em 850+ reviews
              </p>
            </div>
          </div>

          {/* Tech Tag */}
          <div className="absolute top-10 -left-16 bg-teal-500 text-white px-8 py-4 rounded-2xl shadow-xl z-20 font-bold text-sm -rotate-6 hidden lg:block">
            Tecnologia Digital 3D
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
