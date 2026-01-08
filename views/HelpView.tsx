
import React from 'react';
import Layout from '../components/Layout';
import { ChevronLeft, HelpCircle, MessageSquare, Phone, Mail, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FAQS = [
  { q: 'Bagaimana cara memesan desain?', a: 'Pilih desain yang Anda suka, klik pesan sekarang dan selesaikan pembayaran.' },
  { q: 'Berapa lama proses pengerjaan?', a: 'Rata-rata memakan waktu 4-8 minggu tergantung kerumitan desain.' },
  { q: 'Apakah bisa revisi desain?', a: 'Ya, setiap paket memiliki kuota revisi yang berbeda.' },
];

const HelpView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="p-6 space-y-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-zinc-900 rounded-full border border-zinc-800">
            <ChevronLeft className="w-5 h-5 text-zinc-400" />
          </button>
          <h2 className="text-2xl font-black text-white">Bantuan</h2>
        </div>

        <div className="bg-yellow-400/10 border border-yellow-400/20 p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-black">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-yellow-400 font-bold">Butuh bantuan cepat?</h3>
            <p className="text-zinc-500 text-xs">CS kami siap membantu 24/7</p>
          </div>
        </div>

        <section className="space-y-4">
          <h3 className="text-white font-bold">Hubungi Kami</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center justify-center p-4 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-yellow-400 transition-colors gap-2">
              <MessageSquare className="w-5 h-5 text-yellow-400" />
              <span className="text-white text-xs font-bold">WhatsApp</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-yellow-400 transition-colors gap-2">
              <Phone className="w-5 h-5 text-yellow-400" />
              <span className="text-white text-xs font-bold">Telepon</span>
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-white font-bold">Pertanyaan Populer</h3>
          {FAQS.map((faq, i) => (
            <div key={i} className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-yellow-400 font-bold text-sm">
                <span>{faq.q}</span>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </section>
      </div>
    </Layout>
  );
};

export default HelpView;
