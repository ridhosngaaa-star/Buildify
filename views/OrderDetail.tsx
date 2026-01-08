
import React, { useEffect, useState, useRef } from 'react';
import Layout from '../components/Layout';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Ruler, Layers, Bed, Wallet, Hand, Clock, 
  CheckCircle2, Star, AlertCircle, MessageCircle, Send, 
  CreditCard, DollarSign, ArrowRight, FileCheck, Image as ImageIcon,
  ThumbsUp, MessageSquareText, X, Loader2, Sparkles, Clipboard
} from 'lucide-react';
import { UserRole, ProjectStatus } from '../types';
import { repository } from '../data/repository';

const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [isSubmittingDesign, setIsSubmittingDesign] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [priceInput, setPriceInput] = useState('');
  const [isSettingPrice, setIsSettingPrice] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const userRole = localStorage.getItem('user_role') as UserRole;
  const userName = localStorage.getItem('user_name') || 'User';

  useEffect(() => {
    const fetchData = () => {
      const found = repository.getProjectById(id || '');
      if (found) {
        setOrder(found);
        if (found.agreedPrice) setPriceInput(found.agreedPrice.toString());
      }
    };
    fetchData();
    const unsubscribe = repository.subscribe(fetchData);
    return () => unsubscribe();
  }, [id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [order?.messages]);

  const handleClaim = () => {
    repository.claimProject(id || '', userName);
  };

  const handleSubmitDesign = () => {
    setIsSubmittingDesign(true);
    setTimeout(() => {
      repository.submitFinalDesign(id || '', order.imageUrl);
      setIsSubmittingDesign(false);
    }, 2000);
  };

  const handleSetPrice = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(priceInput);
    if (isNaN(val) || val <= 0) return;
    
    setIsSettingPrice(true);
    setTimeout(() => {
      repository.setAgreedPrice(id || '', val);
      setIsSettingPrice(false);
    }, 800);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    repository.addMessage(id || '', userName, userRole, chatInput);
    setChatInput('');
  };

  const handleSubmitReview = () => {
    if (!reviewText.trim()) return;
    repository.completeProjectWithReview(id || '', rating, reviewText);
    setShowReviewModal(false);
  };

  const handlePaymentNavigation = () => {
    navigate('/payment', { 
      state: { 
        orderId: order.postId, 
        design: {
          title: order.title,
          image: order.imageUrl,
          architect: order.architectName,
          finalPrice: order.agreedPrice,
          adminFee: order.adminFee
        }
      } 
    });
  };

  if (!order) return <Layout><div className="p-10 text-center text-zinc-500">Memuat data...</div></Layout>;

  return (
    <Layout>
      <div className="p-6 space-y-8 pb-48 relative">
        {/* Review Modal */}
        {showReviewModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-[2.5rem] p-8 space-y-6 shadow-2xl relative">
              <button onClick={() => setShowReviewModal(false)} className="absolute top-6 right-6 text-zinc-500"><X className="w-5 h-5"/></button>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-black text-white uppercase tracking-tight">Proyek Selesai</h3>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Beri nilai untuk {order.architectName}</p>
              </div>

              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} onClick={() => setRating(star)}>
                    <Star className={`w-8 h-8 ${star <= rating ? 'text-yellow-400 fill-current' : 'text-zinc-700'}`} />
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Ulasan Anda</label>
                <textarea 
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-2xl p-4 text-xs text-white min-h-[120px] focus:border-yellow-400 outline-none"
                  placeholder="Kesan pengerjaan proyek..."
                />
              </div>

              <button 
                onClick={handleSubmitReview}
                className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl uppercase tracking-widest text-[10px]"
              >
                KIRIM & SELESAIKAN
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-zinc-900 rounded-full border border-zinc-800 active:scale-90 transition-all">
            <ChevronLeft className="w-5 h-5 text-yellow-400" />
          </button>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Pusat Kendali Proyek</h2>
        </div>

        {/* Main Status Display */}
        <div className="relative h-64 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl group">
          <img src={order.finalDesignUrl || order.imageUrl} alt={order.title} className="w-full h-full object-cover brightness-75 transition-transform duration-1000 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
          
          <div className="absolute top-4 left-4">
            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase flex items-center gap-2 shadow-xl border ${
              order.status === ProjectStatus.DONE ? 'bg-green-500/90 border-green-400 text-white' : 
              order.isPaid ? 'bg-yellow-400 text-black border-yellow-300' : 'bg-blue-500/90 border-blue-400 text-white'
            }`}>
              {order.status === ProjectStatus.DONE ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
              {order.status === ProjectStatus.DONE ? 'Lengkap & Selesai' : order.isPaid ? 'Sudah Dibayar' : order.finalDesignUrl ? 'Desain Dikirim' : 'Tahap Pengerjaan'}
            </span>
          </div>

          {order.finalDesignUrl && (
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div>
                <p className="text-yellow-400 text-[10px] font-black uppercase tracking-widest">Preview Hasil Akhir</p>
                <h3 className="text-white font-black text-lg uppercase leading-none">{order.title}</h3>
              </div>
              <div className="bg-black/50 backdrop-blur-md p-2 rounded-xl border border-white/10">
                 <ImageIcon className="w-5 h-5 text-white" />
              </div>
            </div>
          )}
        </div>

        {/* NEW SECTION: Client Requirements Details (Kebutuhan Klien) */}
        {order.requirements && (
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-6 shadow-xl animate-in fade-in duration-500">
             <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
                <Clipboard className="w-5 h-5 text-yellow-400" />
                <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Detail Kebutuhan Klien</h4>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Luas Tanah</p>
                   <div className="flex items-center gap-2">
                      <Ruler className="w-3 h-3 text-yellow-400" />
                      <p className="text-xs font-bold text-white">{order.requirements.landArea} m²</p>
                   </div>
                </div>
                <div className="space-y-1">
                   <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Jumlah Lantai</p>
                   <div className="flex items-center gap-2">
                      <Layers className="w-3 h-3 text-yellow-400" />
                      <p className="text-xs font-bold text-white">{order.requirements.floors} Lantai</p>
                   </div>
                </div>
                <div className="space-y-1">
                   <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Kamar Tidur</p>
                   <div className="flex items-center gap-2">
                      <Bed className="w-3 h-3 text-yellow-400" />
                      <p className="text-xs font-bold text-white">{order.requirements.rooms} Kamar</p>
                   </div>
                </div>
                <div className="space-y-1">
                   <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Estimasi Budget</p>
                   <div className="flex items-center gap-2">
                      <Wallet className="w-3 h-3 text-green-400" />
                      <p className="text-xs font-bold text-white">Rp {order.requirements.budget}</p>
                   </div>
                </div>
             </div>

             {order.requirements.specialRooms && (
               <div className="space-y-3 pt-2">
                  <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Ruangan Tambahan</p>
                  <div className="flex flex-wrap gap-2">
                     {order.requirements.specialRooms.split(',').map((room: string, i: number) => (
                       <span key={i} className="px-3 py-1 bg-black rounded-lg border border-zinc-800 text-[8px] font-black text-yellow-400 uppercase tracking-widest">
                         {room.trim()}
                       </span>
                     ))}
                  </div>
               </div>
             )}
          </div>
        )}

        {/* Architect Section: Step-by-Step Actions */}
        {userRole === UserRole.ARCHITECT && order.status === ProjectStatus.IN_PROGRESS && (
          <div className="space-y-4">
             {!order.agreedPrice ? (
                <div className="bg-zinc-900 border border-yellow-400/30 p-6 rounded-3xl space-y-4 shadow-xl">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-yellow-400" />
                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest">1. Tetapkan Harga Final</h4>
                  </div>
                  <form onSubmit={handleSetPrice} className="flex gap-2">
                    <input 
                      type="number" 
                      value={priceInput}
                      onChange={(e) => setPriceInput(e.target.value)}
                      className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white font-bold"
                      placeholder="Input harga (Rp)..."
                    />
                    <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-black text-[10px]">{isSettingPrice ? '...' : 'SET'}</button>
                  </form>
                  <p className="text-[8px] text-zinc-500 italic">* Biaya admin 2% otomatis masuk ke tagihan klien.</p>
                </div>
             ) : !order.finalDesignUrl ? (
                <div className="bg-zinc-900 border border-blue-500/30 p-6 rounded-3xl space-y-4 shadow-xl animate-in slide-in-from-bottom-2">
                   <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-blue-400" />
                      <h4 className="text-[10px] font-black text-white uppercase tracking-widest">2. Kirim Desain Final</h4>
                   </div>
                   <p className="text-zinc-500 text-[9px] uppercase font-bold">Harga disepakati: Rp {order.agreedPrice.toLocaleString('id-ID')}</p>
                   <button 
                    onClick={handleSubmitDesign}
                    disabled={isSubmittingDesign}
                    className="w-full bg-blue-500 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-[10px] tracking-widest"
                   >
                     {isSubmittingDesign ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                     {isSubmittingDesign ? 'MENGUNGGAH FILE...' : 'KIRIM HASIL DESAIN KE KLIEN'}
                   </button>
                </div>
             ) : (
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl text-center">
                   <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-2" />
                   <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Desain Berhasil Dikirim</p>
                   <p className="text-[8px] text-zinc-600 uppercase font-bold mt-1">Menunggu pembayaran dari klien</p>
                </div>
             )}
          </div>
        )}

        {/* Client Section: Step-by-Step Actions */}
        {userRole === UserRole.CUSTOMER && order.status === ProjectStatus.IN_PROGRESS && (
          <div className="space-y-4">
             {!order.agreedPrice ? (
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl flex items-center gap-4">
                   <MessageCircle className="w-6 h-6 text-yellow-400 animate-pulse" />
                   <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Menunggu Arsitek Menetapkan Harga...</p>
                </div>
             ) : !order.finalDesignUrl ? (
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl flex items-center gap-4">
                   <Clock className="w-6 h-6 text-blue-400 animate-spin" />
                   <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-relaxed">Arsitek sedang menyiapkan desain akhir seharga Rp {order.agreedPrice.toLocaleString('id-ID')}</p>
                </div>
             ) : !order.isPaid ? (
                <div className="bg-yellow-400 p-6 rounded-3xl shadow-2xl text-black space-y-4 animate-in zoom-in duration-300">
                   <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-black text-[12px] uppercase tracking-widest">Tinjau & Bayar</h4>
                        <p className="text-[9px] font-bold opacity-70 uppercase">Desain sudah dikirim oleh {order.architectName}</p>
                      </div>
                      <ImageIcon className="w-6 h-6 opacity-30" />
                   </div>

                   <div className="space-y-2 border-y border-black/10 py-4">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span>BIAYA DESAIN</span>
                        <span>Rp {order.agreedPrice.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-bold opacity-60">
                        <span>ADMIN BUILDIFY (2%)</span>
                        <span>Rp {order.adminFee.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between pt-2">
                        <span className="text-[12px] font-black uppercase">TOTAL</span>
                        <span className="text-xl font-black">Rp {(order.agreedPrice + order.adminFee).toLocaleString('id-ID')}</span>
                      </div>
                   </div>

                   <button 
                    onClick={handlePaymentNavigation}
                    className="w-full bg-black text-yellow-400 font-black py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-[10px] tracking-widest shadow-xl"
                   >
                     SETUJUI & BAYAR SEKARANG <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
             ) : (
                <div className="bg-green-500 p-6 rounded-3xl text-white text-center space-y-3">
                   <CheckCircle2 className="w-8 h-8 mx-auto" />
                   <h4 className="font-black text-xs uppercase tracking-widest">Pembayaran Lunas!</h4>
                   <p className="text-[9px] font-bold opacity-80 uppercase">Klik tombol di bawah untuk menyelesaikan proyek.</p>
                </div>
             )}
          </div>
        )}

        {/* Project Details Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">{order.title}</h1>
            <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-yellow-400 font-black text-[10px]">ID: {order.postId}</div>
          </div>
          <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
             <h4 className="text-[10px] font-black text-yellow-400 uppercase tracking-widest mb-2">Instruksi Klien</h4>
             <p className="text-zinc-400 text-sm leading-relaxed italic">"{order.buildingDescription}"</p>
          </div>
        </div>

        {/* Chat / Discussion Section */}
        {order.status !== ProjectStatus.OPEN && (
          <div className="space-y-4 border-t border-zinc-800 pt-8">
            <div className="flex items-center gap-2 mb-2 px-1">
              <MessageCircle className="w-5 h-5 text-yellow-400" />
              <h3 className="text-sm font-black text-white uppercase tracking-widest">Diskusi Harga & Desain</h3>
            </div>
            
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col h-[350px]">
              <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                {order.messages && order.messages.length > 0 ? (
                  order.messages.map((msg: any) => (
                    <div key={msg.id} className={`flex flex-col ${msg.sender === userName ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-2xl text-xs font-medium leading-relaxed ${
                        msg.sender === userName 
                          ? 'bg-yellow-400 text-black rounded-tr-none' 
                          : msg.sender === 'Sistem Buildify' 
                            ? 'bg-zinc-800/50 text-zinc-400 border border-zinc-700 italic text-center w-full rounded-none' 
                            : 'bg-zinc-800 text-white rounded-tl-none border border-zinc-700'
                      }`}>
                        <div className="flex items-center gap-1.5 mb-1">
                           <span className={`text-[8px] font-black uppercase ${msg.sender === userName ? 'text-black/60' : 'text-yellow-400'}`}>
                             {msg.sender}
                           </span>
                        </div>
                        {msg.text}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center opacity-20">
                    <MessageSquareText className="w-10 h-10 mb-2" />
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {order.status !== ProjectStatus.DONE && (
                <form onSubmit={handleSendMessage} className="p-3 bg-zinc-900 border-t border-zinc-800 flex gap-2">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Kirim pesan..."
                    className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white outline-none"
                  />
                  <button className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center text-black active:scale-90 shadow-lg"><Send className="w-5 h-5" /></button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Review Result (If DONE) */}
        {order.status === ProjectStatus.DONE && (
          <div className="bg-zinc-900 border border-green-500/30 p-6 rounded-3xl space-y-4 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Penilaian Klien</h4>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-3 h-3 ${s <= (order.rating || 0) ? 'text-yellow-400 fill-current' : 'text-zinc-700'}`} />
                ))}
              </div>
            </div>
            <p className="text-zinc-400 text-xs italic leading-relaxed">"{order.review}"</p>
          </div>
        )}

        {/* Global Action Bar */}
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-md px-6 z-[60]">
          {userRole === UserRole.ARCHITECT && order.status === ProjectStatus.OPEN && (
            <button 
              onClick={handleClaim}
              className="w-full bg-yellow-400 text-black font-black py-5 rounded-2xl shadow-2xl active:scale-95 transition-all uppercase tracking-[0.2em] text-xs"
            >
              TERIMA PROYEK INI
            </button>
          )}

          {userRole === UserRole.CUSTOMER && order.isPaid && order.status === ProjectStatus.IN_PROGRESS && (
            <button 
              onClick={() => setShowReviewModal(true)}
              className="w-full bg-green-500 text-white font-black py-5 rounded-2xl shadow-2xl active:scale-95 transition-all uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5" /> SELESAIKAN PROYEK
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default OrderDetail;
