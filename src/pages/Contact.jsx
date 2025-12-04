import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';
import { translations } from '../translations';

const Contact = ({ language }) => {
  const t = translations[language].contact;
  const [formData, setFormData] = useState({ name: '', email: '', destination: 'Lua', message: '' });
  const handleSubmit = (e) => { e.preventDefault(); alert(t.alert.replace('{name}', formData.name)); setFormData({ name: '', email: '', destination: 'Lua', message: '' }); };
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <div className="grid md:grid-cols-2 gap-12">
        <section>
          <h1 className="text-4xl font-bold text-white brand-font mb-6">{t.title}</h1>
          <p className="text-slate-400 mb-8">{t.subtitle}</p>
          <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-lg">
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-400 mb-2">{t.labels.name}</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500" placeholder={t.placeholders.name} />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-400 mb-2">{t.labels.email}</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500" placeholder={t.placeholders.email} />
            </div>
            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2"><Send className="w-5 h-5" /> {t.labels.submit}</button>
          </form>
        </section>
        <section className="flex flex-col justify-between">
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6 brand-font">{t.hqTitle}</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4"><MapPin className="text-cyan-400" /><div><h3 className="font-bold text-white">{t.hqAddress}</h3><p className="text-slate-400">Space Commerce Way, FL</p></div></div>
              <div className="flex items-center gap-4"><Mail className="text-cyan-400" /><div><h3 className="font-bold text-white">Email</h3><p className="text-slate-400">mission@astranova.com</p></div></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
export default Contact;