
import React from 'react';
import { Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-teal-500 flex items-center justify-center rounded-lg text-slate-900">
                <span className="text-2xl font-bold font-display">O</span>
              </div>
              <span className="text-xl font-bold font-display text-white">
                Oralis<span className="text-teal-500">Studio</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Referência em odontologia digital de alto padrão. Unimos arte, saúde e tecnologia para criar sorrisos que transformam vidas.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 hover:text-white transition-all"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 hover:text-white transition-all"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 hover:text-white transition-all"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Links 1 */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-display uppercase tracking-widest text-xs">Navegação</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#inicio" className="hover:text-teal-500 transition-colors">Início</a></li>
              <li><a href="#servicos" className="hover:text-teal-500 transition-colors">Tratamentos</a></li>
              <li><a href="#sobre" className="hover:text-teal-500 transition-colors">Sobre a Clínica</a></li>
              <li><a href="#depoimentos" className="hover:text-teal-500 transition-colors">Depoimentos</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-display uppercase tracking-widest text-xs">Tratamentos</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#servicos" className="hover:text-teal-500 transition-colors">Implantes Digitais</a></li>
              <li><a href="#servicos" className="hover:text-teal-500 transition-colors">Lentes de Cerâmica</a></li>
              <li><a href="#servicos" className="hover:text-teal-500 transition-colors">Invisalign®</a></li>
              <li><a href="#servicos" className="hover:text-teal-500 transition-colors">Clareamento</a></li>
            </ul>
          </div>

          {/* Contact info info */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-display uppercase tracking-widest text-xs">Sede</h4>
            <div className="space-y-4 text-sm leading-relaxed">
              <p>Av. Brigadeiro Faria Lima, 4500 <br />Itaim Bibi, São Paulo - SP</p>
              <p className="text-white font-bold">contato@oralisstudio.com.br</p>
              <p className="text-white font-bold">(11) 99999-9999</p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-medium uppercase tracking-widest">
          <p>© 2024 Oralis Studio Odontológico. Todos os direitos reservados.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
