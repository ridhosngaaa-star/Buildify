
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { ChevronLeft, Mail, Lock, User as UserIcon, CheckCircle2, Eye, EyeOff, AlertCircle, HardHat, Users } from 'lucide-react';
import { repository } from '../data/repository';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{message: string, type: 'SUCCESS' | 'ERROR'} | null>(null);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLoginMode && !name)) return;

    setIsSubmitting(true);
    setFeedback(null);

    setTimeout(() => {
      if (isLoginMode) {
        const result = repository.login(email, password);
        if (result.success && result.user) {
          if (result.user.role !== role) {
            setIsSubmitting(false);
            setFeedback({
              message: `Akun ini terdaftar sebagai ${result.user.role === UserRole.ARCHITECT ? 'Arsitek' : 'Pelanggan'}. Ubah pilihan role di atas.`,
              type: 'ERROR'
            });
            return;
          }

          localStorage.setItem('user_id', result.user.id);
          localStorage.setItem('user_role', result.user.role);
          localStorage.setItem('user_name', result.user.name);
          localStorage.setItem('user_email', result.user.email);
          localStorage.setItem('user_avatar', result.user.avatar);

          setFeedback({ message: `Selamat datang, ${result.user.name}!`, type: 'SUCCESS' });
          setTimeout(() => {
            setIsSubmitting(false);
            navigate(result.user!.role === UserRole.ARCHITECT ? '/architect-home' : '/');
          }, 1000);
        } else {
          setIsSubmitting(false);
          setFeedback({ message: result.error || 'Login gagal.', type: 'ERROR' });
        }
      } else {
        const result = repository.register(email, name, password, role);
        if (result.success) {
          setFeedback({ message: 'Registrasi berhasil! Silakan login.', type: 'SUCCESS' });
          setTimeout(() => {
            setIsSubmitting(false);
            setIsLoginMode(true);
          }, 1500);
        } else {
          setIsSubmitting(false);
          setFeedback({ message: result.error || 'Registrasi gagal.', type: 'ERROR' });
        }
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      {feedback && (
        <div className="fixed top-10 left-6 right-6 z-[100] animate-in fade-in slide-in-from-top-4 duration-500">
          <div className={`p-4 rounded-2xl border flex items-center gap-3 shadow-2xl ${
            feedback.type === 'SUCCESS' ? 'bg-green-500/10 border-green-500/50 text-green-500' : 'bg-red-500/10 border-red-500/50 text-red-500'
          }`}>
            {feedback.type === 'SUCCESS' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <p className="text-[10px] font-black uppercase tracking-widest">{feedback.message}</p>
          </div>
        </div>
      )}

      <button onClick={() => navigate('/splash')} className="mb-8 w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-zinc-800 active:scale-90 transition-all z-10">
        <ChevronLeft className="w-6 h-6 text-yellow-400" />
      </button>

      <div className="mb-8">
        <h2 className="text-4xl font-black mb-2 tracking-tight uppercase">
          Buildify <span className="text-yellow-400">{isLoginMode ? 'Login' : 'Daftar'}</span>
        </h2>
        <p className="text-zinc-500 text-sm font-medium">Masuk sebagai Pelanggan atau Arsitek Profesional.</p>
      </div>

      {/* Role Selection Tabs */}
      <div className="flex bg-zinc-900 p-1 rounded-2xl border border-zinc-800 mb-8">
        <button 
          onClick={() => setRole(UserRole.CUSTOMER)}
          className={`flex-1 py-4 rounded-xl flex items-center justify-center gap-2 transition-all ${role === UserRole.CUSTOMER ? 'bg-yellow-400 text-black shadow-lg' : 'text-zinc-500'}`}
        >
          <Users className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Pelanggan</span>
        </button>
        <button 
          onClick={() => setRole(UserRole.ARCHITECT)}
          className={`flex-1 py-4 rounded-xl flex items-center justify-center gap-2 transition-all ${role === UserRole.ARCHITECT ? 'bg-yellow-400 text-black shadow-lg' : 'text-zinc-500'}`}
        >
          <HardHat className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Arsitek</span>
        </button>
      </div>

      <form onSubmit={handleAuth} className="space-y-4">
        {!isLoginMode && (
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Nama Lengkap</label>
            <div className="relative group">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-yellow-400 outline-none transition-all font-bold"
                placeholder="Nama Anda"
              />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Email</label>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-yellow-400 outline-none transition-all font-bold"
              placeholder="email@example.com"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Password</label>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" />
            <input 
              type={showPassword ? 'text' : 'password'} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-12 text-sm text-white focus:border-yellow-400 outline-none transition-all font-bold"
              placeholder="••••••••"
              required
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button 
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-yellow-400 text-black font-black py-5 rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-yellow-400/20 active:scale-95 transition-all uppercase tracking-[0.2em] text-xs mt-6"
        >
          {isSubmitting ? <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : isLoginMode ? 'MASUK' : 'DAFTAR'}
        </button>

        <button 
          type="button"
          onClick={() => setIsLoginMode(!isLoginMode)}
          className="w-full text-zinc-500 font-black text-[10px] uppercase tracking-widest py-4 hover:text-white transition-colors"
        >
          {isLoginMode ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
        </button>
      </form>
    </div>
  );
};

export default Login;
