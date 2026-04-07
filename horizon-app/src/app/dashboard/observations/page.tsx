"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  Plus, 
  Search, 
  History, 
  Palette, 
  AlertTriangle, 
  BookOpen, 
  Bold, 
  Italic, 
  List, 
  Paperclip, 
  Sparkles,
  ChevronRight,
  TrendingUp,
  X
} from "lucide-react";
import { useState } from "react";

const students = [
  { id: 1, name: "Elena Rodriguez", lastObs: "il y a 2h", status: "secondary", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeqjA9XtIfG9aBmYxUv2JkB-QsuFNJYrRMfgw8JCgDMFq9Deyfbw0UaupiEHkoGTfYZ9Hjkgecm0QnyEUW5UpCndYVXjqht5cJGizoa6pcq4R1fP19JMalx2FrO6YHi9dLhykvLT5YHbcgdgop1PbjTw2hC_YMW_qT9PgYKuKhJ_FQ0kkYUjutwXNtguyHHO_7rs680y1vhkroyy4xXMhOGAECJeu18X-qFKw1njU-aj31mSWnpGFGAV2WklT5K02Cnv439Smdjw" },
  { id: 2, name: "Julian Vane", lastObs: "Hier", status: "primary", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlQil9CBjVYlAKU8v_jNURZ5e5FsC3oHoeoCDHho-nuxP38N-7NSw2DltOJYd6bGPWyI4rbUeg0iWxKuG4R4s0nE95OfvpRZvzS6Xi_fBk3z2_4d_O-ivoVBYDAPvYFoXV1dJyXkCTgSPicjei_FSY6ZVHjhSsy59TImddFL3DQIa4g6txjnOR0AwW60eh9AVhPyT56UCmHIxNAddr2LtqVm33r-rG-Kc7TvGBlmMPKew3btdZjPkr9q-tPEKrt4ZcjfTym4JfvQ" },
  { id: 3, name: "Sarah Jenkins", lastObs: "il y a 3 jours", status: "primary", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmwk9L5_qGjMmISdt2CjI1m9z0tYhIicMoZigUh6CyugLrqLisckr3ihPZEa6rpMNtPy7GV8ehAOblDBI3mo_kay9l1iKpCoqQvvJiI6-9SxE5p3YRm4wkl56YJuqRS6U4i9IzSJFUfeWEStcNMTmL7ACvtg_iG80p8LAIDhxfHQlYGAOuE94fjhsvcHKeS51piibZ1tyUMF0F5fsVa5WnDKosqNl9G9ooKfvSEEnItruZqHNmGZxXVwZ1HUB-UsN84zrf35oSPA" },
  { id: 4, name: "Marcus Thorne", lastObs: "il y a 5 jours", status: "primary", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0QjDyrLCKXo8_nXvH2aZiGrSgNWfK76eRiNiM2H9sJVrJgN8pvN-kfsfqht3FBSoFa88su53QgnxSr6e3hDMJzqxz_ZTuuRaaFKzrJz1r1FvaRObdSX-qZmCB5usxT6VmkcxhrwRchnzI-mdcRC5nfk-F8vyhtx4JYuYQTcVo5WDurivm0n2nP7ockdT1OoiDBt0Nx-a3F3UIS0OrZm7XJUGhR3-lPmOhS8sPnR9ZOw04YmOjknVdmJEk1biPLdK0uQia6B_DvQ" },
];

const history = [
  { 
    title: "Expression Créative", 
    date: "14 OCT", 
    desc: "\"Elena a utilisé des couleurs vibrantes pour représenter ses émotions lors de l'exercice de narration. Très engagée.\"", 
    tag: "Visual", 
    icon: Palette, 
    color: "bg-primary/10 text-primary" 
  },
  { 
    title: "Incident Comportemental", 
    date: "12 OCT", 
    desc: "\"A eu du mal avec la transition entre pairs pendant les mathématiques. A nécessité 5 minutes de calme dans la galerie.\"", 
    tag: "High Support", 
    icon: AlertTriangle, 
    color: "bg-tertiary/10 text-tertiary" 
  },
  { 
    title: "Jalon de Lecture", 
    date: "09 OCT", 
    desc: "\"A réussi à décoder des mots multi-syllabiques complexes lors de la session de lecture en groupe aujourd'hui.\"", 
    tag: "Linguistic", 
    icon: BookOpen, 
    color: "bg-primary-fixed text-on-primary-fixed" 
  },
];

export default function ObservationsPage() {
  const [activeStudent, setActiveStudent] = useState(students[0]);
  const [showBanner, setShowBanner] = useState(true);

  return (
    <DashboardLayout title="Gestion des observations">
      <div className="flex h-[calc(100vh-14rem)] bg-surface-container-low rounded-[2.5rem] overflow-hidden shadow-2xl border border-surface-container-highest animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Student Sidebar */}
        <aside className="w-80 bg-white flex flex-col border-r border-surface-container-highest">
           <div className="p-8 space-y-8">
              <div className="space-y-1">
                 <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Roster Actif (24)</h2>
                 <p className="text-2xl font-black font-plus-jakarta text-on-surface tracking-tight">Sélectionner Élève</p>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                 <button className="px-4 py-2 bg-primary text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-primary/20">Classe 4-B</button>
                 <button className="px-4 py-2 bg-surface-container-highest text-on-surface-variant text-[10px] font-black rounded-full uppercase tracking-widest hover:bg-surface-variant transition-colors">Classe 4-C</button>
              </div>
           </div>

           <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-2 custom-scrollbar">
              {students.map((student) => (
                 <div 
                   key={student.id}
                   onClick={() => setActiveStudent(student)}
                   className={`p-4 rounded-3xl transition-all cursor-pointer flex gap-4 group relative ${activeStudent.id === student.id ? 'bg-primary/5 shadow-inner border border-primary/10' : 'hover:bg-surface-container-low'}`}
                 >
                    {activeStudent.id === student.id && (
                       <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-primary rounded-r-full" />
                    )}
                    <div className="relative shrink-0">
                       <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md group-hover:scale-110 transition-transform duration-500">
                          <Image src={student.img} alt={student.name} fill className="object-cover" />
                       </div>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                       <h3 className={`font-black text-sm truncate font-plus-jakarta ${activeStudent.id === student.id ? 'text-primary' : 'text-on-surface'}`}>{student.name}</h3>
                       <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Dernière obs: {student.lastObs}</p>
                    </div>
                    {student.status === 'secondary' && (
                       <div className="shrink-0 flex items-center">
                          <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                       </div>
                    )}
                 </div>
              ))}
           </div>
        </aside>

        {/* Main Observation Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
           <div className="p-12 max-w-7xl mx-auto space-y-12">
              
              {/* Header Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
                 <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest group">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-2">Volume Hebdomadaire</p>
                    <div className="flex items-end justify-between">
                       <span className="text-5xl font-black text-primary font-plus-jakarta tracking-tighter">42</span>
                       <span className="text-[10px] font-black text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">+12%</span>
                    </div>
                    <div className="mt-6 h-1.5 w-full bg-surface-container rounded-full overflow-hidden shadow-inner">
                       <div className="h-full bg-primary w-2/3 group-hover:w-full transition-all duration-1000 shadow-lg shadow-primary/20"></div>
                    </div>
                 </div>

                 <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest group">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-4">Équilibre de Focus</p>
                    <div className="flex gap-1.5 h-12">
                       <div className="flex-1 bg-primary/20 rounded-xl hover:bg-primary transition-all cursor-help" title="Logical"></div>
                       <div className="flex-1 bg-secondary/20 rounded-xl hover:bg-secondary transition-all cursor-help" title="Linguistic"></div>
                       <div className="flex-1 bg-tertiary/20 rounded-xl hover:bg-tertiary transition-all cursor-help" title="Kinesthetic"></div>
                       <div className="flex-1 bg-on-surface/10 rounded-xl hover:bg-on-surface transition-all cursor-help" title="Musical"></div>
                    </div>
                    <p className="text-[10px] font-black text-on-surface-variant/60 mt-4 uppercase tracking-widest">Le Logico-Mathématique domine cette semaine</p>
                 </div>

                 <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest flex items-center justify-between">
                    <div className="space-y-1">
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Attention Prioritaire</p>
                       <p className="text-xl font-black text-on-surface font-plus-jakarta leading-tight">3 observations critiques en attente.</p>
                    </div>
                    <div className="relative w-16 h-16 shrink-0">
                       <svg className="w-full h-full transform -rotate-90">
                          <circle className="text-surface-container" cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="6" />
                          <circle className="text-tertiary" cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeDasharray="175.8" strokeDashoffset="44" strokeWidth="6" strokeLinecap="round" />
                       </svg>
                       <span className="absolute inset-0 flex items-center justify-center text-xs font-black">75%</span>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
                 {/* Form */}
                 <div className="xl:col-span-7 bg-white p-10 rounded-[3rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest space-y-10 animate-in fade-in slide-in-from-left-4 duration-500 delay-200">
                    <div className="flex items-center justify-between border-b border-surface-container-highest pb-8">
                       <div>
                          <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Nouvelle Observation</h3>
                          <p className="text-sm font-bold text-on-surface-variant/60">Enregistrement pour <span className="text-primary">{activeStudent.name}</span></p>
                       </div>
                       <div className="bg-primary/5 text-primary px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/10">Session: Art Therapy</div>
                    </div>

                    <form className="space-y-8">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Notes d&apos;observation</label>
                          <div className="bg-surface-container-lowest rounded-[2rem] border-2 border-surface-container-highest overflow-hidden focus-within:border-primary/20 transition-all shadow-inner">
                             <div className="bg-surface-container-low px-6 py-4 flex gap-6 items-center border-b border-surface-container-highest">
                                <button className="p-2 rounded-xl hover:bg-white transition-colors"><Bold size={18} /></button>
                                <button className="p-2 rounded-xl hover:bg-white transition-colors"><Italic size={18} /></button>
                                <button className="p-2 rounded-xl hover:bg-white transition-colors"><List size={18} /></button>
                                <div className="flex-grow"></div>
                                <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all">
                                   <Paperclip size={14} /> Joindre Fichier
                                </button>
                             </div>
                             <textarea 
                               className="w-full p-8 text-base font-medium border-none focus:ring-0 placeholder:text-on-surface-variant/30 min-h-[16rem] bg-transparent resize-none leading-relaxed" 
                               placeholder="Décrire le comportement, la réponse ou le jalon remarqué..."
                             ></textarea>
                          </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-4">
                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Types d&apos;Intelligence</label>
                             <div className="flex flex-wrap gap-2">
                                {["Linguistic", "Kinesthetic", "Logical", "Interpersonal"].map((type, i) => (
                                   <button 
                                     key={type} 
                                     className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-low text-on-surface-variant opacity-60 hover:opacity-100 hover:bg-surface-container'}`}
                                   >
                                      {type}
                                   </button>
                                ))}
                             </div>
                          </div>
                          <div className="space-y-4">
                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Niveau de Priorité</label>
                             <div className="flex gap-6 pt-2">
                                {["Normal", "Important", "Critical"].map((prio) => (
                                   <label key={prio} className="flex items-center gap-3 cursor-pointer group">
                                      <div className={`w-5 h-5 rounded-lg border-2 border-surface-container-highest flex items-center justify-center transition-all group-hover:border-primary ${prio === 'Normal' && 'bg-primary/5 text-primary'}`}>
                                         {prio === 'Normal' && <div className="w-2 h-2 rounded-sm bg-primary"></div>}
                                      </div>
                                      <span className={`text-[11px] font-black uppercase tracking-widest ${prio === 'Critical' ? 'text-tertiary' : prio === 'Important' ? 'text-secondary' : 'text-on-surface'}`}>{prio}</span>
                                   </label>
                                ))}
                             </div>
                          </div>
                       </div>

                       <div className="pt-8 flex justify-end gap-5">
                          <button className="px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:bg-surface-container-low transition-all">Enregistré en brouillon</button>
                          <button className="px-10 py-5 rounded-[1.5rem] bg-primary text-white font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:bg-primary-container transition-all active:scale-95">Soumettre l&apos;entrée</button>
                       </div>
                    </form>
                 </div>

                 {/* Sidebar Content */}
                 <div className="xl:col-span-5 flex flex-col gap-10 animate-in fade-in slide-in-from-right-4 duration-500 delay-200">
                    {/* Recent History */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest flex-grow space-y-10">
                       <div className="flex items-center gap-4">
                          <History className="text-primary" size={24} strokeWidth={2.5} />
                          <h3 className="text-xl font-black font-plus-jakarta text-on-surface tracking-tight">Historique Récent</h3>
                       </div>
                       
                       <div className="space-y-10 relative before:absolute before:left-[1.2rem] before:top-4 before:bottom-4 before:w-1 before:bg-surface-container-low">
                          {history.map((item, i) => (
                             <div key={i} className="relative pl-12 group">
                                <div className={`absolute left-0 w-10 h-10 rounded-2xl ${item.color} flex items-center justify-center z-10 border-4 border-white shadow-xl shadow-surface-dim/5 group-hover:scale-110 transition-transform duration-500`}>
                                   <item.icon size={18} strokeWidth={2.5} />
                                </div>
                                <div className="flex justify-between items-start mb-2">
                                   <h4 className="text-base font-black font-plus-jakarta text-on-surface leading-tight">{item.title}</h4>
                                   <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{item.date}</span>
                                </div>
                                <p className="text-sm font-medium text-on-surface-variant/60 leading-relaxed italic border-l-2 border-surface-container-low pl-6 mt-4">
                                   {item.desc}
                                </p>
                                <div className="mt-4 flex gap-2">
                                   <span className="text-[10px] font-black bg-surface-container-low text-on-surface-variant/60 px-3 py-1 rounded-lg uppercase tracking-widest">{item.tag}</span>
                                </div>
                             </div>
                          ))}
                       </div>

                       <button className="w-full py-5 rounded-2xl border-2 border-surface-container-low text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 hover:bg-primary/5 hover:border-primary/10 hover:text-primary transition-all">
                          Voir tout l&apos;historique narratif
                       </button>
                    </div>

                    {/* Student Info Card */}
                    <div className="bg-on-surface p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                       <div className="flex items-center gap-6 relative z-10 mb-10">
                          <div className="relative h-20 w-20 rounded-[1.5rem] overflow-hidden border-4 border-white/10 group-hover:scale-105 transition-transform duration-500">
                             <Image src={activeStudent.img} alt={activeStudent.name} fill className="object-cover" />
                          </div>
                          <div>
                             <h4 className="text-2xl font-black font-plus-jakarta tracking-tight">{activeStudent.name}</h4>
                             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Classe 4-B • 10 ans</p>
                          </div>
                       </div>
                       <div className="grid grid-cols-2 gap-6 relative z-10">
                          <div className="bg-white/5 p-6 rounded-[2rem] backdrop-blur-md border border-white/5">
                             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2">Présence</p>
                             <p className="text-3xl font-black font-plus-jakarta tracking-tighter">98%</p>
                          </div>
                          <div className="bg-white/5 p-6 rounded-[2rem] backdrop-blur-md border border-white/5">
                             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2">Moyenne</p>
                             <p className="text-3xl font-black font-plus-jakarta tracking-tighter text-secondary">A-</p>
                          </div>
                       </div>
                       {/* Background abstract decoration */}
                       <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform"></div>
                    </div>
                 </div>
              </div>
           </div>
        </main>
      </div>

      {/* Signature Action Banner */}
      {showBanner && (
        <div className="fixed bottom-10 left-64 right-10 z-50 animate-in slide-in-from-bottom-10 duration-700 delay-500">
           <div className="max-w-7xl mx-auto">
              <div className="bg-on-surface p-8 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
                 <div className="flex items-center gap-8 text-left">
                    <div className="w-16 h-16 bg-primary/20 backdrop-blur-xl rounded-[1.5rem] flex items-center justify-center border border-white/10 shrink-0">
                       <Sparkles className="text-primary" size={32} />
                    </div>
                    <div>
                       <h4 className="text-xl font-black font-plus-jakarta text-white">Génération d&apos;Insights par l&apos;IA</h4>
                       <p className="text-white/40 text-sm font-medium">Horizon peut résumer ces observations pour la réunion parents-enseignants à venir.</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-6 w-full md:w-auto">
                    <button className="flex-1 md:flex-none py-5 px-10 bg-primary text-white font-black rounded-2xl shadow-2xl shadow-primary/30 hover:bg-primary-container transition-all active:scale-95 text-xs uppercase tracking-widest font-plus-jakarta">Générer le rapport</button>
                    <button onClick={() => setShowBanner(false)} className="text-white/20 hover:text-white transition-colors p-2"><X size={24} /></button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </DashboardLayout>
  );
}
