
import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { ChevronRight, ClipboardList, Search, Sparkles, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

const CATEGORIES = [
  { name: 'Minimalis', path: '/style/minimalis' },
  { name: 'Klasik', path: '/style/klasik' },
  { name: 'Modern', path: '/style/modern' }
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [featuredDesigns, setFeaturedDesigns] = useState<any[]>([]);

  useEffect(() => {
    const role = localStorage.getItem('user_role');
    if (role === UserRole.ARCHITECT) {
      navigate('/architect-home', { replace: true });
    }
    loadDesigns();
    window.addEventListener('storage', loadDesigns);
    return () => window.removeEventListener('storage', loadDesigns);
  }, [navigate]);

  const loadDesigns = () => {
    const savedDesigns = JSON.parse(localStorage.getItem('architect_designs') || '[]');
    setFeaturedDesigns(savedDesigns.slice(0, 4));
  };

  return (
    <Layout>
      <div className="p-4 pb-10 space-y-8">
        <div 
          onClick={() => navigate('/search')}
          className="relative cursor-pointer group"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <div className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-3.5 pl-12 pr-5 text-sm text-zinc-500">
            Cari desain rumah..
          </div>
        </div>

        <button 
          onClick={() => navigate('/orders')}
          className="w-full flex items-center justify-between bg-zinc-900 border border-zinc-800 p-4 rounded-2xl active:scale-95 transition-all shadow-lg"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-black">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-sm uppercase">Cek Status Proyek</p>
              <p className="text-zinc-600 text-[9px] uppercase tracking-widest">Pantau progres hunian</p>
            </div>
          </div>
          <ChevronRight className="text-zinc-600 w-4 h-4" />
        </button>

        {featuredDesigns.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h4 className="text-white font-bold text-sm uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yellow-400" /> Katalog Terbaru
              </h4>
              <button onClick={() => navigate('/search')} className="text-yellow-400 text-[10px] font-bold uppercase underline">Semua</button>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
              {featuredDesigns.map((design) => (
                <div 
                  key={design.id}
                  onClick={() => navigate('/design-detail', { state: design })}
                  className="min-w-[200px] bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer"
                >
                  <div className="h-28 relative">
                    <img src={design.img} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3">
                    <h5 className="text-white font-bold text-xs uppercase truncate">{design.title}</h5>
                    <p className="text-zinc-500 text-[9px] mt-1 uppercase">{design.style}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          <h4 className="text-zinc-600 font-bold text-[10px] uppercase tracking-widest px-1">Kategori</h4>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {CATEGORIES.map(cat => (
              <button 
                key={cat.name} 
                onClick={() => navigate(cat.path)}
                className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl whitespace-nowrap text-[10px] font-bold uppercase hover:border-yellow-400 transition-all"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div 
          onClick={() => navigate('/style/modern')}
          className="relative h-48 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl"
        >
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="Modern" className="w-full h-full object-cover brightness-50" />
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <h3 className="text-white font-black text-xl uppercase leading-none">Keajaiban Desain<br/>Modern</h3>
            <p className="text-yellow-400 text-[9px] font-bold uppercase mt-2 tracking-widest underline underline-offset-4">Konsultasi Sekarang</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
