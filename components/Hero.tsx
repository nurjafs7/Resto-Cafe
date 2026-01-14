import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop"
          alt="Cafe Ambience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/90 to-coffee-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center md:text-left">
        <div className="max-w-2xl">
          <span className="inline-block py-1 px-3 rounded-full bg-gold-500/20 text-gold-500 font-bold tracking-wider text-sm mb-6 border border-gold-500/30">
            EST. 2024
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Nikmati Rasa, <br />
            <span className="text-gold-500">Rasakan Suasana.</span>
          </h1>
          <p className="text-lg md:text-xl text-coffee-100 mb-10 leading-relaxed max-w-lg">
            Temukan kenyamanan dalam secangkir kopi hangat dan hidangan istimewa yang dibuat dengan sepenuh hati.
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <a
              href="#menu"
              className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-full font-bold transition duration-300 flex items-center justify-center gap-2"
            >
              Lihat Menu
              <ArrowRight size={20} />
            </a>
            <a
              href="#reservation"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-coffee-900 text-white px-8 py-4 rounded-full font-bold transition duration-300"
            >
              Reservasi Meja
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};