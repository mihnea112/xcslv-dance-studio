import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background-dark text-slate-100 font-display pb-20 md:pb-0">
      <main className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-20 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-white mb-2">Admin Dashboard</h1>
            <p className="text-slate-400 max-w-lg">Monitorizează activitatea studioului și gestionează rezervările.</p>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-primary text-background-dark px-5 py-2.5 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">add</span>
              Rezervare nouă
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-surface-dark border border-white/5 p-6 rounded-2xl hover:border-primary/20 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
                <span className="material-symbols-outlined">calendar_month</span>
              </div>
              <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">+12%</span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Rezervări Astăzi</h3>
            <p className="text-3xl font-black text-white">24</p>
          </div>
          
          <div className="bg-surface-dark border border-white/5 p-6 rounded-2xl hover:border-primary/20 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">+8%</span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Venituri Săptămână</h3>
            <p className="text-3xl font-black text-white">4.250 RON</p>
          </div>

          <div className="bg-surface-dark border border-white/5 p-6 rounded-2xl hover:border-primary/20 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
                <span className="material-symbols-outlined">group</span>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-white/5 px-2 py-1 rounded">0%</span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Utilizatori Noi</h3>
            <p className="text-3xl font-black text-white">12</p>
          </div>

          <div className="bg-surface-dark border border-white/5 p-6 rounded-2xl hover:border-primary/20 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
                <span className="material-symbols-outlined">confirmation_number</span>
              </div>
              <span className="text-xs font-bold text-red-400 bg-red-400/10 px-2 py-1 rounded">-2%</span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Anulări</h3>
            <p className="text-3xl font-black text-white">3</p>
          </div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Bookings List */}
          <div className="lg:col-span-2 bg-surface-dark border border-white/5 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Rezervări Recente</h3>
              <button className="text-primary text-sm font-bold hover:underline">Vezi toate</button>
            </div>
            <div className="divide-y divide-white/5">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="p-4 hover:bg-white/[0.02] transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 font-bold">
                      {item % 2 === 0 ? 'AB' : 'CD'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">
                        {item % 2 === 0 ? 'Ana Barbu' : 'Cristian Dan'}
                      </p>
                      <p className="text-xs text-slate-500">Sala {item % 2 === 0 ? '1' : '2'} • 14:00 - 16:00</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${item === 1 ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'}`}>
                      {item === 1 ? 'În așteptare' : 'Confirmat'}
                    </span>
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions / Notifications */}
          <div className="flex flex-col gap-6">
            <div className="bg-surface-dark border border-white/5 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Acțiuni Rapide</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-4 bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center gap-2 transition-colors group">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">add_circle</span>
                  <span className="text-xs font-bold text-slate-300">Adaugă Sala</span>
                </button>
                <button className="p-4 bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center gap-2 transition-colors group">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">person_add</span>
                  <span className="text-xs font-bold text-slate-300">Utilizator Nou</span>
                </button>
                <button className="p-4 bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center gap-2 transition-colors group">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">edit_calendar</span>
                  <span className="text-xs font-bold text-slate-300">Modifică Orar</span>
                </button>
                <button className="p-4 bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center gap-2 transition-colors group">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">settings</span>
                  <span className="text-xs font-bold text-slate-300">Setări</span>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-surface-dark border border-primary/20 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-6xl text-primary">campaign</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2 relative z-10">Anunț Important</h3>
              <p className="text-sm text-slate-300 mb-4 relative z-10">Sistemul de climatizare din Sala 2 va fi în mentenanță mâine între orele 10:00 - 12:00.</p>
              <button className="w-full py-2 bg-primary text-background-dark font-bold rounded-lg text-sm hover:brightness-110 transition-all relative z-10">
                Trimite Notificare
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
