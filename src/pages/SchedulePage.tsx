import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

export default function SchedulePage() {
  const [selectedRoom, setSelectedRoom] = useState<'sala1' | 'sala2' | 'both'>('both');
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'list'>('list');

  return (
    <div className="min-h-screen bg-background-dark text-slate-100 font-display pb-20 md:pb-0">
      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md border-b border-white/5 pb-2">
        <div className="flex items-center p-4 justify-between">
          <div className="flex items-center gap-3">
            <Link to="/">
              <span className="material-symbols-outlined text-primary">calendar_month</span>
            </Link>
            <h2 className="text-slate-100 text-lg font-bold leading-tight tracking-tight">Program Săli – XCSLV</h2>
          </div>
          <button className="text-slate-100 p-2 hover:bg-white/5 rounded-full transition-colors">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
        
        {/* Mobile Controls */}
        <div className="px-4 pb-2 space-y-4">
          <div className="flex items-center justify-between bg-surface-dark rounded-xl p-2 border border-white/5">
            <button className="p-2 text-primary hover:bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <div className="text-center">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Octombrie 2026</p>
              <p className="text-sm font-bold text-slate-100">Joi, 5 Octombrie</p>
            </div>
            <button className="p-2 text-primary hover:bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
          
          <div className="flex bg-surface-dark p-1 rounded-xl border border-white/5">
            <button 
              onClick={() => setViewMode('day')}
              className={clsx("flex-1 py-2 text-xs font-bold rounded-lg transition-colors", viewMode === 'day' ? "bg-primary text-background-dark" : "text-slate-400")}
            >
              Zi
            </button>
            <button 
              onClick={() => setViewMode('week')}
              className={clsx("flex-1 py-2 text-xs font-bold rounded-lg transition-colors", viewMode === 'week' ? "bg-primary text-background-dark" : "text-slate-400")}
            >
              Săptămână
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={clsx("flex-1 py-2 text-xs font-bold rounded-lg transition-colors", viewMode === 'list' ? "bg-primary text-background-dark" : "text-slate-400")}
            >
              Listă
            </button>
          </div>
        </div>

        {/* Mobile Room Chips */}
        <div className="flex gap-2 px-4 pb-2 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setSelectedRoom('sala1')}
            className={clsx("px-5 py-2 whitespace-nowrap rounded-full text-sm font-bold border transition-colors", selectedRoom === 'sala1' ? "bg-primary/20 text-primary border-primary/30" : "bg-surface-dark text-slate-400 border-white/5")}
          >
            Sala 1
          </button>
          <button 
            onClick={() => setSelectedRoom('sala2')}
            className={clsx("px-5 py-2 whitespace-nowrap rounded-full text-sm font-bold border transition-colors", selectedRoom === 'sala2' ? "bg-primary/20 text-primary border-primary/30" : "bg-surface-dark text-slate-400 border-white/5")}
          >
            Sala 2
          </button>
          <button 
            onClick={() => setSelectedRoom('both')}
            className={clsx("px-5 py-2 whitespace-nowrap rounded-full text-sm font-bold border transition-colors", selectedRoom === 'both' ? "bg-primary/20 text-primary border-primary/30" : "bg-surface-dark text-slate-400 border-white/5")}
          >
            Ambele
          </button>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-20 py-4 md:py-8">
        {/* Desktop Hero & Controls */}
        <div className="hidden md:flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-white mb-2">Program Săli – XCSLV</h1>
            <p className="text-slate-400 max-w-lg">Gestionați rezervările și vizualizați disponibilitatea intervalelor orare pentru antrenamentele de dans.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Room Filter */}
            <div className="flex bg-surface-dark p-1.5 rounded-xl border border-white/10">
              <button 
                onClick={() => setSelectedRoom('sala1')}
                className={clsx("px-6 py-2 rounded-lg text-sm font-bold transition-all", selectedRoom === 'sala1' ? "bg-primary text-background-dark shadow-lg shadow-primary/20" : "text-slate-400 hover:text-white")}
              >
                Sala 1
              </button>
              <button 
                onClick={() => setSelectedRoom('sala2')}
                className={clsx("px-6 py-2 rounded-lg text-sm font-bold transition-all", selectedRoom === 'sala2' ? "bg-primary text-background-dark shadow-lg shadow-primary/20" : "text-slate-400 hover:text-white")}
              >
                Sala 2
              </button>
              <button 
                onClick={() => setSelectedRoom('both')}
                className={clsx("px-6 py-2 rounded-lg text-sm font-bold transition-all", selectedRoom === 'both' ? "bg-primary text-background-dark shadow-lg shadow-primary/20" : "text-slate-400 hover:text-white")}
              >
                Ambele
              </button>
            </div>
            {/* Date Picker Trigger */}
            <button className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2.5 rounded-xl hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-primary">calendar_today</span>
              <span className="font-semibold">Octombrie 2026</span>
              <span className="material-symbols-outlined text-slate-500">expand_more</span>
            </button>
          </div>
        </div>

        {/* Desktop Weekly Calendar Grid Header */}
        <div className="hidden md:grid grid-cols-1 xl:grid-cols-7 gap-4 mb-12">
          <div className="col-span-full flex items-center justify-between mb-2">
            <div className="flex gap-2">
              <button className="p-2 bg-white/5 border border-white/10 rounded-lg hover:bg-primary hover:text-background-dark transition-all">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="p-2 bg-white/5 border border-white/10 rounded-lg hover:bg-primary hover:text-background-dark transition-all">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-primary shadow-[0_0_8px_rgba(200,156,91,0.5)]"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Sala 1</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-slate-600"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Sala 2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Schedule View (Desktop Split / Mobile List) */}
        <div className={clsx("grid gap-8", selectedRoom === 'both' ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1")}>
          
          {/* Sala 1 Column */}
          {(selectedRoom === 'sala1' || selectedRoom === 'both') && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between px-2 md:px-0">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="hidden md:flex size-10 rounded-xl bg-primary/20 items-center justify-center">
                    <span className="material-symbols-outlined text-primary">floor_lamp</span>
                  </div>
                  <div className="md:hidden h-4 w-1 bg-primary rounded-full"></div>
                  <h3 className="text-xs md:text-xl font-black md:font-bold uppercase md:normal-case tracking-[0.2em] md:tracking-normal text-slate-500 md:text-slate-100">
                    <span className="md:hidden">SALA 1 • MAIN STAGE</span>
                    <span className="hidden md:inline">Sala 1</span>
                  </h3>
                </div>
                <span className="hidden md:inline px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-slate-400 border border-white/10">3 Rezervări</span>
              </div>

              <div className="space-y-4">
                {/* Reservation Card 1 */}
                <div className="group relative bg-surface-dark border-l-4 border-primary p-5 rounded-xl hover:bg-white/[0.08] transition-all cursor-pointer shadow-lg">
                  <div className="md:hidden absolute top-0 right-0 px-3 py-1 bg-primary text-background-dark text-[10px] font-black uppercase tracking-tighter rounded-bl-lg">
                    Rezervarea mea
                  </div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-2xl md:text-lg font-black md:font-extrabold text-white">18:00 – 20:00</span>
                    <div className="flex gap-2">
                      <span className="bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border border-primary/20">Dans în cuplu</span>
                      <span className="md:hidden bg-white/5 text-slate-400 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">LICEU</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-slate-400 text-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="hidden md:inline material-symbols-outlined text-base">school</span>
                      <span className="font-medium">Liceul Pedagogic</span>
                    </div>
                    <div className="hidden md:flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-base">group</span>
                      <span>4 Persoane</span>
                    </div>
                    <div className="md:hidden font-medium text-slate-500">Antrenament Individual - Popescu Andrei</div>
                  </div>
                  <button className="hidden md:block absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-400 hover:text-white">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </div>

                {/* Reservation Card 2 */}
                <div className="group relative bg-surface-dark border-l-4 border-primary p-5 rounded-xl hover:bg-white/[0.08] transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-2xl md:text-lg font-black md:font-extrabold text-white">14:00 – 15:30</span>
                    <div className="flex gap-2">
                      <span className="bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border border-primary/20">Dans în grup</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-slate-400 text-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="hidden md:inline material-symbols-outlined text-base">school</span>
                      <span className="font-medium">Liceul de Arte</span>
                    </div>
                    <div className="hidden md:flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-base">person</span>
                      <span>Solo Prep</span>
                    </div>
                  </div>
                </div>

                {/* Loading Indicator (Desktop) */}
                <div className="hidden md:flex items-center justify-center p-8 bg-white/[0.02] border border-dashed border-white/10 rounded-xl">
                  <div className="flex flex-col items-center gap-3">
                    <div className="size-6 border-2 border-primary border-t-transparent animate-spin rounded-full"></div>
                    <p className="text-xs text-slate-500 font-medium">Se încarcă intervale...</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sala 2 Column */}
          {(selectedRoom === 'sala2' || selectedRoom === 'both') && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between px-2 md:px-0">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="hidden md:flex size-10 rounded-xl bg-slate-800 items-center justify-center">
                    <span className="material-symbols-outlined text-slate-400">layers</span>
                  </div>
                  <div className="md:hidden h-4 w-1 bg-slate-600 rounded-full"></div>
                  <h3 className="text-xs md:text-xl font-black md:font-bold uppercase md:normal-case tracking-[0.2em] md:tracking-normal text-slate-500 md:text-slate-100">
                    <span className="md:hidden">SALA 2 • STUDIO</span>
                    <span className="hidden md:inline">Sala 2</span>
                  </h3>
                </div>
                <button className="hidden md:block text-primary text-xs font-bold hover:underline">Vezi tot programul</button>
              </div>

              <div className="space-y-4">
                {/* Reservation Card 3 */}
                <div className="group relative bg-surface-dark md:bg-white/5 border-l-4 border-slate-600 p-5 rounded-xl hover:bg-white/[0.08] transition-all cursor-pointer opacity-80 md:opacity-100">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-2xl md:text-lg font-black md:font-extrabold text-slate-400 md:text-white">10:00 – 12:00</span>
                    <span className="bg-slate-800 text-slate-300 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">Dans în grup</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-500 md:text-slate-400 text-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="hidden md:inline material-symbols-outlined text-base">school</span>
                      <span className="font-medium">Mentenanță Tehnică</span>
                    </div>
                  </div>
                </div>

                {/* Empty State (Desktop) */}
                <div className="hidden md:flex flex-col items-center justify-center p-12 bg-white/[0.02] border border-dashed border-white/10 rounded-xl text-center">
                  <div className="size-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-slate-600">event_busy</span>
                  </div>
                  <p className="text-slate-400 font-medium mb-1">Nicio rezervare în acest interval</p>
                  <p className="text-xs text-slate-600 max-w-[200px]">Intervalul 12:00 - 16:00 este disponibil pentru rezervări noi.</p>
                  <button className="mt-4 px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg border border-primary/20 hover:bg-primary/20 transition-all">
                    Programează acum
                  </button>
                </div>

                {/* Reservation Card 4 */}
                <div className="group relative bg-surface-dark md:bg-white/5 border-l-4 border-slate-600 md:border-primary p-5 rounded-xl hover:bg-white/[0.08] transition-all cursor-pointer md:opacity-60">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-2xl md:text-lg font-black md:font-extrabold text-white">20:00 – 21:00</span>
                    <span className="bg-slate-800 text-slate-300 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">Mentenanță</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-400 text-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="hidden md:inline material-symbols-outlined text-base">settings</span>
                      <span className="font-medium">Curățenie generală</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Hourly Grid Overlay */}
        <div className="hidden md:block mt-16 bg-white/[0.02] rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
            <h4 className="font-bold">Timeline Orare Fixe (:00)</h4>
            <div className="flex gap-2">
              <span className="text-xs text-slate-500 italic">*Intervalele sunt fixe de o oră</span>
            </div>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <div className="min-w-[1000px] p-6">
              <div className="grid grid-cols-12 gap-2">
                {/* Time labels */}
                {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map((time, i) => (
                  <div key={i} className={clsx("text-[10px] font-black uppercase text-center", (time === '16:00' || time === '17:00') ? "text-primary" : "text-slate-600")}>{time}</div>
                ))}
                
                {/* Grid visual */}
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
                <div className="h-24 col-span-2 border border-primary/20 rounded bg-primary/10 relative">
                  <span className="absolute top-2 left-2 text-[9px] font-bold text-primary">RESERVAT S1</span>
                </div>
                <div className="h-24 col-span-2 border border-slate-600/20 rounded bg-slate-600/10 relative">
                  <span className="absolute top-2 left-2 text-[9px] font-bold text-slate-400">RESERVAT S2</span>
                </div>
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
                <div className="h-24 col-span-1 border border-white/5 rounded bg-white/5"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Desktop Footer */}
      <footer className="hidden md:block mt-20 border-t border-white/5 py-10 px-6 lg:px-20 bg-background-dark/50">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-sm">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-white font-bold">128</span>
              <span className="text-xs uppercase tracking-widest">Rezervări total</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold">14</span>
              <span className="text-xs uppercase tracking-widest">Săptămâna aceasta</span>
            </div>
          </div>
          <p>© 2026 XCSLV Dance Studio. Toate drepturile rezervate.</p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background-dark/95 backdrop-blur-lg border-t border-white/5 px-6 pb-6 pt-3">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <Link to="/schedule" className="flex flex-col items-center gap-1 text-primary group">
            <div className="p-1 rounded-xl bg-primary/10 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[28px] leading-none" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Program</span>
          </Link>
          <a href="#" className="flex flex-col items-center gap-1 text-slate-500 group">
            <div className="p-1 rounded-xl hover:bg-white/5 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[28px] leading-none">add_circle</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Programează</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-1 text-slate-500 group">
            <div className="p-1 rounded-xl hover:bg-white/5 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[28px] leading-none">confirmation_number</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Rezervări</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-1 text-slate-500 group">
            <div className="p-1 rounded-xl hover:bg-white/5 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[28px] leading-none">account_circle</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Profil</span>
          </a>
        </div>
      </nav>

      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
}
