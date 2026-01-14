import React from 'react';
import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-coffee-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 font-serif font-bold text-2xl mb-6">
              <Coffee className="text-gold-500" />
              <span>Senja & Rasa</span>
            </div>
            <p className="text-coffee-300 mb-6 leading-relaxed">
              Menghadirkan kehangatan dalam setiap cangkir dan cerita dalam setiap piring. Tempat di mana rasa bertemu dengan kenangan.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-coffee-800 p-2 rounded-full hover:bg-gold-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-coffee-800 p-2 rounded-full hover:bg-gold-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-coffee-800 p-2 rounded-full hover:bg-gold-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-gold-500">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-coffee-300 hover:text-white transition">Beranda</a></li>
              <li><a href="#features" className="text-coffee-300 hover:text-white transition">Tentang Kami</a></li>
              <li><a href="#menu" className="text-coffee-300 hover:text-white transition">Menu & Harga</a></li>
              <li><a href="#reservation" className="text-coffee-300 hover:text-white transition">Reservasi</a></li>
              <li><a href="#" className="text-coffee-300 hover:text-white transition">Karir</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-gold-500">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-coffee-300">
                <MapPin className="shrink-0 mt-1" size={18} />
                <span>Jl. Damai Sejahtera No. 88,<br />Jakarta Selatan, 12190</span>
              </li>
              <li className="flex items-center gap-3 text-coffee-300">
                <Phone size={18} />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-3 text-coffee-300">
                <Mail size={18} />
                <span>halo@senjadanrasa.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-gold-500">Jam Operasional</h4>
            <ul className="space-y-3 text-coffee-300">
              <li className="flex justify-between">
                <span>Senin - Jumat</span>
                <span>10:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sabtu</span>
                <span>08:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Minggu</span>
                <span>08:00 - 22:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-coffee-800 pt-8 text-center text-coffee-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Senja & Rasa Resto & Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};