import React from 'react';
import { translations } from '../translations';

const Destinations = ({ language }) => {
  const t = translations[language].destinations;
  const images = [
    "https://images.unsplash.com/photo-1541185933-717852c42260?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1614728853913-1e32005e3026?auto=format&fit=crop&w=1000&q=80"
  ];
  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-white brand-font mb-4">{t.title}</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">{t.subtitle}</p>
      </header>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {t.items.map((dest, index) => (
          <article key={index} className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:shadow-2xl transition-all group">
            <div className="h-48 overflow-hidden relative">
              <img src={images[index]} alt={dest.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-bold text-white">{dest.title}</h3>
                <span className="bg-cyan-900 text-cyan-300 text-xs font-bold px-2 py-1 rounded-full">{dest.price}</span>
              </div>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">{dest.description}</p>
              <button className="w-full py-3 bg-slate-800 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors">{t.ctaButton}</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
export default Destinations;