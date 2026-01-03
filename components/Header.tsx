
import React, { useState } from 'react';
import { Menu, X, Calendar, Phone } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: 'inicio' },
    { name: 'Serviços', href: 'servicos' },
    { name: 'Clínica', href: 'sobre' },
    { name: 'Depoimentos', href: 'depoimentos' },
  ];

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Compensação do header fixo
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-4 glass-effect border-b border-slate-200/50 shadow-sm' 
          : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#inicio" 
          onClick={(e) => scrollToSection(e, 'inicio')}
          className="flex items-center gap-3 group"
        >
          <div className="w-11 h-11 bg-slate-900 flex items-center justify-center rounded-xl text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-900 transition-all duration-300 shadow-lg">
            <span className="text-2xl font-bold font-display">O</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold font-display text-slate-900 leading-none">
              Oralis<span className="text-teal-600">Studio</span>
            </span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Odontologia Digital</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.href}`}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-8">
          <a href="tel:+551199999999" className="text-slate-600 flex items-center gap-2 text-sm font-bold hover:text-teal-600 transition-colors">
            <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all">
              <Phone size={14} />
            </div>
            (11) 99999-9999
          </a>
          <a 
            href="#contato" 
            onClick={(e) => scrollToSection(e, 'contato')}
            className="relative px-8 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-full overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/30 active:scale-95"
          >
            <span className="relative z-10">Agendar Avaliação</span>
            <div className="absolute inset-0 bg-teal-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 text-slate-900" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 top-0 bg-slate-900/90 backdrop-blur-xl z-[-1] transition-all duration-500 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-white p-12 shadow-2xl transition-transform duration-500 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex flex-col gap-8">
            <div className="pb-8 border-b border-slate-100">
               <span className="text-2xl font-bold font-display text-slate-900">
                Oralis<span className="text-teal-600">Studio</span>
              </span>
            </div>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={`#${link.href}`}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-xl font-bold text-slate-900 hover:text-teal-600 flex items-center justify-between group"
              >
                {link.name}
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Menu size={16} />
                </div>
              </a>
            ))}
            <div className="pt-8 border-t border-slate-100 space-y-6">
              <a href="tel:+551199999999" className="flex items-center gap-4 text-slate-900 font-bold">
                <Phone size={20} className="text-teal-600" /> (11) 99999-9999
              </a>
              <a 
                href="#contato" 
                onClick={(e) => scrollToSection(e, 'contato')}
                className="w-full py-5 bg-teal-500 text-slate-900 text-center rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg"
              >
                <Calendar size={20} /> Agendar Agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
