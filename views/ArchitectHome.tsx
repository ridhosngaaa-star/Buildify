
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import { HardHat, Briefcase, Plus, Hand, RefreshCw, Clock, ChevronRight } from 'lucide-react';
import { repository } from '../data/repository';
import { Project, ProjectStatus } from '../types';

const ArchitectHome: React.FC = () => {
  const navigate = useNavigate();
  const [openProjects, setOpenProjects] = useState<Project[]>([]);
  const [myProjects, setMyProjects] = useState<Project[]>([]);
  const [tab, setTab] = useState<'ANTREAN' | 'SAYA'>('ANTREAN');
  const archName = localStorage.getItem('user_name') || 'Arsitek Profesional';

  useEffect(() => {
    const fetchData = () => {
      setOpenProjects(repository.getOpenProjects());
      setMyProjects(repository.getProjectsByArchitect(archName));
    };
    fetchData();
    const unsubscribe = repository.subscribe(fetchData);
    return () => unsubscribe();
  }, [archName]);

  const handleClaim = (id: string) => {
    repository.claimProject(id, archName);
    setTab('SAYA');
  };

  return (
    <Layout>
      <div className="p-6 space-y-6 pb-24 min-h-screen bg-black">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-yellow-400 uppercase flex items-center gap-2 tracking-tight">
            <HardHat className="w-5 h-5" /> Arsitek Hub
          </h2>
          <button onClick={() => window.location.reload()} className="p-2 bg-zinc-900 rounded-xl border border-zinc-800 active:scale-90">
            <RefreshCw className="w-4 h-4 text-zinc-500" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-zinc-900 p-1 rounded-2xl border border-zinc-800 shadow-lg">
          <button 
            onClick={() => setTab('ANTREAN')}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === 'ANTREAN' ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/10' : 'text-zinc-500'}`}
          >
            Antrean Klien ({openProjects.length})
          </button>
          <button 
            onClick={() => setTab('SAYA')}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === 'SAYA' ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/10' : 'text-zinc-500'}`}
          >
            Pekerjaan Saya ({myProjects.length})
          </button>
        </div>

        {/* Project List */}
        <div className="space-y-4">
          {(tab === 'ANTREAN' ? openProjects : myProjects).map(proj => (
            <div 
              key={proj.postId} 
              onClick={() => navigate(`/order-detail/${proj.postId}`)}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer hover:border-yellow-400/30 transition-all group"
            >
              <div className="h-32 relative">
                <img src={proj.imageUrl} className="w-full h-full object-cover brightness-50 group-hover:scale-105 transition-transform duration-700" alt={proj.title} />
                <div className="absolute top-3 left-3 flex gap-2">
                   <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[8px] font-black text-white uppercase tracking-widest border border-white/10">
                     {proj.style}
                   </span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-black text-white text-sm uppercase tracking-tight">{proj.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                     <Clock className="w-3 h-3 text-zinc-500" />
                     <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">{proj.clientName}</p>
                  </div>
                </div>
                {tab === 'ANTREAN' ? (
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleClaim(proj.postId); }}
                    className="p-3 bg-yellow-400 rounded-xl text-black active:scale-90 shadow-lg shadow-yellow-400/10"
                  >
                    <Hand className="w-4 h-4" />
                  </button>
                ) : (
                   <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-yellow-400 transition-colors" />
                )}
              </div>
              <div className="px-4 pb-4">
                <p className="text-zinc-500 text-[10px] italic line-clamp-1 border-t border-zinc-800/50 pt-3">
                  "{proj.buildingDescription}"
                </p>
              </div>
            </div>
          ))}

          {(tab === 'ANTREAN' ? openProjects : myProjects).length === 0 && (
            <div className="py-24 flex flex-col items-center justify-center opacity-30">
               <Briefcase className="w-12 h-12 mb-4" />
               <p className="text-[10px] font-black uppercase tracking-[0.2em]">Belum ada data proyek</p>
            </div>
          )}
        </div>

        {/* Post Design Button */}
        <button 
          onClick={() => navigate('/add-design')}
          className="fixed bottom-24 right-6 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-black shadow-2xl shadow-yellow-400/40 z-50 active:scale-90 transition-all"
        >
          <Plus className="w-8 h-8" />
        </button>
      </div>
    </Layout>
  );
};

export default ArchitectHome;
