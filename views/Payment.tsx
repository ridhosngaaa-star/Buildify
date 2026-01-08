
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { CreditCard, Wallet, Landmark, PhoneCall, CheckCircle2, ChevronLeft, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { repository } from '../data/repository';
import { ProjectStatus } from '../types';

type PaymentStep = 'SELECT' | 'CONFIRM' | 'PROCESSING' | 'SUCCESS';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState<PaymentStep>('SELECT');
  const [activeMethodId, setActiveMethodId] = useState('bank');

  const paymentInfo = location.state || null;

  const methods = [
    { id: 'wallet', name: 'Dompet Buildify', icon: Wallet, desc: 'Saldo: Rp 25.000.000' },
    { id: 'bank', name: 'Transfer Bank', icon: Landmark, desc: 'BCA, Mandiri, BNI, BRI' },
    { id: 'card', name: 'Kartu Kredit/Debit', icon: CreditCard, desc: 'Visa, Mastercard' },
    { id: 'e-money', name: 'E-Money', icon: PhoneCall, desc: 'GoPay, OVO, ShopeePay' },
  ];

  const selectedMethod = methods.find(m => m.id === activeMethodId);

  const handleProcessPayment = () => {
    setStep('PROCESSING');
    
    setTimeout(() => {
      if (paymentInfo && paymentInfo.orderId) {
        // Mark project as officially paid
        repository.markAsPaid(paymentInfo.orderId);
      }
      setStep('SUCCESS');
    }, 2500);
  };

  if (!paymentInfo) {
    return (
      <Layout>
        <div className="p-10 text-center space-y-4">
          <p className="text-zinc-500">Anda tidak memiliki tagihan aktif.</p>
          <button onClick={() => navigate('/orders')} className="text-yellow-400 font-bold underline uppercase text-xs">Cek Status Proyek</button>
        </div>
      </Layout>
    )
  }

  const { design } = paymentInfo;
  const totalAmount = (design.finalPrice || 15000000) + (design.adminFee || 0);

  if (step === 'SELECT') {
    return (
      <Layout>
        <div className="p-6 space-y-8">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 bg-zinc-900 rounded-full border border-zinc-800">
              <ChevronLeft className="w-5 h-5 text-yellow-400" />
            </button>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">Pembayaran</h2>
          </div>

          <div className="bg-yellow-400 p-6 rounded-3xl text-black shadow-xl shadow-yellow-400/10">
            <p className="text-sm font-bold opacity-70 uppercase tracking-widest">Total Tagihan</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-xl font-bold">Rp</span>
              <span className="text-4xl font-black">{totalAmount.toLocaleString('id-ID')}</span>
            </div>
            <div className="mt-4 pt-4 border-t border-black/10 flex justify-between items-center">
              <p className="text-xs font-bold uppercase tracking-widest leading-none truncate max-w-[200px]">PROYEK: {design.title}</p>
              <div className="px-2 py-0.5 bg-black/10 rounded font-black text-[10px]">FIXED</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-black text-xs text-zinc-500 uppercase tracking-widest px-1">Pilih Metode Aman</h3>
            <div className="space-y-3">
              {methods.map(method => (
                <button 
                  key={method.id}
                  onClick={() => setActiveMethodId(method.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    activeMethodId === method.id 
                      ? 'bg-zinc-800 border-yellow-400 shadow-lg scale-[1.02]' 
                      : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-xl transition-colors ${
                      activeMethodId === method.id ? 'bg-yellow-400 text-black' : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      <method.icon className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <p className={`font-bold ${activeMethodId === method.id ? 'text-white' : 'text-zinc-400'}`}>{method.name}</p>
                      <p className="text-xs text-zinc-500">{method.desc}</p>
                    </div>
                  </div>
                  {activeMethodId === method.id && <CheckCircle2 className="text-yellow-400 w-5 h-5" />}
                </button>
              ))}
            </div>
          </div>

          <button 
            className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl shadow-[0_15px_30px_rgba(250,204,21,0.2)] hover:scale-[1.02] active:scale-95 transition-all mt-4 uppercase tracking-widest"
            onClick={() => setStep('CONFIRM')}
          >
            KONFIRMASI PEMBAYARAN
          </button>
        </div>
      </Layout>
    );
  }

  if (step === 'CONFIRM') {
    return (
      <Layout>
        <div className="p-6 space-y-8">
          <div className="flex items-center gap-4">
            <button onClick={() => setStep('SELECT')} className="p-2 bg-zinc-900 rounded-full border border-zinc-800">
              <ChevronLeft className="w-5 h-5 text-yellow-400" />
            </button>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">Konfirmasi</h2>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-6">
            <div className="flex gap-4 border-b border-zinc-800 pb-4">
              <img src={design.image} className="w-16 h-16 rounded-xl object-cover" alt="design" />
              <div>
                <h4 className="font-bold text-white uppercase text-sm">{design.title}</h4>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Arsitek: {design.architect || 'Profesional'}</p>
                <p className="text-yellow-400 font-black text-sm mt-1">Rp {totalAmount.toLocaleString('id-ID')}</p>
              </div>
            </div>

            <div className="space-y-4 text-[10px] font-black uppercase tracking-widest">
              <div className="flex justify-between">
                <span className="text-zinc-500">Biaya Desain Disepakati</span>
                <span className="text-white">Rp {(design.finalPrice || 0).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Biaya Admin Buildify (2%)</span>
                <span className="text-white text-yellow-400">Rp {(design.adminFee || 0).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-zinc-800">
                <span className="text-zinc-400">Total Akhir</span>
                <span className="text-yellow-400 text-lg">Rp {totalAmount.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Pilihan Terverifikasi</h4>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center text-black">
                   {selectedMethod && <selectedMethod.icon className="w-5 h-5" />}
                </div>
                <span className="text-white font-bold uppercase text-xs">{selectedMethod?.name}</span>
              </div>
              <button onClick={() => setStep('SELECT')} className="text-yellow-400 text-[10px] font-black uppercase tracking-widest underline">Ganti</button>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800">
             <ShieldCheck className="w-5 h-5 text-green-500 shrink-0" />
             <p className="text-[10px] text-zinc-500 leading-relaxed italic uppercase font-bold">
               Pembayaran aman dijamin oleh sistem proteksi Buildify.
             </p>
          </div>

          <button 
            className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl shadow-xl shadow-yellow-400/20 hover:scale-[1.02] active:scale-95 transition-all mt-4 uppercase tracking-widest"
            onClick={handleProcessPayment}
          >
            BAYAR SEKARANG
          </button>
        </div>
      </Layout>
    );
  }

  if (step === 'PROCESSING') {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8 text-center">
        <Loader2 className="w-16 h-16 text-yellow-400 animate-spin mb-6" />
        <h2 className="text-2xl font-black text-white uppercase tracking-widest mb-2">Memproses Aman</h2>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest max-w-xs leading-relaxed">Sistem sedang memverifikasi transaksi...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
      <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(34,197,94,0.3)]">
        <CheckCircle2 className="w-12 h-12 text-white" />
      </div>
      <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-2 text-center">Berhasil Dibayar</h2>
      <p className="text-zinc-400 text-center mb-10 max-w-xs text-xs font-bold uppercase tracking-widest leading-relaxed">Dana Anda aman di Buildify. Silakan kembali ke detail proyek untuk konfirmasi akhir.</p>
      
      <div className="w-full max-w-xs space-y-3">
        <button 
          onClick={() => navigate('/orders')}
          className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 uppercase tracking-widest"
        >
          KEMBALI KE PROYEK <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Payment;
