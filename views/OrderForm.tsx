
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Ruler, Layers, Wallet, Send, Bed, Plus, X, Sparkles, FileText } from 'lucide-react';
import { repository } from '../data/repository';
import { ProjectStatus } from '../types';

const OrderForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isPosting, setIsPosting] = useState(false);
  const [newRoomInput, setNewRoomInput] = useState('');
  
  const designData = location.state || { 
    title: 'Desain Kustom', 
    style: 'Modern', 
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' 
  };

  const [formData, setFormData] = useState({
    landArea: '',
    floors: '1',
    rooms: '2',
    specialRooms: [] as string[],
    budget: '',
    notes: ''
  });

  const addSpecialRoom = () => {
    if (newRoomInput.trim() && !formData.specialRooms.includes(newRoomInput.trim())) {
      setFormData({
        ...formData,
        specialRooms: [...formData.specialRooms, newRoomInput.trim()]
      });
      setNewRoomInput('');
    }
  };

  const removeSpecialRoom = (index: number) => {
    const updatedRooms = [...formData.specialRooms];
    updatedRooms.splice(index, 1);
    setFormData({ ...formData, specialRooms: updatedRooms });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSpecialRoom();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPosting(true);
    
    setTimeout(() => {
      const clientName = localStorage.getItem('user_name') || 'Pelanggan Buildify';
      
      const newProject = {
        postId: `PRJ-${Math.floor(Math.random() * 90000) + 10000}`,
        clientName: clientName,
        buildingDescription: formData.notes,
        imageUrl: designData.img || designData.image || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        status: ProjectStatus.OPEN,
        style: designData.style,
        title: designData.title,
        price: 15000000,
        createdAt: new Date().toISOString(),
        requirements: {
          ...formData,
          specialRooms: formData.specialRooms.join(', ')
        }
      };

      repository.addProject(newProject);
      navigate('/orders');
    }, 1200);
  };

  return (
    <Layout showNav={false}>
      <div className="p-6 space-y-8 bg-black min-h-screen pb-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-zinc-900 rounded-full border border-zinc-800 active:scale-90 transition-all">
            <ChevronLeft className="w-5 h-5 text-yellow-400" />
          </button>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Kebutuhan Hunian</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Basic Stats */}
          <div className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Luas Tanah (m²)</label>
                <div className="relative group">
                  <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
                  <input 
                    type="number" 
                    value={formData.landArea}
                    onChange={(e) => setFormData({...formData, landArea: e.target.value})}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-yellow-400 outline-none transition-all font-bold"
                    placeholder="Luas"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Lantai</label>
                <div className="relative group">
                  <Layers className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
                  <select 
                    value={formData.floors}
                    onChange={(e) => setFormData({...formData, floors: e.target.value})}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white appearance-none outline-none focus:border-yellow-400 transition-all font-bold"
                  >
                    <option value="1">1 Lantai</option>
                    <option value="2">2 Lantai</option>
                    <option value="3">3 Lantai</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Jumlah Kamar Tidur</label>
              <div className="relative group">
                <Bed className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
                <select 
                  value={formData.rooms}
                  onChange={(e) => setFormData({...formData, rooms: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white appearance-none outline-none focus:border-yellow-400 transition-all font-bold"
                >
                  <option value="1">1 Kamar</option>
                  <option value="2">2 Kamar</option>
                  <option value="3">3 Kamar</option>
                  <option value="4">4 Kamar</option>
                  <option value="5+">5+ Kamar</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Dynamic Special Rooms */}
          <div className="space-y-4">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Ruangan Tambahan (Ingin Ruang Apa?)</label>
            <div className="flex gap-2">
              <div className="relative flex-1 group">
                <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
                <input 
                  type="text" 
                  value={newRoomInput}
                  onChange={(e) => setNewRoomInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-yellow-400 outline-none transition-all font-bold"
                  placeholder="Misal: Musholla, Perpustakaan..."
                />
              </div>
              <button 
                type="button"
                onClick={addSpecialRoom}
                className="bg-zinc-900 border border-zinc-800 px-5 rounded-2xl text-yellow-400 active:scale-90 transition-all hover:bg-zinc-800"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>

            {/* List of Tags */}
            <div className="flex flex-wrap gap-2">
              {formData.specialRooms.length > 0 ? (
                formData.specialRooms.map((room, index) => (
                  <div key={index} className="flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/20 py-2 px-4 rounded-full text-yellow-400 animate-in zoom-in duration-300">
                    <span className="text-[10px] font-black uppercase">{room}</span>
                    <button type="button" onClick={() => removeSpecialRoom(index)}>
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest italic ml-1">Belum ada ruang tambahan ditambahkan</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Estimasi Budget (Rp)</label>
            <div className="relative group">
              <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <input 
                type="text" 
                value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-yellow-400 outline-none transition-all font-bold"
                placeholder="Misal: 500.000.000"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Catatan Tambahan & Visi</label>
            <div className="relative group">
              <FileText className="absolute left-4 top-5 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <textarea 
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white min-h-[140px] focus:border-yellow-400 outline-none transition-all font-medium leading-relaxed"
                placeholder="Ceritakan detail impian Anda..."
                required
              ></textarea>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isPosting}
            className="w-full bg-yellow-400 text-black font-black py-5 rounded-2xl flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-xs shadow-2xl shadow-yellow-400/20 active:scale-95 transition-all"
          >
            {isPosting ? <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : <>POSTING PROYEK <Send className="w-4 h-4" /></>}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default OrderForm;
