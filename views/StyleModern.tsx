
import React from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SUB_TYPES = [
  {
    title: 'Modern Kontemporer',
    desc: 'Menampilkan desain yang sedang tren saat ini dengan garis-langit dinamis, material ramah lingkungan, dan konsep keterbukaan total antar ruang. Fokus pada fleksibilitas penggunaan area dan teknologi smarthome.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'Modern Tropis',
    desc: 'Dirancang khusus untuk iklim tropis dengan tritisan lebar, ventilasi silang yang masif, dan integrasi taman dalam ruangan. Mengaburkan batasan antara area indoor dan outdoor untuk sirkulasi udara yang menyegarkan.',
    img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'Modern Futuristik',
    desc: 'Eksperimen bentuk geometris non-konvensional dengan penggunaan material kaca, baja, dan pencahayaan LED dramatis. Desain ini merepresentasikan visi hunian masa depan yang berani dan inovatif.',
    img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=500&q=80'
  }
];

const StyleModern: React.FC = () => {
  const navigate = useNavigate();

  const handleDetailClick = (item: any) => {
    navigate('/design-detail', { state: item });
  };

  return (
    <Layout>
      <div className="p-6 space-y-8 pb-10">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-yellow-400 font-bold group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Kembali
        </button>

        <section>
          <h1 className="text-4xl font-black text-yellow-400 mb-4 tracking-tighter uppercase">GAYA MODERN</h1>
          <p className="text-zinc-400 leading-relaxed">
            Konsep hunian yang mendobrak batasan tradisional melalui eksperimen bentuk geometris yang berani dan penggunaan material industri mutakhir.
          </p>
        </section>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white border-l-4 border-yellow-400 pl-4">Sub-Tipe Pilihan</h2>
          {SUB_TYPES.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => handleDetailClick(item)}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-yellow-400/50 transition-all active:scale-[0.99] cursor-pointer group"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-zinc-500 text-sm mb-6 leading-relaxed line-clamp-3">{item.desc}</p>
                <button 
                  className="w-full bg-yellow-400 text-black font-black py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-300 transition-colors"
                >
                  Cek Detail <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default StyleModern;
