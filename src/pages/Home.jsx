import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Page } from '../types';
import { translations } from '../translations';

const Home = ({ onNavigate, language }) => {
  const t = translations[language].home;
  return (
    <div className="animate-fade-in">
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950 z-10"></div>
        <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" alt="Espaço" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="relative z-20 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-cyan-500 drop-shadow-lg brand-font">{t.heroTitle}</h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto font-light">{t.heroSubtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => onNavigate(Page.DESTINATIONS)} className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold transition-all flex items-center justify-center gap-2">{t.ctaPlan} <ArrowRight className="w-5 h-5" /></button>
            <button onClick={() => onNavigate(Page.CONTACT)} className="px-8 py-4 bg-transparent border border-white text-white hover:bg-white/10 rounded-full font-bold transition-all">{t.ctaContact}</button>
          </div>
        </div>
      </section>
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 brand-font">{t.benefitsTitle}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {t.benefits.map((item, i) => (
            <div key={i} className="p-6 bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-colors">
              <Star className="w-10 h-10 text-cyan-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default Home;