"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Users, 
  Download, 
  ArrowUpRight,
  Brain,
  Zap,
  Target,
  FileText
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useState, useEffect } from "react";

export default function AnalysesPage() {
  const { user } = useUserStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  if (user?.role !== "pro") {
    return (
       <DashboardLayout title="Accès Refusé">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
             <h2 className="text-2xl font-black font-plus-jakarta uppercase tracking-tight">Accès Professionnel Requis</h2>
          </div>
       </DashboardLayout>
    );
  }

  const globalStats = [
    { label: "Score Moyen", val: "78%", trend: "+5%", icon: Target, color: "text-primary" },
    { label: "Élèves Engagés", val: "92%", trend: "+2%", icon: Users, color: "text-secondary" },
    { label: "Matches Réussis", val: "84%", trend: "+12%", icon: Zap, color: "text-amber-500" },
    { label: "Rapports IA", val: "1.2k", trend: "+20%", icon: FileText, color: "text-blue-500" },
  ];

  const intelligenceDistribution = [
    { label: "Logico-Mathématique", val: 82, color: "bg-primary" },
    { label: "Visuo-Spatiale", val: 65, color: "bg-secondary" },
    { label: "Interpersonnelle", val: 78, color: "bg-blue-500" },
    { label: "Linguistique", val: 60, color: "bg-slate-400" },
    { label: "Kinesthésique", val: 45, color: "bg-orange-500" },
  ];

  return (
    <DashboardLayout title="Analyses de Cohorte">
      <div className="max-w-7xl mx-auto space-y-12 pb-32 animate-in fade-in duration-700">
        
        {/* Header */}
        <div className="flex justify-between items-end gap-8">
           <div className="space-y-4">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-inner">
                    <BarChart3 size={24} />
                 </div>
                 <h1 className="text-4xl font-black font-plus-jakarta text-on-surface tracking-tight uppercase leading-none">
                    Performance <span className="text-primary italic">Globale</span>
                 </h1>
              </div>
              <p className="text-sm font-medium text-on-surface-variant/60">Analyse statistique de l&apos;établissement • Année scolaire 2023-2024</p>
           </div>
           <button className="px-8 py-4 bg-on-surface text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
              <Download size={18} /> Exporter Rapport
           </button>
        </div>

        {/* Global Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           {globalStats.map((stat, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] border border-surface-container-highest shadow-xl shadow-surface-dim/5 relative group overflow-hidden">
                 <div className="relative z-10 flex flex-col space-y-6">
                    <div className="flex justify-between items-start">
                       <stat.icon className={stat.color} size={28} />
                       <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500">
                          <ArrowUpRight size={14} /> {stat.trend}
                       </div>
                    </div>
                    <div>
                       <div className="text-4xl font-black font-plus-jakarta tracking-tight mb-2">{stat.val}</div>
                       <div className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">{stat.label}</div>
                    </div>
                 </div>
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px] translate-x-16 -translate-y-16"></div>
              </div>
           ))}
        </div>

        {/* Aggregate Graphs Simulation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
           <div className="lg:col-span-7 bg-white p-12 md:p-16 rounded-[4rem] border border-surface-container-highest shadow-2xl shadow-surface-dim/5 space-y-12">
              <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black font-plus-jakarta uppercase tracking-tight">Répartition des Points Forts</h3>
                 <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-primary"></div>
                       <span className="text-[9px] font-black uppercase text-on-surface-variant/40">Cohorte 2024</span>
                    </div>
                 </div>
              </div>
              
              <div className="space-y-8">
                 {intelligenceDistribution.map((dist, i) => (
                    <div key={i} className="space-y-3 group">
                       <div className="flex justify-between items-center text-[10px] font-black underline-offset-4 decoration-primary/30">
                          <span className="uppercase tracking-widest text-on-surface-variant/60">{dist.label}</span>
                          <span className="text-on-surface">{dist.val}% des élèves</span>
                       </div>
                       <div className="h-4 bg-surface-container-low rounded-xl overflow-hidden relative shadow-inner">
                          <div 
                            className={`h-full ${dist.color} rounded-xl transition-all duration-1000 shadow-lg`} 
                            style={{ width: `${dist.val}%` }}
                          ></div>
                          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent to-black/5"></div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="lg:col-span-5 space-y-10">
              {/* Insight Card */}
              <div className="bg-on-surface p-12 rounded-[4rem] text-white flex flex-col justify-between relative overflow-hidden h-full">
                 <div className="relative z-10 space-y-8">
                    <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                       <Brain size={28} />
                    </div>
                    <h3 className="text-2xl font-black font-plus-jakarta leading-tight uppercase tracking-tight">Analyse Prédictive</h3>
                    <p className="text-sm font-medium text-white/50 leading-relaxed italic border-l-2 border-primary pl-4">
                       &quot;La cohorte actuelle présente une appétence exceptionnelle pour les domaines numériques. L&apos;IA suggère de renforcer les partenariats avec les écoles d&apos;ingénieurs et de design.&quot;
                    </p>
                 </div>
                 <div className="pt-8 mt-8 border-t border-white/5 relative z-10">
                    <button className="w-full py-5 bg-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.25em] shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                       Générer Plan d&apos;Action
                    </button>
                 </div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
