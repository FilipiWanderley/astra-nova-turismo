import React from 'react';
import { Page } from '../types';
import { translations } from '../translations';
import { Rocket, Menu, X, Facebook, Twitter, Instagram, Globe } from 'lucide-react';

const Layout = ({ children, currentPage, onNavigate, language, setLanguage }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const t = translations[language];
  const navItems = [
    { label: t.nav.home, value: Page.HOME },
    { label: t.nav.destinations, value: Page.DESTINATIONS },
    { label: t.nav.specs, value: Page.SPECS },
    { label: t.nav.contact, value: Page.CONTACT },
  ];
  const toggleLanguage = () => setLanguage(language === 'pt' ? 'en' : 'pt');

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200">
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <button onClick={() => onNavigate(Page.HOME)} className="flex items-center gap-2 group">
              <div className="p-2 bg-cyan-500 rounded-full group-hover:bg-cyan-400 transition-colors">
                <Rocket className="w-6 h-6 text-slate-900" />
              </div>
              <span className="text-2xl font-bold tracking-wider text-white brand-font">AstraNova</span>
            </button>
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button key={item.value} onClick={() => onNavigate(item.value)} className={`text-sm font-semibold tracking-wide transition-colors hover:text-cyan-400 ${currentPage === item.value ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-slate-400'}`}>{item.label.toUpperCase()}</button>
              ))}
              <button onClick={toggleLanguage} className="flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-white border border-slate-700 px-3 py-1 rounded-full transition-colors"><Globe size={14} /><span>{language === 'pt' ? 'EN' : 'PT'}</span></button>
            </nav>
            <div className="md:hidden flex items-center gap-4">
               <button onClick={toggleLanguage} className="flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-white border border-slate-700 px-2 py-1 rounded-full"><Globe size={14} /><span>{language.toUpperCase()}</span></button>
               <button className="text-slate-200 hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X /> : <Menu />}</button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <nav className="md:hidden bg-slate-900 border-t border-slate-800 animate-fade-in">
            <div className="flex flex-col p-4 space-y-4">
              {navItems.map((item) => (
                <button key={item.value} onClick={() => { onNavigate(item.value); setIsMenuOpen(false); }} className={`text-left py-2 px-4 rounded transition-colors ${currentPage === item.value ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-400 hover:text-white'}`}>{item.label}</button>
              ))}
            </div>
          </nav>
        )}
      </header>
      <main className="flex-grow">{children}</main>
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">{t.footer.desc}</p>
          <div className="text-center pt-8 text-slate-500 text-sm">© 2024 AstraNova Space Tourism. {t.footer.rights}</div>
        </div>
      </footer>
    </div>
  );
};
export default Layout;