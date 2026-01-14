import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Semua' },
    { id: 'makanan', label: 'Makanan' },
    { id: 'minuman', label: 'Minuman' },
    { id: 'dessert', label: 'Dessert' },
  ];

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-coffee-900 mb-4">Menu Andalan</h2>
        <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
        <p className="text-coffee-600 mt-4 max-w-2xl mx-auto">
          Setiap hidangan disiapkan oleh chef profesional menggunakan bahan lokal berkualitas tinggi.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeCategory === cat.id
                ? 'bg-coffee-800 text-white shadow-lg transform scale-105'
                : 'bg-white text-coffee-600 hover:bg-coffee-100 border border-coffee-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
              {item.popular && (
                <div className="absolute top-4 right-4 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  FAVORIT
                </div>
              )}
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-coffee-900 leading-tight">{item.name}</h3>
              </div>
              <p className="text-coffee-500 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-coffee-50">
                <span className="text-gold-600 font-bold text-lg">
                  Rp {item.price.toLocaleString('id-ID')}
                </span>
                <button className="w-8 h-8 rounded-full bg-coffee-100 text-coffee-700 flex items-center justify-center hover:bg-coffee-800 hover:text-white transition-colors">
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};