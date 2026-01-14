import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Reservation } from './components/Reservation';
import { Footer } from './components/Footer';
import { Utensils, Coffee, Star } from 'lucide-react';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isScrolled={isScrolled} />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>

        <section id="features" className="py-16 bg-white">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
             <div className="p-6 rounded-2xl bg-coffee-50 hover:bg-coffee-100 transition duration-300">
                <div className="w-16 h-16 bg-coffee-200 text-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coffee size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2 font-serif">Kopi Pilihan</h3>
                <p className="text-coffee-600">Biji kopi arabika terbaik dari petani lokal Indonesia yang dipanggang sempurna.</p>
             </div>
             <div className="p-6 rounded-2xl bg-coffee-50 hover:bg-coffee-100 transition duration-300">
                <div className="w-16 h-16 bg-coffee-200 text-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Utensils size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2 font-serif">Masakan Autentik</h3>
                <p className="text-coffee-600">Perpaduan cita rasa tradisional dan modern yang memanjakan lidah.</p>
             </div>
             <div className="p-6 rounded-2xl bg-coffee-50 hover:bg-coffee-100 transition duration-300">
                <div className="w-16 h-16 bg-coffee-200 text-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2 font-serif">Suasana Nyaman</h3>
                <p className="text-coffee-600">Tempat sempurna untuk bekerja, bersantai, atau berkumpul bersama orang terkasih.</p>
             </div>
          </div>
        </section>

        <section id="menu" className="py-20 bg-coffee-50">
          <Menu />
        </section>

        <section id="reservation" className="py-20 bg-white">
          <Reservation />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;