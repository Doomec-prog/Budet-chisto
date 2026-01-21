import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Values from './components/Values';
import Services from './components/Services';
import Advantages from './components/Advantages';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white selection:bg-primary-200 selection:text-primary-900">
      <Navbar />
      <main>
        <Hero />
        <Values />
        <Services />
        <Advantages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;