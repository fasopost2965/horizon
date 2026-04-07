"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Rocket, 
  Search, 
  Calendar as CalendarIcon, 
  Users, 
  BarChart, 
  Mail,
  MoreVertical,
  Clock,
  ArrowRight,
  CheckCircle2,
  CalendarDays
} from "lucide-react";
import { useState } from "react";

const days = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const calendarDays = [
  { day: 29, out: true }, { day: 30, out: true }, { day: 1 }, 
  { day: 2, events: [{ title: "Test Math Avancé", color: "bg-primary" }] },
  { day: 3 }, 
  { day: 4, events: [{ title: "Workshop UX", color: "bg-secondary" }] },
  { day: 5 },
  { day: 6 }, { day: 7 }, { day: 8 }, 
  { day: 9, today: true, events: [{ title: "Réunion PT", color: "bg-primary" }, { title: "Dépôt Bio", color: "bg-tertiary" }] },
  { day: 10 }, { day: 11 }, { day: 12 },
  { day: 13 },
  { day: 14, events: [{ title: "Forum Métiers", color: "bg-indigo-500" }] },
  { day: 15 }, { day: 16 }, { day: 17 },
  { day: 18, events: [{ title: "Journée Sport", color: "bg-emerald-500" }] },
  { day: 19 },
  { day: 20 }, { day: 21 }, { day: 22 }, { day: 23 }, { day: 24 }, { day: 25 }, { day: 26 },
  { day: 27 }, { day: 28 }, { day: 29 }, { day: 30 }, { day: 31 }, { day: 1, out: true }, { day: 2, out: true },
];

const deadlines = [
  { title: "Rapport Labo Bio", meta: "Section A-12", left: "2 jours restants", type: "Critical", color: "text-tertiary", border: "border-tertiary" },
  { title: "Présentation Histoire", meta: "Révolution industrielle", left: "5 jours restants", type: "Projet", color: "text-secondary", border: "border-secondary" },
  { title: "Inscription Sport", meta: "Portail numérique", left: "La semaine prochaine", type: "Activité", color: "text-primary", border: "border-primary" },
];

export default function PlanningPage() {
  return (
    <DashboardLayout title="Planning Académique">
      <div className="max-w-7xl mx-auto space-y-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Calendar Area */}
          <div className="lg:col-span-8 space-y-10 animate-in fade-in slide-in-from-left-8 duration-700">
             
             {/* Calendar Header Controls */}
             <header className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-8">
                   <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Octobre 2024</h3>
                   <div className="flex bg-surface-container-low rounded-2xl p-2 gap-2">
                      <button className="p-2 hover:bg-white hover:text-primary transition-all rounded-xl active:scale-95 shadow-sm">
                         <ChevronLeft size={20} />
                      </button>
                      <button className="p-2 hover:bg-white hover:text-primary transition-all rounded-xl active:scale-95 shadow-sm">
                         <ChevronRight size={20} />
                      </button>
                   </div>
                   <button className="px-6 py-2.5 text-[10px] font-black uppercase tracking-widest border-2 border-surface-container-low rounded-2xl hover:bg-primary/5 hover:border-primary/10 hover:text-primary transition-all active:scale-95">Aujourd&apos;hui</button>
                </div>
                <div className="flex items-center gap-2 bg-surface-container-low p-2 rounded-2xl shadow-inner">
                   {["Mois", "Semaine", "Liste"].map((mode, i) => (
                      <button 
                        key={mode} 
                        className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${i === 0 ? 'bg-white shadow-xl shadow-surface-dim/10 text-primary' : 'text-on-surface-variant/40 hover:text-on-surface'}`}
                      >
                         {mode}
                      </button>
                   ))}
                </div>
             </header>

             {/* The Calendar Grid */}
             <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-surface-dim/10 border border-surface-container-highest">
                <div className="grid grid-cols-7 bg-surface-container-low/50 border-b border-surface-container-highest">
                   {days.map(day => (
                      <div key={day} className="py-6 text-center text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em]">{day}</div>
                   ))}
                </div>
                <div className="grid grid-cols-7 border-collapse">
                   {calendarDays.map((d, i) => (
                      <div 
                        key={i} 
                        className={`min-h-[140px] p-4 border border-surface-container-low group hover:bg-primary/5 transition-all relative cursor-pointer ${d.out ? 'bg-surface-container-low/20 opacity-30' : ''} ${d.today ? 'bg-primary/5' : ''}`}
                      >
                         <span className={`text-sm font-black font-plus-jakarta mb-4 block ${d.today ? 'text-primary' : 'text-on-surface-variant'}`}>{d.day}</span>
                         {d.today && <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary animate-ping"></div>}
                         <div className="space-y-1.5 overflow-hidden">
                            {d.events?.map((ev, j) => (
                               <div 
                                 key={j} 
                                 className={`${ev.color} text-white text-[9px] font-black uppercase tracking-widest p-2 rounded-xl group-hover:scale-105 transition-transform truncate border-l-4 border-white/20`}
                               >
                                  {ev.title}
                               </div>
                            ))}
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             {/* Legend */}
             <div className="flex flex-wrap gap-10 p-4 animate-in fade-in duration-700 delay-500">
                <div className="flex items-center gap-3">
                   <div className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/20"></div>
                   <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Tests Académiques</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-3 h-3 rounded-full bg-secondary shadow-lg shadow-secondary/20"></div>
                   <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Workshops</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/20"></div>
                   <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Événements École</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-3 h-3 rounded-full bg-tertiary shadow-lg shadow-tertiary/20"></div>
                   <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Date Limite Critique</span>
                </div>
             </div>
          </div>

          {/* Sidebar Area */}
          <aside className="lg:col-span-4 space-y-10 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
             
             {/* Action Banner */}
             <div className="bg-on-surface rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                <div className="relative z-10 space-y-8">
                   <div className="flex justify-between items-start">
                      <div className="space-y-2">
                         <h4 className="text-2xl font-black font-plus-jakarta leading-tight">Workshop<br />Orientation</h4>
                         <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Vendredi, 14 Oct • 10:00</p>
                      </div>
                      <div className="w-16 h-16 bg-primary/20 backdrop-blur-xl rounded-[1.5rem] flex items-center justify-center border border-white/10 group-hover:rotate-12 transition-transform duration-500">
                         <Rocket className="text-primary" size={32} />
                      </div>
                   </div>
                   <button className="w-full bg-primary text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 hover:bg-primary-container transition-all active:scale-95 group-hover:shadow-primary/40">
                      Réserver ma place
                   </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-1000"></div>
             </div>

             {/* Deadlines */}
             <section className="space-y-6">
                <div className="flex items-center justify-between px-2">
                   <h4 className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em]">Échéances à venir</h4>
                   <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Voir tout</button>
                </div>
                <div className="space-y-4">
                   {deadlines.map((dl, i) => (
                      <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest group hover:-translate-x-2 transition-all duration-500 cursor-pointer">
                         <div className="flex justify-between items-center mb-4">
                            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-surface-container-low rounded-lg ${dl.color}`}>{dl.type}</span>
                            <div className="flex items-center gap-2 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">
                               <Clock size={12} /> {dl.left}
                            </div>
                         </div>
                         <h5 className="text-lg font-black font-plus-jakarta text-on-surface group-hover:text-primary transition-colors">{dl.title}</h5>
                         <p className="text-xs font-medium text-on-surface-variant opacity-60 mt-1">{dl.meta}</p>
                      </div>
                   ))}
                </div>
             </section>

             {/* Quick Stats Grid */}
             <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 flex flex-col justify-between aspect-square group hover:bg-primary hover:text-white transition-all duration-500">
                   <CalendarIcon size={32} className="text-primary group-hover:text-white transition-colors" strokeWidth={2.5} />
                   <div className="space-y-1">
                      <p className="text-5xl font-black font-plus-jakarta tracking-tighter">12</p>
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Événements ce mois</p>
                   </div>
                </div>
                <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-surface-container-highest flex flex-col justify-between aspect-square group hover:bg-on-surface hover:text-white transition-all duration-500">
                   <Users size={32} className="text-on-surface-variant group-hover:text-white transition-colors" strokeWidth={2.5} />
                   <div className="space-y-1">
                      <p className="text-5xl font-black font-plus-jakarta tracking-tighter">03</p>
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Réunions Parents</p>
                   </div>
                </div>
             </div>

          </aside>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-10 right-10 w-20 h-20 bg-primary text-white rounded-[2rem] flex items-center justify-center shadow-[0_30px_60px_-15px_rgba(0,90,194,0.5)] border-4 border-white hover:scale-110 active:scale-95 transition-all z-50 group no-print">
         <Plus size={32} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-500" />
      </button>
    </DashboardLayout>
  );
}
