
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

const Splash: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center p-8">
      <div className="relative mb-12 flex flex-col items-center">
        {/* Simplified House Outline Logo */}
        <div className="w-48 h-48 border-4 border-yellow-400 relative rounded-sm flex items-end justify-center">
           <div className="absolute top-[-44px] left-[-4px] w-[200px] h-0 border-l-[100px] border-l-transparent border-r-[100px] border-r-transparent border-b-[40px] border-b-yellow-400"></div>
           <div className="w-16 h-10 border-t-4 border-x-4 border-yellow-400 rounded-t-xl mb-0"></div>
        </div>
        <h1 className="text-6xl font-black text-yellow-400 tracking-tighter mt-[-20px] bg-black px-4 z-10">BUILDIFY</h1>
      </div>

      <button 
        onClick={() => navigate('/login')}
        className="mt-20 group relative flex flex-col items-center gap-4"
      >
        <div className="w-20 h-20 rounded-2xl bg-yellow-400 flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.3)] group-hover:scale-105 transition-transform">
          <LogIn className="w-10 h-10 text-black ml-1" />
        </div>
        <span className="text-yellow-400 font-bold text-xl tracking-widest uppercase">MASUK</span>
      </button>
    </div>
  );
};

export default Splash;
