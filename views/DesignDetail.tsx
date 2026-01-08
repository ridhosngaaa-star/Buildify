
import React from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, Star, Ruler, Clock, MessageSquare } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const DesignDetail: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const designData = location.state || {
    title: 'Modern Luxury Villa',
    desc: 'Desain ini mengutamakan kemewahan melalui pemilihan material marmer premium dan pencahayaan yang terintegrasi dengan plafon. Setiap sudut dirancang untuk memberikan kenyamanan maksimal sekaligus menjaga estetika visual yang prestisius.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  };

  return (
    <Layout>
      <div className="p-6 pb-32 space-y-8">
        <button 
          onClick={() => navigate(-1)} 
          className="mb-4 flex items-center gap-2 text-yellow-400 font-bold group p-2 -ml-2 rounded-lg hover:bg-zinc-900 transition-all active:scale-95 z-10"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Kembali
        </button>

        <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl">
          <img src={designData.img} alt={designData.title} className="w-full h-full object-cover" />
          <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full font-black text-xs">EKSLUSIF</div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-black text-white leading-tight uppercase tracking-tight">{designData.title}</h1>
              <p className="text-yellow-400 font-bold">Arsitek: Buildify Professional</p>
            </div>
            <div className="flex items-center gap-1 bg-zinc-900 px-3 py-1.5 rounded-xl border border-zinc-800">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-white font-bold text-sm">4.9</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-zinc-800">
            <div className="text-center">
              <Ruler className="w-5 h-5 text-zinc-500 mx-auto mb-1" />
              <p className="text-white text-sm font-bold">250m²</p>
              <p className="text-zinc-600 text-[10px] uppercase">Luas Tanah</p>
            </div>
            <div className="text-center">
              <Clock className="w-5 h-5 text-zinc-500 mx-auto mb-1" />
              <p className="text-white text-sm font-bold">4-6 mgg</p>
              <p className="text-zinc-600 text-[10px] uppercase">Waktu Pengerjaan</p>
            </div>
            <div className="text-center">
              <MessageSquare className="w-5 h-5 text-zinc-500 mx-auto mb-1" />
              <p className="text-white text-sm font-bold">Gratis</p>
              <p className="text-zinc-600 text-[10px] uppercase">Konsultasi</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white border-b-2 border-yellow-400 w-fit pb-1">Detail Konsep</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {designData.desc}
            </p>
          </div>
        </div>

        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 z-40">
           <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-4 rounded-3xl flex items-center justify-between shadow-2xl">
              <div>
                <p className="text-zinc-500 text-xs font-bold uppercase">Mulai Dari</p>
                <p className="text-yellow-400 text-xl font-black">Rp 15.000.000</p>
              </div>
              <button 
                onClick={() => navigate('/order-form', { state: designData })}
                className="bg-yellow-400 text-black font-black px-6 py-3 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-yellow-400/20"
              >
                PESAN SEKARANG
              </button>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default DesignDetail;
