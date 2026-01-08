
import React from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, Heart, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FAVORITES = [
  { id: 1, title: 'Modern Luxury Villa', style: 'Modern', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: 'Minimalist Zen Home', style: 'Minimalis', img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400&q=80' },
];

const FavoritesView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-zinc-900 rounded-full border border-zinc-800">
            <ChevronLeft className="w-5 h-5 text-zinc-400" />
          </button>
          <h2 className="text-2xl font-black text-white">Favorit Saya</h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {FAVORITES.map(design => (
            <div 
              key={design.id} 
              onClick={() => navigate('/design-detail')}
              className="relative rounded-3xl overflow-hidden group border border-zinc-800 h-48 cursor-pointer"
            >
              <img src={design.img} alt={design.title} className="w-full h-full object-cover brightness-50 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 right-4 bg-red-500 p-2 rounded-full shadow-lg">
                <Heart className="w-4 h-4 text-white fill-current" />
              </div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-yellow-400 text-[10px] font-black uppercase tracking-widest mb-1">{design.style}</span>
                <h4 className="font-bold text-white text-xl">{design.title}</h4>
                <div className="flex items-center gap-2 text-zinc-400 text-xs mt-2 group-hover:text-yellow-400">
                  Detail Proyek <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default FavoritesView;
