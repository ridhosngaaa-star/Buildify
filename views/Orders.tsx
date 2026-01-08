
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { ChevronRight, Clock, ClipboardList, Search, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { repository } from '../data/repository';
import { Project, ProjectStatus } from '../types';

const Orders: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const currentClient = localStorage.getItem('user_name') || 'Pelanggan Buildify';

  useEffect(() => {
    const fetchData = () => {
      setProjects(repository.getProjectsByClient(currentClient));
    };

    fetchData();
    const unsubscribe = repository.subscribe(fetchData);
    return () => unsubscribe();
  }, [currentClient]);

  return (
    <Layout>
      <div className="p-4 space-y-6 flex flex-col min-h-[70vh]">
        <div className="flex items-center justify-between">
           <h2 className="text-2xl font-black text-yellow-400 uppercase tracking-tight">Proyek Saya</h2>
           <div className="px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800 text-[10px] font-black text-zinc-500 uppercase">
             {projects.length} Total
           </div>
        </div>
        
        {projects.length > 0 ? (
          <div className="space-y-4">
            {projects.map(proj => (
              <div 
                key={proj.postId} 
                onClick={() => navigate(`/order-detail/${proj.postId}`)}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group cursor-pointer hover:border-yellow-400/30 transition-all active:scale-[0.99] shadow-lg"
              >
                <div className="relative h-32">
                  <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover brightness-75" />
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1.5 shadow-xl ${
                      proj.status === ProjectStatus.DONE ? 'bg-green-500 text-white' : 
                      proj.status === ProjectStatus.IN_PROGRESS ? 'bg-blue-500 text-white' : 'bg-zinc-700 text-white'
                    }`}>
                      {proj.status === ProjectStatus.DONE ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {proj.status}
                    </span>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-black text-lg text-white uppercase tracking-tight">{proj.title}</h4>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">ID: {proj.postId} • {proj.style}</p>
                    <p className="text-yellow-400 font-black mt-1">Estimasi Rp {proj.price.toLocaleString('id-ID')}</p>
                  </div>
                  <button className="bg-zinc-800 p-2 rounded-xl">
                    <ChevronRight className="w-6 h-6 text-yellow-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-6">
            <ClipboardList className="w-12 h-12 text-zinc-800" />
            <h3 className="text-xl font-black text-white uppercase tracking-tight">Belum Ada Proyek</h3>
            <button 
              onClick={() => navigate('/')}
              className="px-8 py-4 bg-yellow-400 text-black font-black rounded-xl shadow-xl uppercase tracking-widest"
            >
              <Search className="w-4 h-4 inline mr-2" /> CARI INSPIRASI
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Orders;
