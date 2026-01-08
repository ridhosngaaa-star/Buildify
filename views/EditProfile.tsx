
import React, { useState, useEffect, useRef } from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, User, Mail, Lock, Save, Camera, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [username, setUsername] = useState('Nama_Pengguna');
  const [email, setEmail] = useState('example@gmail.com');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem('user_name');
    const savedEmail = localStorage.getItem('user_email');
    const savedAvatar = localStorage.getItem('user_avatar');
    
    if (savedName) setUsername(savedName);
    if (savedEmail) setEmail(savedEmail);
    if (savedAvatar) setAvatar(savedAvatar);
  }, []);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setAvatar(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    // Save to localStorage
    localStorage.setItem('user_name', username);
    localStorage.setItem('user_email', email);
    if (avatar) {
      localStorage.setItem('user_avatar', avatar);
    }
    
    if (password && password !== '••••••••') {
        localStorage.setItem('user_password_hint', 'changed'); 
    }

    // Trigger sync event for other views (like Profile.tsx)
    window.dispatchEvent(new Event('storage'));

    setTimeout(() => {
      setSaving(false);
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/profile');
      }, 1200);
    }, 1000);
  };

  const defaultAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`;

  return (
    <Layout showNav={false}>
      <div className="p-6 space-y-8 pb-12 relative min-h-screen">
        {showSuccess && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex flex-col items-center justify-center p-8 animate-in fade-in duration-300 text-center">
             <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mb-4 shadow-[0_0_50px_rgba(250,204,21,0.4)]">
                <CheckCircle2 className="w-10 h-10 text-black" />
             </div>
             <h3 className="text-xl font-black text-white uppercase tracking-widest">Berhasil!</h3>
             <p className="text-zinc-500 text-sm mt-2">Profil dan foto Anda telah diperbarui.</p>
          </div>
        )}

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 bg-zinc-900 rounded-full border border-zinc-800 hover:border-yellow-400/50 transition-all active:scale-90 z-10"
            aria-label="Back"
          >
            <ChevronLeft className="w-5 h-5 text-yellow-400" />
          </button>
          <h2 className="text-2xl font-black text-white tracking-tight uppercase">Pengaturan Profil</h2>
        </div>

        {/* Profile Image Section */}
        <div className="flex flex-col items-center">
          <div 
            onClick={handleAvatarClick}
            className="relative group cursor-pointer active:scale-95 transition-all"
          >
            <div className="w-32 h-32 rounded-full border-4 border-yellow-400/20 p-1 overflow-hidden bg-zinc-900 shadow-2xl relative">
              <img 
                src={avatar || defaultAvatar} 
                alt="Avatar" 
                className="w-full h-full object-cover group-hover:brightness-50 transition-all" 
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                 <Camera className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-9 h-9 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-black shadow-lg">
                <ImageIcon className="w-4 h-4 text-black" />
            </div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
          <button 
            type="button"
            onClick={handleAvatarClick}
            className="mt-4 text-[10px] text-zinc-400 font-black uppercase tracking-widest bg-zinc-900 px-4 py-2 rounded-xl border border-zinc-800 hover:border-yellow-400/30 transition-all"
          >
            Ganti Foto Profil
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Nama Pengguna</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-yellow-400 transition-all text-white font-bold"
                placeholder="Username"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Alamat Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-yellow-400 transition-all text-white font-bold"
                placeholder="Email Address"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Kata Sandi Baru</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-yellow-400 transition-all text-white font-bold"
                placeholder="••••••••"
              />
            </div>
            <p className="text-[9px] text-zinc-600 px-1 italic">Kosongkan jika tidak ingin mengubah kata sandi.</p>
          </div>

          <div className="pt-6">
            <button 
              type="submit"
              disabled={saving || showSuccess}
              className={`w-full bg-yellow-400 text-black font-black py-5 rounded-2xl flex items-center justify-center gap-2 shadow-2xl shadow-yellow-400/20 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest ${saving ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {saving ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  SIMPAN PERUBAHAN
                </>
              )}
            </button>
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="w-full mt-4 text-zinc-500 font-black py-2 hover:text-white transition-colors text-[10px] uppercase tracking-widest active:opacity-70"
            >
              Batalkan Perubahan
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default EditProfile;
