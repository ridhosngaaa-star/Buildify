
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { History, Wallet, Heart, HelpCircle, LogOut, ChevronRight, Briefcase, Award, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Nama_Pengguna');
  const [userEmail, setUserEmail] = useState('email:example@gmail.com');
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const userRole = localStorage.getItem('user_role');

  useEffect(() => {
    loadUserData();
    window.addEventListener('storage', loadUserData);
    return () => window.removeEventListener('storage', loadUserData);
  }, []);

  const loadUserData = () => {
    const savedName = localStorage.getItem('user_name');
    const savedEmail = localStorage.getItem('user_email');
    const savedAvatar = localStorage.getItem('user_avatar');
    
    if (savedName) setUserName(savedName);
    if (savedEmail) setUserEmail(savedEmail);
    if (savedAvatar) setUserAvatar(savedAvatar);
  };

  const menuItems = userRole === UserRole.ARCHITECT 
    ? [
        { label: 'Proyek Yang Dikerjakan', icon: Briefcase, path: '/architect-home' },
        { label: 'Pencapaian & Rating', icon: Award, path: '/achievements' },
        { label: 'Saldo Arsitek', icon: Wallet, path: '/payment' },
        { label: 'Pusat Bantuan', icon: HelpCircle, path: '/help' },
      ]
    : [
        { label: 'Riwayat Pemesanan', icon: History, path: '/orders' },
        { label: 'Dompet & Pembayaran', icon: Wallet, path: '/payment' },
        { label: 'Favorit Saya', icon: Heart, path: '/favorites' },
        { label: 'Pusat Bantuan', icon: HelpCircle, path: '/help' },
      ];

  const defaultAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`;

  return (
    <Layout>
      <div className="p-6 pb-20 min-h-screen">
        {/* User Info Section */}
        <div className="flex flex-col items-center mb-10 mt-6 text-center">
          <div 
            onClick={() => navigate('/edit-profile')}
            className="relative group cursor-pointer"
          >
            <div className="w-28 h-28 rounded-full border-4 border-yellow-400/20 p-1 shadow-2xl transition-transform group-hover:scale-105 bg-zinc-900 overflow-hidden">
              <img 
                src={userAvatar || defaultAvatar} 
                alt="Avatar" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="absolute bottom-1 right-1 w-8 h-8 bg-yellow-400 border-4 border-black rounded-full shadow-lg flex items-center justify-center">
                <Camera className="w-3.5 h-3.5 text-black" />
            </div>
            {userRole === UserRole.ARCHITECT && (
               <div className="absolute -top-1 -right-1 bg-yellow-400 text-black p-1.5 rounded-lg shadow-lg">
                  <Award className="w-4 h-4" />
               </div>
            )}
          </div>
          <div className="mt-5 space-y-1">
            <h3 className="text-2xl font-black text-white uppercase tracking-tight leading-tight">{userName}</h3>
            <p className="text-yellow-400/80 text-[10px] font-black uppercase tracking-[0.2em]">{userRole === UserRole.ARCHITECT ? 'Professional Architect' : 'Premium Member'}</p>
            <p className="text-zinc-600 text-xs font-medium">{userEmail}</p>
          </div>
          <button 
            onClick={() => navigate('/edit-profile')}
            className="mt-6 px-8 py-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-yellow-400 hover:border-yellow-400/50 transition-all active:scale-95 shadow-xl"
          >
            Pengaturan Profil & Akun
          </button>
        </div>

        {/* Menu Items */}
        <div className="space-y-3">
          {menuItems.map((item, idx) => (
            <button 
              key={idx}
              onClick={() => navigate(item.path)}
              className="w-full flex items-center justify-between p-5 bg-zinc-900/50 hover:bg-zinc-900 rounded-[2rem] border border-transparent hover:border-zinc-800 transition-all group text-left shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-zinc-800 flex items-center justify-center rounded-2xl group-hover:bg-yellow-400 group-hover:text-black transition-all shadow-inner">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="font-bold text-white text-sm uppercase tracking-tight">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-yellow-400 transition-transform group-hover:translate-x-1" />
            </button>
          ))}
        </div>

        <button 
          onClick={() => {
            localStorage.clear();
            navigate('/splash');
          }}
          className="w-full mt-10 flex items-center justify-center gap-3 p-5 text-red-500/80 hover:bg-red-500/5 border border-transparent hover:border-red-500/20 rounded-[2rem] transition-all font-black uppercase tracking-widest text-[10px] active:scale-95 shadow-md"
        >
          <LogOut className="w-4 h-4" />
          Keluar Dari Akun
        </button>

        <div className="mt-12 text-center opacity-20">
           <p className="text-[10px] font-black uppercase tracking-[0.3em]">Buildify v1.2.0</p>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
