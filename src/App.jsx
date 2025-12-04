import React, { useState } from 'react';
import { Page } from './types';
import Layout from './components/Layout';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Specs from './pages/Specs';
import Contact from './pages/Contact';

function App() {
  const [activePage, setActivePage] = useState(Page.HOME);
  const [language, setLanguage] = useState('pt');

  const renderPage = () => {
    switch (activePage) {
      case Page.HOME: return <Home onNavigate={setActivePage} language={language} />;
      case Page.DESTINATIONS: return <Destinations language={language} />;
      case Page.SPECS: return <Specs language={language} />;
      case Page.CONTACT: return <Contact language={language} />;
      default: return <Home onNavigate={setActivePage} language={language} />;
    }
  };

  return (
    <Layout currentPage={activePage} onNavigate={setActivePage} language={language} setLanguage={setLanguage}>
      {renderPage()}
    </Layout>
  );
}
export default App;