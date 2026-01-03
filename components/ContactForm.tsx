
import React, { useState } from 'react';
import { Send, MapPin, Mail, Clock, Phone } from 'lucide-react';
import { FormData } from '../types';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name) newErrors.name = 'Nome é obrigatório';
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'E-mail inválido';
    if (!formData.phone) newErrors.phone = 'Telefone é obrigatório';
    if (!formData.service) newErrors.service = 'Selecione um serviço';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-sm font-bold text-teal-600 uppercase tracking-[0.2em] mb-4">Contato Direto</h2>
              <h3 className="text-4xl font-bold text-slate-900 font-display mb-6">Estamos a uma mensagem de distância.</h3>
              <p className="text-slate-500 leading-relaxed text-lg">
                Preencha o formulário e nossa equipe de atendimento entrará em contato em até 30 minutos (em horário comercial).
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-teal-600 border border-slate-100">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Endereço</h4>
                  <p className="text-slate-500">Av. Brigadeiro Faria Lima, 4500 <br /> Itaim Bibi, São Paulo - SP</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-teal-600 border border-slate-100">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Telefone e WhatsApp</h4>
                  <p className="text-slate-500">(11) 99999-9999 / (11) 3333-3333</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-teal-600 border border-slate-100">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Horário de Atendimento</h4>
                  <p className="text-slate-500">Segunda à Sexta: 08h às 20h <br />Sábados: 09h às 13h</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-slate-50 p-8 md:p-12 rounded-[40px] shadow-sm border border-slate-100">
              {status === 'success' ? (
                <div className="py-20 text-center animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2 font-display">Solicitação Enviada!</h4>
                  <p className="text-slate-500">Em breve um consultor entrará em contato com você.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-teal-600 font-bold underline"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">Nome Completo</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ex: João Silva"
                        className={`w-full px-6 py-4 rounded-2xl bg-white border outline-none transition-all ${errors.name ? 'border-red-400' : 'border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/5'}`}
                      />
                      {errors.name && <span className="text-xs text-red-500 ml-1">{errors.name}</span>}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-bold text-slate-700 ml-1">Telefone/WhatsApp</label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(11) 99999-9999"
                        className={`w-full px-6 py-4 rounded-2xl bg-white border outline-none transition-all ${errors.phone ? 'border-red-400' : 'border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/5'}`}
                      />
                      {errors.phone && <span className="text-xs text-red-500 ml-1">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">Seu melhor E-mail</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="contato@exemplo.com"
                        className={`w-full px-6 py-4 rounded-2xl bg-white border outline-none transition-all ${errors.email ? 'border-red-400' : 'border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/5'}`}
                      />
                      {errors.email && <span className="text-xs text-red-500 ml-1">{errors.email}</span>}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm font-bold text-slate-700 ml-1">Serviço de Interesse</label>
                      <select 
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`w-full px-6 py-4 rounded-2xl bg-white border outline-none transition-all appearance-none cursor-pointer ${errors.service ? 'border-red-400' : 'border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/5'}`}
                      >
                        <option value="">Selecione uma opção...</option>
                        <option value="Implantes">Implantes Dentários</option>
                        <option value="Estetica">Lentes e Estética</option>
                        <option value="Ortodontia">Invisalign / Ortodontia</option>
                        <option value="Geral">Clínica Geral / Limpeza</option>
                      </select>
                      {errors.service && <span className="text-xs text-red-500 ml-1">{errors.service}</span>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-slate-700 ml-1">Mensagem (Opcional)</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Conte-nos brevemente como podemos ajudar..."
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/5 transition-all resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className={`w-full py-5 rounded-full font-bold text-white shadow-xl transition-all duration-300 flex items-center justify-center gap-3 ${status === 'loading' ? 'bg-slate-400' : 'bg-slate-900 hover:bg-teal-600 hover:scale-[1.01]'}`}
                  >
                    {status === 'loading' ? (
                      <>Processando...</>
                    ) : (
                      <>
                        Solicitar Avaliação Agora
                        <Send size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                    Suas informações estão protegidas sob a LGPD.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
