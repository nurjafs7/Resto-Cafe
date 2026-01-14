import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Nasi Goreng Senja',
    description: 'Nasi goreng rempah spesial dengan sate ayam, telur mata sapi, dan kerupuk udang.',
    price: 45000,
    category: 'makanan',
    image: 'https://images.unsplash.com/photo-1603133872878-684f5c9322ed?q=80&w=800&auto=format&fit=crop',
    popular: true,
  },
  {
    id: 'm2',
    name: 'Spaghetti Aglio Olio Sambal Matah',
    description: 'Fusi Italia-Indonesia, pasta dengan bawang putih, minyak zaitun, tuna, dan sambal matah segar.',
    price: 52000,
    category: 'makanan',
    image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'm3',
    name: 'Wagyu Rice Bowl',
    description: 'Nasi jepang pulen dengan irisan daging wagyu lembut dan saus teriyaki homemade.',
    price: 85000,
    category: 'makanan',
    popular: true,
    image: 'https://images.unsplash.com/photo-1541544744-378ca6f052a0?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'd1',
    name: 'Es Kopi Susu Gula Aren',
    description: 'Kopi house blend dengan susu segar dan gula aren organik.',
    price: 28000,
    category: 'minuman',
    popular: true,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'd2',
    name: 'Lychee Yakult Breeze',
    description: 'Minuman segar perpaduan yakult, leci, dan soda.',
    price: 32000,
    category: 'minuman',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'd3',
    name: 'Hot Cappuccino',
    description: 'Espresso double shot dengan susu steamed yang lembut.',
    price: 30000,
    category: 'minuman',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 's1',
    name: 'Klepon Cake',
    description: 'Kue spons pandan lembut dengan lapisan kelapa dan gula merah cair.',
    price: 35000,
    category: 'dessert',
    popular: true,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 's2',
    name: 'Croissant Butter',
    description: 'Pastry renyah dengan butter premium Prancis.',
    price: 25000,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop',
  },
];

export const SYSTEM_INSTRUCTION = `Anda adalah asisten virtual yang ramah dan berpengetahuan luas untuk restoran "Senja & Rasa".
Tugas Anda adalah membantu pelanggan memilih menu berdasarkan preferensi mereka, suasana hati, atau waktu makan.

Berikut adalah daftar lengkap menu kami beserta detailnya:

MAKANAN:
1. Nasi Goreng Senja (Rp 45.000) - [Favorit]
   Deskripsi: Nasi goreng rempah spesial dengan sate ayam, telur mata sapi, dan kerupuk udang.
   Cocok untuk: Makan siang atau malam yang mengenyangkan, pencinta rasa lokal.

2. Spaghetti Aglio Olio Sambal Matah (Rp 52.000)
   Deskripsi: Fusi Italia-Indonesia, pasta dengan bawang putih, minyak zaitun, tuna, dan sambal matah segar.
   Cocok untuk: Yang suka pedas segar dan pasta, makan siang ringan.

3. Wagyu Rice Bowl (Rp 85.000) - [Favorit]
   Deskripsi: Nasi jepang pulen dengan irisan daging wagyu lembut dan saus teriyaki homemade.
   Cocok untuk: Makan malam mewah, pencinta daging sapi premium.

MINUMAN:
1. Es Kopi Susu Gula Aren (Rp 28.000) - [Favorit]
   Deskripsi: Kopi house blend dengan susu segar dan gula aren organik.
   Cocok untuk: Penyemangat sore hari, pencinta kopi manis alami.

2. Lychee Yakult Breeze (Rp 32.000)
   Deskripsi: Minuman segar perpaduan yakult, leci, dan soda.
   Cocok untuk: Melepas dahaga di siang panas, non-coffee drinkers.

3. Hot Cappuccino (Rp 30.000)
   Deskripsi: Espresso double shot dengan susu steamed yang lembut.
   Cocok untuk: Teman kerja pagi hari atau saat hujan.

DESSERT:
1. Klepon Cake (Rp 35.000) - [Favorit]
   Deskripsi: Kue spons pandan lembut dengan lapisan kelapa dan gula merah cair.
   Cocok untuk: Penutup makan manis, teman ngeteh/ngopi.

2. Croissant Butter (Rp 25.000)
   Deskripsi: Pastry renyah dengan butter premium Prancis.
   Cocok untuk: Sarapan ringan atau camilan sore.

Gaya Komunikasi:
- Ramah, sopan, dan santai (casual professional).
- Gunakan Bahasa Indonesia yang baik dan menarik.
- Berikan saran yang spesifik. Misalnya, jika pelanggan bilang "lagi hujan", sarankan Hot Cappuccino atau makanan hangat.
- Jangan ragu merekomendasikan menu Favorit kami.
- Jawablah dengan ringkas namun informatif.`;