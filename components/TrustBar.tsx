
import React from 'react';
import { Award, Zap, Heart, Sparkles } from 'lucide-react';

const TrustBar: React.FC = () => {
  const items = [
    { icon: <Zap size={24} />, title: 'Resultados Rápidos', desc: 'Tratamentos otimizados com tecnologia.' },
    { icon: <Award size={24} />, title: 'Equipe Especialista', desc: 'Doutores com formação internacional.' },
    { icon: <Heart size={24} />, title: 'Conforto Total', desc: 'Ambiente planejado para relaxamento.' },
    { icon: <Sparkles size={24} />, title: 'Estética Premium', desc: 'Lentes e alinhadores invisíveis.' },
  ];

  return (
    <section className="bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-5 group">
              <div className="p-4 bg-white rounded-2xl text-teal-600 shadow-sm border border-slate-100 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
