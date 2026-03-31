"use client";

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  Lock, 
  Search,
  LayoutDashboard,
  LogOut,
  ChevronRight,
  Package,
  Wrench,
  CreditCard,
  RefreshCcw,
  AlertCircle
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

// --- Supabase Init ---
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

function LandingPage({ onAccess }) {
  const [shopId, setShopId] = useState('');

  const handleAccess = (e) => {
    e.preventDefault();
    if (shopId.trim()) {
      onAccess(shopId.trim().toUpperCase());
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a] font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 py-4">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#00b37a] text-white p-1.5 rounded-lg font-black text-xl">LM</div>
            <span className="text-xl font-extrabold tracking-tight">Lmanager<span className="text-[#00b37a]">.</span></span>
          </div>
          <div className="flex items-center gap-4">
             <span className="hidden md:block text-xs font-bold text-slate-400">94 822 612</span>
             <button className="bg-[#00b37a] text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg shadow-emerald-200">
               Support
             </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col justify-center py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold mb-6">
            <Zap size={14} /> CLOUD DASHBOARD ACTIVE
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight text-slate-900">
            Check your Shop <br/> 
            <span className="text-[#00b37a]">From Everywhere</span>
          </h1>
          <p className="text-slate-500 text-lg mb-12 max-w-xl mx-auto font-medium">
            Access your stock, repairs, and financial stats in real-time from your mobile. Fully synchronized with your Lmanager desktop software.
          </p>

          {/* Access Portal */}
          <div className="max-w-md mx-auto p-8 bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-emerald-100">
            <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-100 animate-bounce">
              <Search size={28} />
            </div>
            <h2 className="text-2xl font-black mb-2 text-slate-900">Shop Access</h2>
            <p className="text-slate-400 text-sm mb-8 font-medium">Enter your unique <strong>Machine ID</strong> to start.</p>
            
            <form onSubmit={handleAccess} className="space-y-4">
              <input 
                type="text" 
                placeholder="Ex: AD6E95D0B7EE" 
                value={shopId}
                onChange={(e) => setShopId(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-[#00b37a] focus:ring-4 focus:ring-emerald-50 outline-none transition-all text-center font-mono text-xl font-bold uppercase tracking-widest bg-slate-50 text-slate-800"
                required
              />
              <button type="submit" className="w-full bg-[#0f172a] text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200">
                Connect Dashboard <ArrowRight size={22} />
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-100 text-center">
        <p className="text-slate-400 text-[10px] font-black tracking-widest uppercase">Lmanager Professional © 2024</p>
        <p className="text-slate-800 font-bold mt-2 flex items-center justify-center gap-2">
           <Smartphone size={14} className="text-[#00b37a]" /> remote monitoring active
        </p>
      </footer>
    </div>
  );
}

function Dashboard({ shopId, onLogout }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    if (!supabase) {
      setError("Cloud not configured (Missing Envs)");
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const { data: file, error: downloadError } = await supabase.storage
        .from('lmanager-vault')
        .download(`shops/${shopId}/data.json`);

      if (downloadError) throw downloadError;
      const text = await file.text();
      setData(JSON.parse(text));
    } catch (err) {
      console.error(err);
      setError("Shop data not found or access denied.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [shopId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 font-black text-xs tracking-widest uppercase animate-pulse">Syncing Cloud...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-8 shadow-inner">
          <AlertCircle size={40} />
        </div>
        <h2 className="text-3xl font-black mb-3 text-slate-900 leading-tight">Access Denied</h2>
        <p className="text-slate-400 mb-10 max-w-xs font-medium leading-relaxed">
           ID: <span className="text-red-500 font-bold">{shopId}</span><br/>
           Make sure your Desktop app is currently synchronizing.
        </p>
        <button onClick={onLogout} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-800 transition-all active:scale-95">
           Return Home
        </button>
      </div>
    );
  }

  const repairs = data?.repairs || [];
  const inventory = data?.inventory || [];
  
  const stats = [
    { label: 'Available Stock', value: inventory.length, icon: Package, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'In Repairs', value: repairs.filter(r => r.status && r.status !== 'Terminé').length, icon: Wrench, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { label: 'Today Turnover', value: 'Live Scan', icon: CreditCard, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 text-slate-900 font-sans">
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 px-6 py-5 flex justify-between items-center sticky top-0 z-40 transition-all shadow-sm">
         <div className="flex items-center gap-3">
            <div className="bg-[#00b37a] text-white p-1.5 rounded-lg font-black text-sm">LM</div>
            <div className="min-w-0">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter leading-none mb-1">SHOP ID</p>
               <h1 className="font-bold text-slate-800 truncate max-w-[120px] leading-none text-sm font-mono">{shopId}</h1>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={fetchData} className="p-2.5 text-slate-400 hover:text-[#00b37a] transition-colors rounded-xl hover:bg-emerald-50">
              <RefreshCcw size={22} />
            </button>
            <button onClick={onLogout} className="p-2.5 text-slate-400 hover:text-red-500 transition-colors rounded-xl hover:bg-red-50">
              <LogOut size={22} />
            </button>
          </div>
      </header>

      <div className="px-6 py-8 max-w-lg mx-auto">
        <div className="mb-10 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Status</h2>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Remote Monitoring</p>
          </div>
           <div className="text-right">
            <div className="bg-emerald-50 border border-emerald-100 rounded-full py-1 px-3 flex items-center gap-2">
               <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" /> 
               <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Connected</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 mb-10">
          {stats.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-200 flex items-center gap-6 shadow-xl shadow-slate-200/40 hover:scale-[1.02] transition-transform duration-300">
              <div className={`w-16 h-16 rounded-3xl ${s.bg} flex items-center justify-center ${s.color} shadow-inner`}>
                <s.icon size={28} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{s.label}</p>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{s.value}</p>
              </div>
              <ChevronRight className="ml-auto text-slate-200" size={24} />
            </div>
          ))}
        </div>

        {/* Inventory Section */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-2xl shadow-slate-200/50">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
               <h3 className="font-black text-slate-900 text-xl tracking-tight">Stock View</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Live from Desktop</p>
            </div>
            <span className="text-xs bg-indigo-600 text-white font-black px-3 py-1.5 rounded-full shadow-lg shadow-indigo-100">{inventory.length}</span>
          </div>
          <div className="divide-y divide-slate-50 max-h-[500px] overflow-auto custom-scrollbar">
             {inventory.length > 0 ? (
               inventory.map((p, i) => (
                <div key={i} className="p-6 flex justify-between items-center hover:bg-slate-50/50 transition-colors group">
                  <div className="min-w-0 pr-4">
                    <h4 className="font-bold text-slate-800 text-base leading-tight group-hover:text-[#00b37a] transition-colors">{p.model}</h4>
                    <div className="flex items-center gap-2 mt-1">
                       <span className="text-[9px] font-black text-indigo-400 uppercase bg-indigo-50 px-1.5 py-0.5 rounded leading-none">{p.brand}</span>
                       <p className="text-[10px] text-slate-400 font-mono font-medium tracking-tighter">{p.imei}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-black text-slate-900 text-lg leading-none mb-1">{p.buyPrice} <span className="text-[10px] text-slate-400">TND</span></p>
                    <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">In Stock</p>
                  </div>
                </div>
               ))
             ) : (
               <div className="p-20 text-center flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                     <Package size={32} />
                  </div>
                  <p className="text-slate-300 text-sm font-black uppercase tracking-widest">Empty Inventory</p>
               </div>
             )}
          </div>
        </div>
      </div>
     
      {/* Dynamic Tab Bar */}
      <nav className="fixed bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-2xl rounded-[2rem] border border-white/10 px-8 py-4 flex justify-between items-center z-50 shadow-2xl shadow-slate-900/40">
        <button className="text-[#00b37a] flex flex-col items-center gap-1.5 group">
          <LayoutDashboard size={26} className="group-active:scale-90 transition-transform" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">Home</span>
        </button>
        <button className="text-slate-500/60 flex flex-col items-center gap-1.5 group">
          <Package size={26} className="group-active:scale-90 transition-transform" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">Stock</span>
        </button>
        <button className="text-slate-500/60 flex flex-col items-center gap-1.5 group">
          <Wrench size={26} className="group-active:scale-90 transition-transform" />
          <span className="text-[9px] font-black uppercase tracking-widest leading-none">Repair</span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  const [shopId, setShopId] = useState(null);

  // Auto-login if ID in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) setShopId(id.toUpperCase());
  }, []);

  return (
    <div>
      {!shopId ? (
        <LandingPage onAccess={(id) => setShopId(id)} />
      ) : (
        <Dashboard shopId={shopId} onLogout={() => setShopId(null)} />
      )}
    </div>
  );
}
