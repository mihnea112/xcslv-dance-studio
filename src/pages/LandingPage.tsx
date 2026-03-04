import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background-dark text-slate-100 font-display">
      <main className="flex flex-col flex-1">
        {/* Hero Section */}
        <section className="px-6 py-12 lg:px-20 lg:py-24 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              <div className="flex flex-col gap-4">
                <h1 className="text-slate-100 text-5xl lg:text-7xl font-black leading-tight tracking-tight">
                  Rezervă rapid sala pentru repetiții.
                </h1>
                <p className="text-slate-400 text-lg lg:text-xl font-normal leading-relaxed max-w-lg">
                  Alegi sala, intervalul și tipul de dans. Confirmi. Gata. Simplu și eficient pentru performanța ta.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/schedule" className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-background-dark text-base font-bold tracking-wide hover:brightness-110 transition-all shadow-lg shadow-primary/20">
                  Programează-te
                </Link>
                <Link to="/schedule" className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 border border-white/20 bg-white/5 text-slate-100 text-base font-bold hover:bg-white/10 transition-all">
                  Vezi orarul
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative aspect-video lg:aspect-square w-full rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 group">
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10"></div>
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  alt="Modern minimalist dance studio with warm lighting" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZfXeT7c-dGlR_l-dfwmTQwSHla6h9e3pCOLJfrLJge8egMSMeCIm_SNgo--Gc97sWG3eLDOUU0AY0byK0ezC2JccoXbWBWPepwMwr0ZjsmPZqVQFKIvXYP64Bs-7MDqwzgE2_iLjOJm6ujSX-FljeMHNrOjEH_ZYa7FIPRmCDI0-ViOrH39M9QfmsrRGBxpAEzv1Etb3aNagofNHLgmVSOzbj6RcY984GJ0NktjFGtaR8Tm8RJnzX57g8pdHWfRTbIcrm_dZFr5g" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* How it works Section */}
        <section id="how-it-works" className="px-6 py-20 lg:px-20 bg-surface-dark/30 border-y border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col gap-4 text-center items-center">
              <h2 className="text-slate-100 text-3xl lg:text-4xl font-bold tracking-tight">Cum funcționează</h2>
              <p className="text-slate-400 text-base max-w-2xl">Procesul nostru de rezervare este optimizat pentru a-ți salva timpul.</p>
            </div>
            
            {/* Desktop Steps */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="flex flex-col gap-6 p-8 rounded-2xl bg-background-dark border border-white/10 hover:border-primary/50 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl font-black text-white leading-none -mt-4 -mr-4">1</div>
                <div className="flex items-center justify-center size-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all relative z-10">
                  <span className="material-symbols-outlined text-3xl">smartphone</span>
                </div>
                <div className="flex flex-col gap-2 relative z-10">
                  <h3 className="text-slate-100 text-xl font-bold">Te autentifici</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Folosește numărul de telefon pentru un acces securizat și rapid, fără parole complicate.</p>
                </div>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col gap-6 p-8 rounded-2xl bg-background-dark border border-white/10 hover:border-primary/50 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl font-black text-white leading-none -mt-4 -mr-4">2</div>
                <div className="flex items-center justify-center size-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all relative z-10">
                  <span className="material-symbols-outlined text-3xl">calendar_month</span>
                </div>
                <div className="flex flex-col gap-2 relative z-10">
                  <h3 className="text-slate-100 text-xl font-bold">Selectezi sala</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Alege sala preferată și intervalul orar dorit în funcție de disponibilitatea în timp real.</p>
                </div>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col gap-6 p-8 rounded-2xl bg-background-dark border border-white/10 hover:border-primary/50 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl font-black text-white leading-none -mt-4 -mr-4">3</div>
                <div className="flex items-center justify-center size-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all relative z-10">
                  <span className="material-symbols-outlined text-3xl">task_alt</span>
                </div>
                <div className="flex flex-col gap-2 relative z-10">
                  <h3 className="text-slate-100 text-xl font-bold">Confirmi</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Finalizează rezervarea instant și primești confirmarea pe SMS. Ești gata de dans!</p>
                </div>
              </div>
            </div>

            {/* Mobile Steps (Vertical) */}
            <div className="md:hidden flex flex-col space-y-0 pl-4 border-l-2 border-white/10 ml-4">
              {/* Step 1 */}
              <div className="relative pl-8 pb-12">
                <div className="absolute -left-[9px] top-0 size-4 rounded-full bg-primary border-4 border-background-dark box-content"></div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-slate-100 text-lg font-bold">Autentificare</h3>
                  <p className="text-slate-400 text-sm">Accesează contul tău premium XCSLV</p>
                </div>
              </div>
              {/* Step 2 */}
              <div className="relative pl-8 pb-12">
                <div className="absolute -left-[9px] top-0 size-4 rounded-full bg-primary border-4 border-background-dark box-content"></div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-slate-100 text-lg font-bold">Selecție</h3>
                  <p className="text-slate-400 text-sm">Alege sala și intervalul orar dorit</p>
                </div>
              </div>
              {/* Step 3 */}
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 size-4 rounded-full bg-primary border-4 border-background-dark box-content"></div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-slate-100 text-lg font-bold">Confirmare</h3>
                  <p className="text-slate-400 text-sm">Primești confirmarea instant pe e-mail</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Experience (Mobile/Desktop) */}
        <section className="px-6 py-20 lg:px-20 bg-background-dark">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col gap-2 mb-4">
              <h3 className="text-slate-100 text-2xl lg:text-3xl font-extrabold tracking-tight">
                Experiență Premium
              </h3>
              <p className="text-slate-400 text-sm lg:text-base">Săli dotate la standarde înalte pentru performanța ta artistică.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <div className="flex gap-4 rounded-xl border border-white/10 bg-surface-dark p-6 shadow-sm hover:bg-white/5 transition-colors">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-2xl">auto_awesome</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-slate-100 text-base font-bold">Design Exclusivist</h2>
                  <p className="text-slate-400 text-sm leading-relaxed">Detalii aurii, oglinzi de mari dimensiuni și finisaje de lux.</p>
                </div>
              </div>
              {/* Feature 2 */}
              <div className="flex gap-4 rounded-xl border border-white/10 bg-surface-dark p-6 shadow-sm hover:bg-white/5 transition-colors">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-2xl">surround_sound</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-slate-100 text-base font-bold">Sistem Audio Hi-Fi</h2>
                  <p className="text-slate-400 text-sm leading-relaxed">Sunet impecabil și control inteligent pentru orice tip de dans.</p>
                </div>
              </div>
              {/* Feature 3 */}
              <div className="flex gap-4 rounded-xl border border-white/10 bg-surface-dark p-6 shadow-sm hover:bg-white/5 transition-colors">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-2xl">ac_unit</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-slate-100 text-base font-bold">Climatizare Smart</h2>
                  <p className="text-slate-400 text-sm leading-relaxed">Temperatură optimă constantă pentru efort fizic intens.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="px-6 py-20 lg:px-20">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8 p-12 lg:p-20 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <h2 className="text-slate-100 text-4xl lg:text-5xl font-black relative z-10">Pregătit să începi?</h2>
            <p className="text-slate-300 text-lg max-w-xl relative z-10">Rezervă-ți sala în mai puțin de 2 minute și concentrează-te pe ceea ce contează: pasiunea ta pentru dans.</p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Link to="/schedule" className="flex min-w-[220px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-background-dark text-base font-extrabold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                Programează-te acum
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col border-t border-white/10 px-6 py-12 lg:px-20 bg-background-dark">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-4 items-center md:items-start">
            <div className="flex items-center gap-3">
              <div className="h-6 w-auto">
                <img 
                  className="h-full object-contain" 
                  alt="XCSLV minimalist footer logo" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI4OTGPTowjlnI3b1WI0gmlLqmBLrvthSVAlA2eZpoBFAhx0SXHViqSkn7MqR7m3eToJpFwkT7WCTinX2XtWsRh8XblRqwQfssU02RoPbkPF9S8k3jjJvNtmg15uu217LiHe-S2bzz6yvuc5sxvqN3yj91JgwPvF1pljt9VU7z8apPwFTAtZeQ1kX_plEBJ5fgVc4KY6VTrJHpPZWuLkAn9_SWM186-3HQje8P6rKQzynXU5on0Jq4JeLQ92acHcQvkzbU2fekDVQ" 
                />
              </div>
              <span className="text-slate-100 font-bold">XCSLV</span>
            </div>
            <p className="text-slate-500 text-sm">XCSLV — Programări săli de repetiții profesioniste.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Termeni și condiții</a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Confidențialitate</a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Contact</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto w-full mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs">© 2026 XCSLV. Toate drepturile rezervate.</p>
        </div>
      </footer>
    </div>
  );
}
