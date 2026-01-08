
import React, { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, Search, Filter, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ALL_DESIGNS = [
  { id: 1, title: 'Modern Luxury Villa', style: 'Modern', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: 'Minimalist Zen Home', style: 'Minimalis', img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400&q=80' },
  { id: 3, title: 'European Royal Palace', style: 'Klasik', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80' },
  { id: 4, title: 'Industrial Loft', style: 'Modern', img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=400&q=80' },
  { id: 5, title: 'Garden Sanctuary', style: 'Minimalis', img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=400&q=80' },
];

const SearchView: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query) return ALL_DESIGNS;
    return ALL_DESIGNS.filter(d => 
      d.title.toLowerCase().includes(query.toLowerCase()) || 
      d.style.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <Layout>
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 bg-zinc-900 rounded-full border border-zinc-800 hover:border-yellow-400/50 transition-all active:scale-90 z-10"
            aria-label="Back"
          >
            <ChevronLeft className="w-5 h-5 text-yellow-400" />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              autoFocus
              type="text" 
              placeholder="Cari gaya rumah..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-yellow-400 transition-all text-white"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h3 className="text-zinc-400 font-bold text-xs uppercase tracking-widest">
            {query ? `Hasil untuk "${query}"` : 'Desain Populer'}
          </h3>
          <button className="flex items-center gap-1.5 text-yellow-400 text-xs font-bold bg-yellow-400/10 px-3 py-1.5 rounded-lg border border-yellow-400/20 active:scale-95 transition-all">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
        </div>

        <div className="space-y-4">
          {results.length > 0 ? results.map(design => (
            <div 
              key={design.id} 
              onClick={() => navigate('/design-detail', { state: design })}
              className="flex gap-4 bg-zinc-900/50 p-3 rounded-2xl border border-zinc-800 hover:border-yellow-400/30 transition-all cursor-pointer group active:scale-[0.98]"
            >
              <img src={design.img} alt={design.title} className="w-24 h-24 rounded-xl object-cover shadow-md" />
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-yellow-400 text-[10px] font-black uppercase tracking-widest mb-1">{design.style}</span>
                <h4 className="font-bold text-white group-hover:text-yellow-400 transition-colors">{design.title}</h4>
                <div className="mt-3 flex items-center text-zinc-500 text-[10px] font-bold gap-1 uppercase">
                  Lihat Detail <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-20">
               <p className="text-zinc-500 italic">Tidak ditemukan hasil pencarian..</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default SearchView;
