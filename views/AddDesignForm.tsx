
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, Send, CheckCircle2, LayoutDashboard, Type, FileText } from 'lucide-react';

const AddDesignForm: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    style: 'Modern',
    desc: '',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      // Menggunakan shared key 'architect_designs'
      const architectDesigns = JSON.parse(localStorage.getItem('architect_designs') || '[]');
      
      const newDesign = {
        ...formData,
        id: `DES-${Date.now()}`,
        architect: localStorage.getItem('user_name') || 'Arsitek Profesional',
        createdAt: new Date().toISOString(),
        rating: 0,
        price: 15000000 // Harga default untuk katalog
      };

      const updatedDesigns = [newDesign, ...architectDesigns];
      localStorage.setItem('architect_designs', JSON.stringify(updatedDesigns));
      
      // Sinkronisasi real-time antar tab/halaman
      window.dispatchEvent(new Event('storage'));
      
      setLoading(false);
      setSuccess(true);
      
      setTimeout(() => {
        navigate('/architect-home');
      }, 1500);
    }, 1500);
  };

  return (
    <Layout showNav={false}>
      <div className="p-6 space-y-8 pb-12 relative min-h-screen bg-black">
        {success && (
          <div className="fixed inset-0 bg-black/95 z-[100] flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(34,197,94,0.4)]">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">Desain Diposting!</h3>
            <p className="text-zinc-500 text-sm mt-2 max-w-xs font-bold uppercase tracking-widest leading-relaxed">Model desain Anda kini tersedia secara instan di katalog profesional Buildify.</p>
          </div>
        )}

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 bg-zinc-900 rounded-full border border-zinc-800 active:scale-90 transition-all z-10"
          >
            <ChevronLeft className="w-5 h-5 text-yellow-400" />
          </button>
          <h2 className="text-2xl font-black text-white tracking-tight uppercase">Tambah Desain Baru</h2>
        </div>

        <div className="bg-yellow-400/5 border border-yellow-400/10 p-4 rounded-3xl flex flex-col items-center shadow-inner">
          <div className="w-full aspect-video bg-zinc-900 border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer active:scale-95 transition-all">
            <img src={formData.img} alt="Preview" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-14 h-14 bg-yellow-400/20 rounded-full flex items-center justify-center mb-3">
                <Camera className="w-7 h-7 text-yellow-400" />
              </div>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Klik Untuk Ganti Gambar</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Judul Desain</label>
            <div className="relative group">
              <Type className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <input 
                type="text" 
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-yellow-400 transition-all text-white font-bold"
                placeholder="Misal: Minimalist Tropical Haven"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Kategori Utama</label>
            <div className="relative group">
              <LayoutDashboard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <select 
                value={formData.style}
                onChange={(e) => setFormData({...formData, style: e.target.value})}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-yellow-400 transition-all text-white appearance-none font-bold"
              >
                <option value="Modern">Modern</option>
                <option value="Minimalis">Minimalis</option>
                <option value="Klasik">Klasik</option>
                <option value="Industrial">Industrial</option>
                <option value="Skandinavia">Skandinavia</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Visi & Konsep Desain</label>
            <div className="relative group">
              <FileText className="absolute left-4 top-4 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <textarea 
                required
                value={formData.desc}
                onChange={(e) => setFormData({...formData, desc: e.target.value})}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-yellow-400 transition-all text-white min-h-[160px] font-medium leading-relaxed shadow-inner"
                placeholder="Ceritakan filosofi dibalik pemilihan material dan tata ruang desain ini..."
              ></textarea>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className={`w-full bg-yellow-400 text-black font-black py-5 rounded-2xl flex items-center justify-center gap-2 shadow-2xl shadow-yellow-400/30 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                POSTING DESAIN SEKARANG <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AddDesignForm;
