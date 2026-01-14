import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';
import { ReservationData } from '../types';

export const Reservation: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 2,
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 text-center py-12">
        <div className="bg-green-50 rounded-3xl p-12 max-w-2xl mx-auto border border-green-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-coffee-900 mb-4">Reservasi Berhasil!</h2>
          <p className="text-coffee-600 mb-8">
            Terima kasih, {formData.name}. Kami telah menerima permintaan reservasi Anda untuk {formData.guests} orang pada tanggal {formData.date} pukul {formData.time}. Konfirmasi akan dikirim ke email Anda.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-coffee-800 text-white px-8 py-3 rounded-full hover:bg-coffee-700 transition"
          >
            Buat Reservasi Lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row gap-12 bg-coffee-50 rounded-3xl overflow-hidden shadow-lg">
        {/* Image Side */}
        <div className="hidden lg:block lg:w-5/12 relative">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
            alt="Restaurant Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-coffee-900/30"></div>
          <div className="absolute bottom-12 left-12 right-12 text-white">
            <h3 className="text-3xl font-serif font-bold mb-4">Rayakan Momen Spesial</h3>
            <p className="text-coffee-100">Kami menyediakan tempat terbaik untuk ulang tahun, anniversary, atau sekadar makan malam romantis.</p>
          </div>
        </div>

        {/* Form Side */}
        <div className="w-full lg:w-7/12 p-8 md:p-12 lg:p-16">
          <h2 className="text-4xl font-serif font-bold text-coffee-900 mb-6">Reservasi Meja</h2>
          <p className="text-coffee-600 mb-8">Silakan isi formulir di bawah ini untuk mengamankan meja Anda.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-coffee-700 ml-1">Nama Lengkap</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-coffee-700 ml-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-coffee-700 ml-1 flex items-center gap-2">
                  <Calendar size={16} /> Tanggal
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-coffee-700 ml-1 flex items-center gap-2">
                  <Clock size={16} /> Jam
                </label>
                <select
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent appearance-none"
                >
                  <option value="">Pilih Jam</option>
                  <option value="17:00">17:00</option>
                  <option value="18:00">18:00</option>
                  <option value="19:00">19:00</option>
                  <option value="20:00">20:00</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-coffee-700 ml-1 flex items-center gap-2">
                  <Users size={16} /> Jumlah
                </label>
                <input
                  type="number"
                  name="guests"
                  min="1"
                  max="20"
                  required
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-coffee-700 ml-1">Catatan Tambahan (Opsional)</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                placeholder="Ada alergi makanan atau permintaan khusus?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-coffee-800 hover:bg-coffee-900 text-white font-bold py-4 rounded-xl transition duration-300 shadow-lg transform hover:-translate-y-1"
            >
              Konfirmasi Reservasi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};