"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  FileText, 
  Search, 
  Calendar, 
  ChevronRight, 
  Download, 
  Trash2, 
  Eye,
  LayoutGrid,
  List,
  Mail,
  Sparkles
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useState, useEffect } from "react";

const mockRapports = [
  { id: "R-001", student: "Achraf Ben", date: "06/04/2026", type: "Orientation Complète", size: "2.4 MB" },
  { id: "R-002", student: "Sophia M.", date: "05/04/2026", type: "Analyse Primaire", size: "1.1 MB" },
  { id: "R-003", student: "Lucas D.", date: "04/04/2026", type: "Orientation Complète", size: "2.3 MB" },
  { id: "R-004", student: "Karim V.", date: "02/04/2026", type: "Réorientaton", size: "1.8 MB" },
];

export default function RapportsPage() {
  const { user } = useUserStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  if (user?.role !== "pro") {
    return (
       <DashboardLayout title="Accès Refusé">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-8 shadow-inner">
                <Trash2 size={32} />
             </div>
             <h2 className="text-2xl font-black font-plus-jakarta uppercase tracking-tight mb-4">Fonctionnalité Pro uniquement</h2>
             <p className="text-on-surface-variant/60 max-w-sm text-sm font-medium leading-relaxed mb-8">Désolé, la gestion centralisée des rapports est réservée aux comptes établissements et conseillers.</p>
             <button onClick={() => window.history.back()} className="px-8 py-4 bg-on-surface text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl">Retour</button>
          </div>
       </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Rapports Générés">
      <div className="max-w-7xl mx-auto space-y-12 pb-32">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="space-y-2">
              <div className="flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-2">
                 <Sparkles size={14} /> Intelligence Artificielle
              </div>
              <h1 className="text-4xl font-black font-plus-jakarta text-on-surface tracking-tight uppercase leading-none">
                 Archive des <span className="text-primary italic">Rapports</span>
              </h1>
              <p className="text-sm font-medium text-on-surface-variant/60">Gérez et consultez les analyses générées par l&apos;IA pour votre établissement.</p>
           </div>
           
           <div className="flex gap-4">
              <div className="relative w-64">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={16} />
                 <input className="w-full pl-10 pr-4 py-3 bg-white border border-surface-container-highest rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none" placeholder="ID ou Nom..." />
              </div>
              <button className="p-3 bg-white border border-surface-container-highest rounded-2xl text-on-surface-variant/60 hover:text-primary transition-all shadow-sm">
                 <Calendar size={20} />
              </button>
           </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {mockRapports.map((report, i) => (
              <div key={report.id} className="group bg-white rounded-[3rem] p-10 border border-surface-container-highest shadow-xl shadow-surface-dim/5 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${i * 100}ms` }}>
                 <div className="flex justify-between items-start mb-10">
                    <div className="w-12 h-12 bg-surface-container-low text-on-surface-variant/40 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all">
                       <FileText size={24} />
                    </div>
                    <span className="text-[8px] font-black px-2 py-1 bg-surface-container-low rounded-lg text-on-surface-variant/30 uppercase tracking-widest">{report.size}</span>
                 </div>
                 
                 <div className="flex-1 space-y-3 mb-10">
                    <h3 className="text-lg font-black font-plus-jakarta text-on-surface tracking-tight leading-tight group-hover:text-primary transition-all">{report.student}</h3>
                    <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">{report.type}</p>
                    <div className="flex items-center gap-2 text-[9px] font-black text-on-surface-variant/20 uppercase tracking-widest">
                       <Calendar size={12} /> {report.date}
                    </div>
                 </div>

                 <div className="flex items-center justify-between pt-6 border-t border-surface-container-low">
                    <div className="flex gap-2">
                       <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container-low text-on-surface-variant/40 hover:bg-on-surface hover:text-white transition-all shadow-inner">
                          <Eye size={16} />
                       </button>
                       <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container-low text-on-surface-variant/40 hover:bg-primary hover:text-white transition-all shadow-inner">
                          <Download size={16} />
                       </button>
                    </div>
                    <button className="w-9 h-9 flex items-center justify-center rounded-xl text-on-surface-variant/20 hover:text-red-500 transition-all">
                       <Trash2 size={16} />
                    </button>
                 </div>
              </div>
           ))}

           {/* Create New Card (Simulation) */}
           <div className="group border-2 border-dashed border-surface-container-highest rounded-[3.5rem] p-10 flex flex-col items-center justify-center text-center space-y-6 hover:bg-primary/[0.02] hover:border-primary/20 transition-all cursor-pointer animate-in fade-in slide-in-from-bottom-8 duration-1000" style={{ animationDelay: "400ms" }}>
              <div className="w-16 h-16 bg-surface-container-low rounded-[2rem] flex items-center justify-center text-on-surface-variant/20 group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary transition-all shadow-inner">
                 <Sparkles size={32} />
              </div>
              <div className="space-y-2">
                 <h3 className="text-sm font-black text-on-surface uppercase tracking-tight">Nouveau Rapport</h3>
                 <p className="text-[10px] font-medium text-on-surface-variant/40 max-w-[120px]">Générer une analyse pour un nouvel élève</p>
              </div>
           </div>
        </div>

        {/* Pro Banner */}
        <section className="bg-on-surface rounded-[4rem] p-12 md:p-16 text-white relative overflow-hidden group">
           <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
              <div className="space-y-6 max-w-xl">
                 <h2 className="text-3xl md:text-5xl font-black font-plus-jakarta tracking-tighter leading-none">Diffusion des <span className="text-primary italic">Résultats</span></h2>
                 <p className="text-sm md:text-lg font-medium text-white/50 leading-relaxed">Souhaitez-vous envoyer automatiquement les nouveaux rapports aux parents et aux élèves concernés ?</p>
                 <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <button className="px-10 py-5 bg-primary text-white rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center gap-3">
                       <Mail size={16} /> Envoyer à la cohorte
                    </button>
                    <button className="px-10 py-5 bg-white/5 border border-white/10 rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
                       Plus d&apos;options
                    </button>
                 </div>
              </div>
              <div className="hidden lg:block w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
           </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
