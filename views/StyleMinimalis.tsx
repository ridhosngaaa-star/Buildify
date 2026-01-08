
import React from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SUB_TYPES = [
  {
    title: 'Minimalis Skandinavia',
    desc: 'Menonjolkan fungsionalitas dengan pencahayaan alami maksimal, penggunaan material kayu terang, dan palet warna netral yang menciptakan suasana hangat (Hygge). Cocok untuk hunian yang mengutamakan kenyamanan dalam kesederhanaan.',
    img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'Minimalis Zen (Jepang)',
    desc: 'Terinspirasi dari estetika tradisional Jepang yang menekankan pada keseimbangan, ketenangan, dan penggunaan elemen alam seperti batu dan air. Desain ini menggunakan sekat geser dan ruang terbuka untuk meditasi visual.',
    img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'Minimalis Industrial',
    desc: 'Memadukan struktur bangunan yang ekspos seperti dinding bata atau beton dengan furnitur simpel. Karakter utamanya adalah kejujuran material, langit-langit tinggi, dan penggunaan aksen logam hitam yang tegas.',
    img: 'https://images.unsplash.com/photo-1513584684031-4345abc4f2ad?auto=format&fit=crop&w=500&q=80'
  }
];

const StyleMinimalis: React.FC = () => {
  const navigate = useNavigate();

  const handleDetailClick = (item: any) => {
    navigate('/design-detail', { state: item });
  };

  return (
    <Layout>
      <div className="p-6 space-y-8 pb-10">
        <button 
          onClick={() => navigate(-1)} 
          className="mb-4 flex items-center gap-2 text-yellow-400 font-bold group p-2 -ml-2 rounded-lg hover:bg-zinc-900 transition-all active:scale-95 z-10"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Kembali
        </button>

        <section>
          <h1 className="text-4xl font-black text-yellow-400 mb-4 tracking-tighter uppercase">GAYA MINIMALIS</h1>
          <p className="text-zinc-400 leading-relaxed">
            Filosofi desain yang mengedepankan fungsionalitas dan efisiensi ruang tanpa mengorbankan estetika. Dengan prinsip "less is more", gaya ini menggunakan garis-garis bersih untuk menciptakan suasana hunian yang tenang dan lega.
          </p>
        </section>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white border-l-4 border-yellow-400 pl-4">Sub-Tipe Pilihan</h2>
          {SUB_TYPES.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => handleDetailClick(item)}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-yellow-400/50 transition-all active:scale-[0.99] cursor-pointer group shadow-lg"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-zinc-500 text-sm mb-6 leading-relaxed line-clamp-3">{item.desc}</p>
                <button 
                  className="w-full bg-yellow-400 text-black font-black py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-300 transition-colors active:scale-95"
                >
                  Lihat Detail <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default StyleMinimalis;
