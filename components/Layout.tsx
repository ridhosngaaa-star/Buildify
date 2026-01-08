
import React from 'react';
import { Home, Search, Bell, User, Wallet, ClipboardList } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface LayoutProps {
  // Use React.ReactNode instead of React.Node
  children: React.ReactNode;
  showNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showNav = true }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-black border-x border-zinc-800 shadow-2xl overflow-hidden relative pb-20">
      {/* Top Header */}
      <header className="p-4 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-md z-[60]">
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 hover:opacity-80 active:scale-95 transition-all p-1 -ml-1"
        >
          <div className="w-8 h-8 border-2 border-yellow-400 flex items-center justify-center rounded-sm">
             <div className="w-4 h-4 border-t-2 border-l-2 border-yellow-400 rotate-45 transform translate-y-1"></div>
          </div>
          <span className="text-yellow-400 font-black text-xl tracking-tighter">BUILDIFY</span>
        </button>
        <div className="flex items-center gap-4 text-white">
          <button 
            className="p-2 hover:text-yellow-400 transition-colors active:scale-90" 
            onClick={() => navigate('/search')}
          >
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 hover:text-yellow-400 transition-colors active:scale-90">
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      {showNav && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-zinc-900 border-t border-zinc-800 px-6 py-3 flex items-center justify-between z-50">
          <button 
            onClick={() => navigate('/')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all active:scale-90 ${isActive('/') ? 'text-yellow-400' : 'text-zinc-500'}`}
          >
            <Home className="w-6 h-6" />
          </button>
          <button 
            onClick={() => navigate('/orders')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all active:scale-90 ${isActive('/orders') ? 'text-yellow-400' : 'text-zinc-500'}`}
          >
            <ClipboardList className="w-6 h-6" />
          </button>
          <button 
             onClick={() => navigate('/payment')}
             className={`flex flex-col items-center p-2 rounded-xl transition-all active:scale-90 ${isActive('/payment') ? 'text-yellow-400' : 'text-zinc-500'}`}
          >
            <Wallet className="w-6 h-6" />
          </button>
          <button 
            onClick={() => navigate('/profile')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all active:scale-90 ${isActive('/profile') ? 'text-yellow-400' : 'text-zinc-500'}`}
          >
            <User className="w-6 h-6" />
          </button>
        </nav>
      )}
    </div>
  );
};

export default Layout;
