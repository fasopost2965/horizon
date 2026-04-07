"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Users, 
  UploadCloud, 
  Plus, 
  Search, 
  ArrowRight, 
  ChevronRight,
  AlertTriangle,
  Lightbulb,
  FileText,
  Zap
} from "lucide-react";

const stats = [
  { label: "Total Classes", value: "6", sub: "+1 ce trimestre", color: "text-primary" },
  { label: "Élèves Actifs", value: "164", sub: "", color: "text-on-surface" },
  { label: "Taux de Complétion", value: "78%", sub: "Objectif 85%", color: "text-on-surface" },
  { label: "Score d'Engagement", value: "9.2", sub: "/ 10", color: "text-on-surface" },
];

const classes = [
  { 
    id: 1,
    name: "3ème B", 
    level: "Collège", 
    subject: "Mathématiques", 
    students: 28, 
    completion: 82, 
    color: "bg-primary", 
    fixed: "bg-primary/10",
    text: "text-primary",
    distribution: [15, 30, 100, 75, 45]
  },
  { 
    id: 2,
    name: "Terminale ES", 
    level: "Lycée", 
    subject: "Sciences Économiques", 
    students: 32, 
    completion: 64, 
    color: "bg-secondary", 
    fixed: "bg-secondary/10",
    text: "text-secondary",
    distribution: [40, 90, 75, 55, 25]
  },
  { 
    id: 3,
    name: "2nde Alpha", 
    level: "Lycée", 
    subject: "Littérature", 
    students: 24, 
    completion: 91, 
    color: "bg-tertiary", 
    fixed: "bg-tertiary/10",
    text: "text-tertiary",
    distribution: [25, 45, 65, 100, 85]
  },
];

export default function ClassesManagementPage() {
  return (
    <DashboardLayout title="Gestion des classes">
      <div className="max-w-7xl mx-auto space-y-10 pb-20">
        {/* Header & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 animate-in fade-in slide-in-from-left-4 duration-500">
          <div>
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight font-plus-jakarta">Bonjour, ACHRAF!</h1>
            <p className="text-on-surface-variant mt-1 text-lg font-medium opacity-70 border-l-4 border-primary pl-4">Gérez vos groupes académiques et analysez leurs performances.</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-surface-container-highest text-on-surface font-bold rounded-2xl hover:bg-surface-variant transition-all active:scale-95 shadow-sm">
              <UploadCloud className="w-5 h-5" />
              <span>Importer des élèves</span>
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white font-bold rounded-2xl hover:bg-primary-container shadow-xl shadow-primary/20 transition-all active:scale-95">
              <Plus className="w-6 h-6" />
              <span>Ajouter une classe</span>
            </button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface-container-lowest p-8 rounded-3xl border border-surface-container-highest shadow-xl shadow-surface-dim/5 group hover:border-primary transition-colors">
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-3">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-4xl font-black font-plus-jakarta tracking-tighter ${stat.color}`}>{stat.value}</span>
                {stat.sub && <span className="text-xs font-black text-emerald-600 opacity-60">{stat.sub}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Search Bar Mobile/Tablet */}
        <div className="lg:hidden relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none shadow-inner" 
            placeholder="Rechercher une classe ou un élève..." 
            type="text" 
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          {/* Active Classes List */}
          <div className="xl:col-span-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <h3 className="text-2xl font-black font-plus-jakarta tracking-tight flex items-center gap-3">
              <Users className="text-primary" /> Groupes Académiques Actifs
            </h3>
            
            <div className="grid gap-6">
              {classes.map((cls) => (
                <div 
                  key={cls.id} 
                  className="bg-surface-container-lowest group relative overflow-hidden rounded-[2.5rem] p-8 shadow-xl shadow-surface-dim/5 border border-surface-container-highest transition-all hover:shadow-2xl hover:border-primary/20 cursor-pointer"
                >
                  <div className="absolute top-8 right-8 transition-transform group-hover:translate-x-2">
                    <ChevronRight className="text-surface-container-highest group-hover:text-primary" />
                  </div>
                  
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                    <div className="space-y-4">
                      <span className={`px-4 py-1.5 ${cls.fixed} ${cls.text} text-[10px] font-black rounded-full uppercase tracking-widest border border-current/10`}>
                        {cls.level}
                      </span>
                      <h4 className="text-4xl font-black font-plus-jakarta text-on-surface group-hover:text-primary transition-colors">{cls.name}</h4>
                      <div className="flex items-center gap-6 text-xs font-bold text-on-surface-variant opacity-60">
                        <span className="flex items-center gap-2"><Users className="w-4 h-4" /> {cls.students} Élèves</span>
                        <span className="flex items-center gap-2"><FileText className="w-4 h-4" /> {cls.subject}</span>
                      </div>
                    </div>

                    <div className="flex-1 max-w-sm space-y-4">
                      <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                        <span className="opacity-60">Progression globale</span>
                        <span className={cls.text}>{cls.completion}%</span>
                      </div>
                      <div className="h-4 w-full bg-surface-container-low rounded-full overflow-hidden shadow-inner p-1">
                        <div 
                          className={`h-full ${cls.color} rounded-full transition-all duration-1000 ease-out shadow-lg`} 
                          style={{ width: `${cls.completion}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center lg:items-end">
                      <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-4 opacity-40">Distribution QI</p>
                      <div className="flex items-end gap-1.5 h-16">
                        {cls.distribution.map((h, i) => (
                          <div 
                            key={i} 
                            className={`w-4 rounded-t-md transition-all duration-700 ${i === 2 ? cls.color : 'bg-surface-container-highest opacity-30 group-hover:opacity-60'}`} 
                            style={{ height: `${h}%` }}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side Insights */}
          <div className="xl:col-span-4 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 delay-300">
            <h3 className="text-2xl font-black font-plus-jakarta tracking-tight">Alertes & Analyses</h3>
            
            <div className="bg-surface-container-lowest p-8 rounded-3xl border-l-[12px] border-tertiary shadow-xl shadow-surface-dim/5 space-y-4 group hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3 text-tertiary">
                <AlertTriangle className="w-6 h-6" />
                <span className="font-black text-sm uppercase tracking-widest">Alerte de complétion</span>
              </div>
              <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
                <span className="font-black text-on-surface">Terminale ES</span> présente une baisse de 15% de complétion cette semaine. 8 élèves n&apos;ont pas encore commencé le module principal.
              </p>
              <button className="text-xs font-black text-primary flex items-center gap-2 hover:gap-3 transition-all pt-4">
                Voir la liste des élèves <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-3xl border-l-[12px] border-secondary shadow-xl shadow-surface-dim/5 space-y-4 group hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3 text-secondary">
                <Lightbulb className="w-6 h-6" />
                <span className="font-black text-sm uppercase tracking-widest">Analyse de profil</span>
              </div>
              <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
                La classe <span className="font-black text-on-surface">3ème B</span> montre une dominance visuo-spatiale. Il est recommandé d&apos;adapter les supports visuels pour les prochains cours.
              </p>
              <button className="text-xs font-black text-primary flex items-center gap-2 hover:gap-3 transition-all pt-4">
                Outils de stratégie <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-primary p-8 rounded-[2.5rem] relative overflow-hidden group shadow-2xl text-white">
              <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 rounded-[2rem] bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h4 className="text-2xl font-black font-plus-jakarta mb-2">Rapports Disponibles</h4>
                  <p className="text-xs font-bold text-blue-100 opacity-70 leading-relaxed">Les analyses mensuelles pour vos 6 classes ont été compilées avec succès.</p>
                </div>
                <button className="w-full py-4 bg-white text-primary font-black rounded-2xl shadow-xl hover:bg-blue-50 transition-all active:scale-95 uppercase text-xs tracking-[0.2em]">
                  Générer le PDF global
                </button>
              </div>
              {/* Decorative circle */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl transition-transform group-hover:scale-110 duration-700"></div>
            </div>
          </div>
        </div>

        {/* Action Banner */}
        <div className="fixed bottom-10 left-[50%] -translate-x-1/2 w-full max-w-4xl px-8 z-40 pointer-events-none">
          <div className="pointer-events-auto bg-on-surface rounded-[2.5rem] p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 animate-in slide-in-from-bottom-10 duration-700">
            <div className="flex items-center gap-6 text-white text-left">
              <div className="w-14 h-14 bg-primary/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 flex-shrink-0">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h5 className="font-black text-xl font-plus-jakarta">Action Rapide Classe</h5>
                <p className="text-white/50 text-xs font-bold">Planifiez un test commun pour plusieurs classes simultanément.</p>
              </div>
            </div>
            <button className="px-10 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-container transition-all shadow-xl shadow-primary/20 active:scale-95 text-sm uppercase tracking-widest font-plus-jakarta">
              Planifier un module
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
