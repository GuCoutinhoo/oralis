
import React from 'react';
import { Service } from '../types';
import { Scan, Sparkle, Smile, ShieldCheck, Microscope, Apple, ArrowRight } from 'lucide-react';

const services: Service[] = [
  { id: '1', title: 'Implantes Digitais', description: 'Recupere sua segurança com cirurgias guiadas por computador e resultados altamente precisos.', icon: 'Microscope' },
  { id: '2', title: 'Lentes de Cerâmica', description: 'Transformação estética sob medida para um sorriso harmônico, natural e resistente.', icon: 'Sparkle' },
  { id: '3', title: 'Invisalign® Platinum', description: 'O sistema de alinhadores invisíveis mais tecnológico do mundo em um ambiente especializado.', icon: 'Scan' },
  { id: '4', title: 'Clareamento Avançado', description: 'Protocolos exclusivos para máxima brancura sem sensibilidade e com durabilidade.', icon: 'Smile' },
  { id: '5', title: 'Prevenção Premium', description: 'Check-up digital preventivo para manter sua saúde bucal monitorada ano após ano.', icon: 'ShieldCheck' },
  { id: '6', title: 'Design do Sorriso', description: 'Planejamento 3D para que você veja o resultado final do seu novo sorriso antes mesmo de começar.', icon: 'Apple' }
];

const getIcon = (iconName: string) => {
  switch(iconName) {
    case 'Microscope': return <Microscope size={32} />;
    case 'Sparkle': return <Sparkle size={32} />;
    case 'Scan': return <Scan size={32} />;
    case 'Smile': return <Smile size={32} />;
    case 'ShieldCheck': return <ShieldCheck size={32} />;
    case 'Apple': return <Apple size={32} />;
    default: return <Smile size={32} />;
  }
};

const Services: React.FC = () => {
  const handleServiceClick = (e: React.MouseEvent, serviceTitle: string) => {
    e.preventDefault();
    const contactSection = document.getElementById('contato');
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
    
    setTimeout(() => {
      const selectElement = document.getElementById('service') as HTMLSelectElement;
      if (selectElement) {
        if (serviceTitle.includes('Implantes')) selectElement.value = 'Implantes';
        else if (serviceTitle.includes('Lentes')) selectElement.value = 'Estetica';
        else if (serviceTitle.includes('Invisalign')) selectElement.value = 'Ortodontia';
        else selectElement.value = 'Geral';
        
        selectElement.dispatchEvent(new Event('change', { bubbles: true }));
        document.getElementById('name')?.focus();
      }
    }, 1000);
  };

  return (
    <section id="servicos" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-24 gap-8 border-b border-slate-100 pb-12">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-teal-600 uppercase tracking-[0.3em] mb-4">Especialidades</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 font-display leading-tight">
              Excelência clínica em <br/><span className="text-teal-600 italic">cada detalhe.</span>
            </h3>
          </div>
          <p className="text-lg text-slate-500 max-w-sm mb-2 font-light">
            Combinamos expertise profissional com tecnologia de ponta para entregar resultados previsíveis e estéticos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service) => (
            <div 
              key={service.id} 
              onClick={(e) => handleServiceClick(e, service.title)}
              className="group p-10 bg-slate-50 rounded-[40px] border border-transparent hover:border-teal-500/20 hover:bg-white hover:shadow-2xl hover:shadow-teal-900/5 transition-all duration-500 cursor-pointer relative overflow-hidden flex flex-col h-full"
            >
              {/* Decorative Background Blob */}
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-teal-50 rounded-full scale-0 group-hover:scale-100 transition-transform duration-700 opacity-40"></div>
              
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-teal-600 mb-12 shadow-sm border border-slate-100 group-hover:bg-teal-600 group-hover:text-white group-hover:rotate-6 transition-all duration-500">
                {getIcon(service.icon)}
              </div>
              
              <h4 className="text-2xl font-bold text-slate-900 mb-6 font-display group-hover:text-teal-600 transition-colors">
                {service.title}
              </h4>
              
              <p className="text-slate-500 leading-relaxed mb-12 group-hover:text-slate-600 transition-colors flex-grow">
                {service.description}
              </p>
              
              <div className="flex items-center gap-4 text-sm font-bold text-slate-900 border-t border-slate-100 pt-8 group-hover:border-teal-100 transition-colors">
                <span className="uppercase tracking-widest group-hover:text-teal-600 transition-colors">Consultar Especialista</span>
                <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all ml-auto">
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Banner de Tecnologia Extra */}
        <div className="mt-24 p-12 bg-slate-900 rounded-[50px] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-500/10 skew-x-12 translate-x-1/4 group-hover:translate-x-0 transition-transform duration-1000"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-center lg:text-left">
              <h4 className="text-white text-3xl font-bold font-display mb-4">Tratamentos Planejados em 3D</h4>
              <p className="text-slate-400">Você participa ativamente da criação do seu novo sorriso. Veja o resultado final antes de qualquer procedimento físico começar.</p>
            </div>
            <a 
              href="#contato" 
              onClick={(e) => handleServiceClick(e, 'Geral')}
              className="px-12 py-5 bg-white text-slate-900 font-bold rounded-full hover:bg-teal-500 hover:text-white transition-all duration-300"
            >
              Saiba como funciona
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
