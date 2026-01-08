
import React from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, Gift, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PromoDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="p-6 space-y-8 pb-10">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-yellow-400 font-bold group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Kembali
        </button>

        <div className="h-64 rounded-3xl overflow-hidden relative">
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" alt="Promo" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>

        <section className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-400 rounded-2xl text-black">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-yellow-400">DISKON 20%</h1>
              <p className="text-zinc-500 font-bold">Paket Desain Eksklusif</p>
            </div>
          </div>

          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl space-y-4">
            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <Calendar className="w-4 h-4 text-yellow-400" /> Berakhir dalam: 5 Hari
            </div>
            <p className="text-zinc-300 leading-relaxed text-sm">
              Wujudkan rumah impian Anda sekarang dengan potongan harga khusus. Berlaku untuk seluruh kategori desain: Minimalis, Klasik, dan Modern.
            </p>
            <div className="pt-4">
               <span className="text-xs text-zinc-500 block mb-2">Kode Promo:</span>
               <div className="bg-black border border-dashed border-yellow-400 p-4 rounded-xl text-center font-black text-xl tracking-[0.3em] text-yellow-400">
                  BUILDMODERN20
               </div>
            </div>
          </div>
        </section>

        <button className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-yellow-400/20 active:scale-95">
          GUNAKAN PROMO INI
        </button>
      </div>
    </Layout>
  );
};

export default PromoDetail;
