"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  ArrowLeft, 
  Search, 
  Bell, 
  Settings, 
  TrendingUp, 
  Terminal, 
  Grid3X3, 
  Beaker, 
  ArrowRight,
  Lightbulb,
  MoreVertical,
  ChevronRight,
  Download,
  Users,
  BookOpen,
  Maximize2
} from "lucide-react";
import { useState } from "react";

const intelligences = [
  { label: "Logico-Math", val: 92, icon: Terminal, color: "text-primary", barColor: "bg-primary" },
  { label: "Visuo-Spatiale", val: 88, icon: Grid3X3, color: "text-secondary", barColor: "bg-secondary" },
  { label: "Interpersonnelle", val: 74, icon: Users, color: "text-slate-400", barColor: "bg-slate-400" },
  { label: "Linguistique", val: 68, icon: BookOpen, color: "text-slate-400", barColor: "bg-slate-400" },
];

const matches = [
  { title: "Génie Informatique", meta: "Top Tier • 98% Compatibilité", icon: Terminal, color: "text-primary", bg: "bg-primary/10" },
  { title: "Architecture", meta: "High Match • 89% Compatibilité", icon: Grid3X3, color: "text-secondary", bg: "bg-secondary/10" },
  { title: "Data Science", meta: "Potentiel Fort • 85% Compatibilité", icon: Beaker, color: "text-tertiary", bg: "bg-tertiary/10" },
];

export default function StudentProfilePage() {
  return (
    <DashboardLayout title="Profil détaillé élève">
      <div className="max-w-7xl mx-auto space-y-12 pb-32">
        
        {/* Top Actions */}
        <div className="flex justify-between items-center animate-in fade-in slide-in-from-top-4 duration-500">
           <button className="flex items-center gap-3 text-on-surface-variant font-black text-[10px] uppercase tracking-widest hover:text-primary transition-colors group">
              <div className="w-10 h-10 rounded-full border-2 border-surface-container-low flex items-center justify-center group-hover:border-primary transition-all">
                 <ArrowLeft size={16} />
              </div>
              Retour au Roster
           </button>
           <div className="flex items-center gap-6">
              <div className="relative group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-primary transition-colors" size={16} />
                 <input 
                   type="text" 
                   placeholder="Rechercher des insights..." 
                   className="pl-12 pr-6 py-2.5 bg-surface-container-low border-none rounded-full text-xs font-bold focus:ring-4 focus:ring-primary/10 w-64 transition-all outline-none"
                 />
              </div>
              <button className="p-3 rounded-full hover:bg-surface-container-low transition-colors"><Settings size={20} className="text-on-surface-variant" /></button>
           </div>
        </div>

        {/* Hero Bento Header */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-10">
           {/* Primary Identity */}
           <div className="md:col-span-4 bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-surface-dim/5 border border-surface-container-highest flex flex-col items-center text-center animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="relative w-48 h-48 rounded-[2.5rem] overflow-hidden mb-10 shadow-2xl group cursor-pointer">
                 <Image 
                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsx6WHzMi3NDOs0Ff3LUf8h_inS82Q3H3w6GQ389oLbSyBsA4uTMltkfiAoPEYWoyKOgCt6PmVHYmCj5cTASJje5lXtQzd9p0CYrRcmsKhhjFKJeXZE8Ltzb5CiA2sbPo8S2OHsrBpKrQtbc9Bm6SNftbaj_I2zkShghaDENEyv-aEOsClS8dfBwvcawGCG_sKaRBKfXjUZU_VFTtjdbhdWS9M0wJWUBqhB1JP33mnfp_VFMeWUCvW687a53jAigoh3ElQ3EVa7A" 
                   alt="Alex Johnson" 
                   fill 
                   className="object-cover group-hover:scale-110 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white" size={32} />
                 </div>
              </div>
              <h2 className="text-4xl font-black font-plus-jakarta text-on-surface tracking-tight mb-2">Alex Johnson</h2>
              <p className="text-sm font-bold text-on-surface-variant/60 uppercase tracking-widest mb-10">Classe 11 • Tech & Design</p>
              <div className="grid grid-cols-2 gap-6 w-full">
                 <div className="bg-surface-container-low p-6 rounded-3xl shadow-inner">
                    <div className="text-3xl font-black text-primary font-plus-jakarta tracking-tighter">94%</div>
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mt-1">Présence</div>
                 </div>
                 <div className="bg-surface-container-low p-6 rounded-3xl shadow-inner">
                    <div className="text-3xl font-black text-secondary font-plus-jakarta tracking-tighter">A+</div>
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mt-1">Moyenne</div>
                 </div>
              </div>
           </div>

           {/* Radar / Cognitive Chart */}
           <div className="md:col-span-8 bg-white p-12 md:p-16 rounded-[3.5rem] shadow-2xl shadow-surface-dim/5 border border-surface-container-highest flex flex-col animate-in fade-in slide-in-from-right-8 duration-700">
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12">
                 <div>
                    <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Profil Cognitif</h3>
                    <p className="text-sm font-medium text-on-surface-variant/60 underline decoration-primary/20 underline-offset-4 decoration-2">Distribution des 8 Intelligences</p>
                 </div>
                 <div className="flex gap-4">
                    <span className="px-5 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-transform cursor-default">Primaire: Logique</span>
                    <span className="px-5 py-2 bg-secondary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-secondary/20 hover:scale-105 transition-transform cursor-default">Secondaire: Visuel</span>
                 </div>
              </div>

              <div className="flex-1 flex items-center justify-center relative py-10">
                 <div className="relative w-80 h-80 group">
                    <svg className="w-full h-full transform -rotate-90 overflow-visible group-hover:scale-105 transition-transform duration-700" viewBox="0 0 200 200">
                       <circle cx="100" cy="100" r="90" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" strokeDasharray="4 4" />
                       <circle cx="100" cy="100" r="60" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" strokeDasharray="4 4" />
                       <circle cx="100" cy="100" r="30" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" strokeDasharray="4 4" />
                       <line x1="100" y1="10" x2="100" y2="190" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" />
                       <line x1="10" y1="100" x2="190" y2="100" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" />
                       <line x1="36" y1="36" x2="164" y2="164" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" />
                       <line x1="164" y1="36" x2="36" y2="164" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" />
                       <polygon 
                         points="100,20 150,60 180,100 140,140 100,170 60,140 20,100 60,60" 
                         fill="rgba(0, 90, 194, 0.1)" 
                         stroke="var(--color-primary)" 
                         strokeWidth="4"
                         strokeLinejoin="round"
                         className="animate-in fade-in duration-1000"
                       />
                       {[
                         { x: 100, y: 20 }, { x: 150, y: 60 }, { x: 180, y: 100 }, { x: 140, y: 140 },
                         { x: 100, y: 170 }, { x: 60, y: 140 }, { x: 20, y: 100 }, { x: 60, y: 60 }
                       ].map((p, i) => (
                         <circle key={i} cx={p.x} cy={p.y} r="6" fill="white" stroke="var(--color-primary)" strokeWidth="3" />
                       ))}
                    </svg>
                    {/* Floating Labels */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-10 text-[10px] font-black uppercase tracking-[0.2em] text-primary">Logique</div>
                    <div className="absolute top-1/4 right-0 translate-x-12 text-[10px] font-black uppercase tracking-[0.2em] text-secondary">Visuel</div>
                    <div className="absolute bottom-1/4 right-0 translate-x-12 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Musical</div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-10 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Kinesthésique</div>
                    <div className="absolute bottom-1/4 left-0 -translate-x-12 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Nature</div>
                    <div className="absolute top-1/4 left-0 -translate-x-12 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Linguistique</div>
                 </div>
              </div>
           </div>
        </section>

        {/* Intelligence Deep Dive */}
        <section className="space-y-10">
           <div className="flex items-center justify-between">
              <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Le Deep Dive des Intelligences</h3>
              <div className="flex gap-4">
                 <button className="p-4 bg-surface-container-low rounded-2xl hover:bg-surface-container-high transition-colors"><MoreVertical size={20} /></button>
              </div>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {intelligences.map((int, i) => (
                 <div key={i} className={`bg-white p-10 rounded-[3rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest group hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 relative overflow-hidden`}>
                    <div className="flex items-center gap-4 mb-8">
                       <int.icon className={`${int.color} group-hover:scale-125 transition-transform`} size={24} strokeWidth={2.5} />
                       <span className="font-black text-[10px] uppercase tracking-[0.2em] text-on-surface">{int.label}</span>
                    </div>
                    <div className="text-5xl font-black font-plus-jakarta text-on-surface mb-4 group-hover:text-primary transition-colors">{int.val}%</div>
                    <p className="text-xs font-medium text-on-surface-variant opacity-60 leading-relaxed mb-10">Capacité exceptionnelle à résoudre des problèmes abstraits et identifier des patterns complexes.</p>
                    <div className="h-16 w-full flex items-end gap-1.5 overflow-hidden rounded-xl bg-surface-container-low p-2">
                       <div className={`flex-1 ${int.barColor} h-[40%] group-hover:h-[60%] transition-all opacity-20 rounded-md`}></div>
                       <div className={`flex-1 ${int.barColor} h-[70%] group-hover:h-[80%] transition-all opacity-40 rounded-md`}></div>
                       <div className={`flex-1 ${int.barColor} h-[100%] transition-all rounded-md shadow-lg shadow-primary/20`}></div>
                       <div className={`flex-1 ${int.barColor} h-[60%] group-hover:h-[40%] transition-all opacity-60 rounded-md`}></div>
                    </div>
                 </div>
              ))}
           </div>
        </section>

        {/* Progress & Career */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
           {/* Progress Chart Canvas */}
           <div className="xl:col-span-7 bg-white p-12 md:p-16 rounded-[3.5rem] shadow-2xl shadow-surface-dim/5 border border-surface-container-highest relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16 relative z-10">
                 <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Timeline de Progression</h3>
                 <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3">
                       <div className="w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/30"></div>
                       <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Peak Cognitif</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-4 h-4 rounded-full bg-surface-container-highest bg-slate-200"></div>
                       <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Moyenne Classe</span>
                    </div>
                 </div>
              </div>
              
              <div className="h-72 relative z-10">
                 <svg className="w-full h-full overflow-visible" viewBox="0 0 800 200">
                    <path d="M0,160 Q100,150 200,155 T400,145 T600,150 T800,140" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="2" strokeDasharray="8 8" />
                    <path 
                      d="M0,140 Q100,120 200,90 T400,60 T600,40 T800,30" 
                      fill="transparent" 
                      stroke="var(--color-primary)" 
                      strokeWidth="6" 
                      strokeLinecap="round" 
                      className="drop-shadow-[0_10px_15px_rgba(0,90,194,0.3)] animate-in fade-in duration-1000"
                    />
                    {[200, 400, 600].map(x => (
                       <circle key={x} cx={x} cy={x === 200 ? 90 : x === 400 ? 60 : 40} r="8" fill="white" stroke="var(--color-primary)" strokeWidth="4" />
                    ))}
                    <circle cx="800" cy="30" r="12" fill="var(--color-primary)" className="animate-pulse" />
                 </svg>
                 <div className="flex justify-between mt-10 px-4 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.3em]">
                    <span>OCT</span><span>NOV</span><span>DEC</span><span>JAN</span><span>FEB</span>
                 </div>
              </div>
              {/* Background detail */}
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] group-hover:scale-125 transition-transform duration-1000"></div>
           </div>

           {/* Career Recommendations */}
           <div className="xl:col-span-5 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-surface-dim/5 border border-surface-container-highest flex-grow space-y-12">
                 <h3 className="text-2xl font-black font-plus-jakarta text-on-surface tracking-tight">Match des Carrières</h3>
                 <div className="space-y-6">
                    {matches.map((match, i) => (
                       <div key={i} className="group cursor-pointer">
                          <div className="flex items-center justify-between p-6 rounded-[2rem] border-2 border-transparent hover:bg-surface-container-low hover:border-surface-container-highest transition-all duration-500">
                             <div className="flex items-center gap-6">
                                <div className={`w-16 h-16 ${match.bg} ${match.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                   <match.icon size={28} strokeWidth={2.5} />
                                </div>
                                <div>
                                   <h4 className="text-lg font-black font-plus-jakarta text-on-surface">{match.title}</h4>
                                   <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mt-1">{match.meta}</p>
                                </div>
                             </div>
                             <ChevronRight className="text-on-surface-variant/20 group-hover:text-primary transition-colors duration-500" />
                          </div>
                       </div>
                    ))}
                 </div>
                 <button className="w-full py-6 bg-primary text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-primary/30 hover:bg-primary-container transition-all active:scale-95">
                    Télécharger le dossier complet
                 </button>
              </div>
           </div>
        </div>

        {/* Global Action Banner */}
        <div className="fixed bottom-10 left-64 right-10 z-50 animate-in slide-in-from-bottom-10 duration-700 delay-700">
           <div className="max-w-7xl mx-auto">
              <div className="bg-gradient-to-r from-primary to-primary-container p-1 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]">
                 <div className="bg-white/95 backdrop-blur-xl rounded-[2.9rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex items-center gap-8 text-left">
                       <div className="w-16 h-16 bg-primary/20 rounded-[1.8rem] flex items-center justify-center border border-primary/20 shrink-0">
                          <Lightbulb className="text-primary" size={32} />
                       </div>
                       <div>
                          <h4 className="text-xl font-black font-plus-jakarta text-on-surface">Optimiser le parcours de Q3 ?</h4>
                          <p className="text-on-surface-variant font-medium text-sm">Prêt à affiner le plan d&apos;apprentissage personnalisé d&apos;Alex pour le prochain trimestre.</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 w-full md:w-auto">
                       <button className="flex-1 md:flex-none py-5 px-10 border-2 border-surface-container-highest text-[10px] font-black uppercase tracking-widest text-on-surface rounded-2xl hover:bg-surface-container-low transition-all">Consulter Analytics</button>
                       <button className="flex-1 md:flex-none py-5 px-10 bg-primary text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-2xl shadow-primary/30 hover:bg-primary-container transition-all active:scale-95">Appliquer Ajustements</button>
                    </div>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
