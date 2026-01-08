
import React from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SUB_TYPES = [
  {
    title: 'Klasik Victorian',
    desc: 'Menampilkan kemewahan era abad ke-19 dengan detail ornamen yang sangat rumit, atap curam, dan fasad asimetris. Dominasi warna-warna berani dan material berkualitas tinggi memberikan kesan prestisius yang tak tertandingi.',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'Klasik Kolonial',
    desc: 'Menonjolkan simetri bangunan yang sempurna dengan pilar-pilar tinggi di pintu masuk utama. Gaya ini memberikan kesan formal, kokoh, dan berwibawa, sangat populer untuk hunian besar dengan halaman luas.',
    img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'Klasik Mediterania',
    desc: 'Membawa suasana pesisir Eropa dengan dinding bertekstur kasar, atap genteng merah, dan jendela berbentuk lengkung (arch). Sangat mengutamakan area semi-outdoor dan ventilasi silang yang natural.',
    img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=500&q=80'
  }
];

const StyleKlasik: React.FC = () => {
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
          <h1 className="text-4xl font-black text-yellow-400 mb-4 tracking-tighter uppercase">GAYA KLASIK</h1>
          <p className="text-zinc-400 leading-relaxed">
            Representasi kemewahan abadi yang menampilkan kemegahan melalui proporsi bangunan simetris dan detail artistik yang sangat teliti.
          </p>
        </section>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white border-l-4 border-yellow-400 pl-4">Sub-Kategori Eksklusif</h2>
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

export default StyleKlasik;
