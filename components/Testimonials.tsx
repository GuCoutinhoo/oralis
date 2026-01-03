
import React from 'react';
import { Testimonial } from '../types';
import { Star, Quote } from 'lucide-react';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Roberto Almeida',
    role: 'Empresário',
    content: 'Tinha muito medo de dentista, mas o atendimento da equipe me deixou totalmente tranquilo. O resultado dos meus implantes ficou espetacular, muito natural.',
    stars: 5,
    image: 'https://picsum.photos/seed/person1/100/100'
  },
  {
    id: '2',
    name: 'Cláudia Mendonça',
    role: 'Arquiteta',
    content: 'Fiz minhas lentes de contato dental no Oralis e foi a melhor decisão. O planejamento digital me deu segurança do resultado antes mesmo de começar.',
    stars: 5,
    image: 'https://picsum.photos/seed/person2/100/100'
  },
  {
    id: '3',
    name: 'Juliana Paes',
    role: 'Advogada',
    content: 'O ambiente é impecável e a pontualidade é algo que valorizo muito. Recomendo para todos que buscam qualidade superior em São Paulo.',
    stars: 5,
    image: 'https://picsum.photos/seed/person3/100/100'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold text-teal-600 uppercase tracking-[0.2em] mb-4">Experiências Reais</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 font-display italic">O que nossos pacientes dizem</h3>
          </div>
          <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-full border border-slate-100">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <span className="text-sm font-bold text-slate-700">4.9/5 no Google Business</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div 
              key={t.id} 
              className="p-10 bg-slate-50 rounded-[40px] relative group hover:bg-teal-600 transition-all duration-500"
            >
              <div className="absolute top-10 right-10 text-slate-200 group-hover:text-teal-500/30 transition-colors">
                <Quote size={60} />
              </div>
              <div className="flex text-yellow-500 mb-6 group-hover:text-white transition-colors">
                {[...Array(t.stars)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 mb-10 relative z-10 text-lg leading-relaxed group-hover:text-teal-50 transition-colors italic">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-white" />
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-white transition-colors">{t.name}</h4>
                  <p className="text-sm text-slate-500 group-hover:text-teal-100 transition-colors">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
