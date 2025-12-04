import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { translations } from '../translations';

const Specs = ({ language }) => {
  const t = translations[language].specs;
  const planetData = [
    { ...t.planets[0], gravity: '9.8 m/s²', temp: '15°C' },
    { ...t.planets[1], gravity: '1.62 m/s²', temp: '-23°C / 127°C' },
    { ...t.planets[2], gravity: '3.72 m/s²', temp: '-63°C' },
    { ...t.planets[3], gravity: '1.31 m/s²', temp: '-160°C' },
  ];
  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <h1 className="text-4xl font-bold text-white brand-font mb-8 border-b border-slate-800 pb-4">{t.title}</h1>
      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-cyan-400 mb-6">{t.tableTitle}</h2>
        <div className="overflow-x-auto bg-slate-900 rounded-xl border border-slate-800 shadow-xl">
          <table className="w-full text-left border-collapse text-slate-300">
            <thead>
              <tr className="bg-slate-800 text-slate-200">
                {t.tableHeaders.map((header, idx) => <th key={idx} className="p-4 font-bold border-b border-slate-700">{header}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {planetData.map((planet, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50">
                  <td className="p-4 font-medium text-white">{planet.name}</td>
                  <td className="p-4">{planet.gravity}</td>
                  <td className="p-4">{planet.temp}</td>
                  <td className="p-4">{planet.distance}</td>
                  <td className="p-4">{planet.travelTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <div className="grid md:grid-cols-2 gap-12">
        <section>
          <h2 className="text-2xl font-semibold text-cyan-400 mb-6">{t.listEquipTitle}</h2>
          <ul className="space-y-3">
            {t.equipment.map((item, i) => (
              <li key={i} className="flex items-start gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /><span className="text-slate-300">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
export default Specs;