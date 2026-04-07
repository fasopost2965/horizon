"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  Printer, 
  Search, 
  Share2, 
  Download, 
  User, 
  Calendar, 
  Lightbulb, 
  TrendingUp, 
  Brain, 
  Biometric,
  Zap,
  BookOpen,
  Users as UsersIcon,
  CheckCircle2,
  FileText,
  BadgeCheck,
  ShieldCheck,
  History,
  Rocket
} from "lucide-react";

const intelligences = [
  { label: "Logico-Math", val: "42%", color: "bg-primary" },
  { label: "Visuo-Spatiale", val: "34%", color: "bg-secondary" },
  { label: "Interpersonnelle", val: "12%", color: "bg-tertiary" },
];

const trajectories = [
  { 
    title: "Sciences & Tech", 
    desc: "Focus sur le génie logiciel, l'intelligence artificielle et la mécatronique.", 
    tags: ["STEM", "ALGO"],
    icon: Zap
  },
  { 
    title: "Design Architectural", 
    desc: "Utilisation de la vision spatiale pour l'urbanisme et l'éco-conception.", 
    tags: ["3D", "ENV"],
    icon: History
  },
  { 
    title: "Analyse de Données", 
    desc: "Modélisation statistique pour les secteurs de la finance ou de la santé.", 
    tags: ["MATH", "DATA"],
    icon: TrendingUp
  },
];

const steps = [
  { id: "01", label: "Immersion", desc: "Stage d'observation en entreprise tech" },
  { id: "02", label: "Certification", desc: "Validation du niveau B2 en Python/Logic" },
  { id: "03", label: "Entretien", desc: "Rencontre avec un mentor ingénieur" },
  { id: "04", label: "Choix", desc: "Sélection des spécialités de Terminale" },
];

export default function AIReportPage() {
  return (
    <DashboardLayout title="Rapport d'Orientation IA">
      <div className="max-w-5xl mx-auto space-y-12 pb-32">
        {/* Actions Bar */}
        <div className="flex justify-between items-center no-print animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Rechercher un élève..." 
                className="pl-12 pr-6 py-2.5 bg-surface-container-low border-none rounded-full text-sm focus:ring-4 focus:ring-primary/10 w-72 transition-all outline-none font-medium"
              />
           </div>
           <button 
             onClick={() => window.print()}
             className="flex items-center gap-3 bg-primary text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary-container transition-all active:scale-95"
           >
              <Printer size={16} /> Imprimer le Rapport
           </button>
        </div>

        {/* Main Report Canvas */}
        <article className="bg-surface-container-lowest rounded-[3rem] p-12 md:p-20 shadow-2xl shadow-surface-dim/10 border border-surface-container-highest animate-in fade-in slide-in-from-bottom-8 duration-700">
          
          {/* Report Header */}
          <header className="flex flex-col md:flex-row justify-between items-start mb-20 gap-10">
            <div className="space-y-6">
              <span className="bg-primary/10 text-primary px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-primary/20 inline-block">Analyse Horizon AI</span>
              <h1 className="text-5xl md:text-6xl font-black text-on-surface font-plus-jakarta tracking-tight leading-none overflow-visible">Rapport d&apos;Orientation <span className="text-primary italic">Personnalisé</span></h1>
              <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-on-surface-variant/60">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-primary" />
                  <span>Élève: <span className="text-on-surface">Marc-Antoine Lefebvre</span></span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-surface-container-highest"></div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-primary" />
                  <span>Date: <span className="text-on-surface">24 Mai 2024</span></span>
                </div>
              </div>
            </div>
            <div className="text-right space-y-2 group">
              <div className="text-4xl font-black text-primary font-plus-jakarta tracking-tighter group-hover:scale-110 transition-transform duration-500">HZ-2024-8842</div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">ID de rapport certifié</p>
            </div>
          </header>

          {/* Core Analysis Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-20">
            {/* Intel Profile */}
            <div className="md:col-span-5 bg-surface-container-low/50 p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center border border-surface-container-highest/20 group hover:bg-white transition-all duration-500 shadow-inner">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-10">Profil d&apos;Intelligences</h3>
              <div className="relative w-56 h-56 transition-transform duration-700 group-hover:rotate-12">
                <svg className="w-full h-full transform -rotate-90 overflow-visible" viewBox="0 0 100 100">
                  <circle className="text-surface-container-highest" cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeWidth="12" />
                  <circle className="text-primary" cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="50" strokeWidth="12" strokeLinecap="round" />
                  <circle className="text-secondary" cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="180" strokeWidth="12" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-black text-on-surface font-plus-jakarta tracking-tighter">88%</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Compatibilité</span>
                </div>
              </div>
              <div className="mt-12 space-y-4 w-full">
                {intelligences.map((it, i) => (
                  <div key={i} className="flex items-center justify-between group/line">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${it.color} shadow-lg shadow-surface-dim/5`}></div>
                      <span className="text-sm font-bold text-on-surface/80">{it.label}</span>
                    </div>
                    <span className="text-sm font-black font-plus-jakarta">{it.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="md:col-span-7 flex flex-col justify-between gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-8 bg-surface-container-low rounded-[2rem] border border-surface-container-highest/50 hover:scale-105 transition-transform">
                  <Lightbulb className="text-primary mb-6" size={32} />
                  <h4 className="text-lg font-black font-plus-jakarta text-on-surface mb-2">Point Fort Majeur</h4>
                  <p className="text-sm font-medium text-on-surface-variant opacity-60 leading-relaxed">Analyse systémique et résolution de problèmes complexes.</p>
                </div>
                <div className="p-8 bg-surface-container-low rounded-[2rem] border border-surface-container-highest/50 hover:scale-105 transition-transform">
                  <TrendingUp className="text-secondary mb-6" size={32} />
                  <h4 className="text-lg font-black font-plus-jakarta text-on-surface mb-2">Axe de Croissance</h4>
                  <p className="text-sm font-medium text-on-surface-variant opacity-60 leading-relaxed">Communication verbale en public et synthèse oratoire.</p>
                </div>
              </div>
              
              <div className="p-10 bg-primary/5 rounded-[2.5rem] border-2 border-primary/10 relative overflow-hidden group">
                 <div className="flex gap-8 relative z-10">
                    <Brain className="text-primary shrink-0 group-hover:scale-125 transition-transform" size={40} strokeWidth={2.5} />
                    <div className="space-y-4">
                       <h4 className="text-xl font-black font-plus-jakarta text-primary">Analyse Contextuelle de l&apos;IA</h4>
                       <p className="text-on-surface-variant font-medium leading-relaxed italic border-l-4 border-primary/20 pl-6">
                          &quot;Marc-Antoine présente une prédisposition marquée pour les structures abstraites. Son profil révèle une capacité unique à visualiser des données multidimensionnelles. L&apos;IA suggère que l&apos;apprentissage par projet centré sur la conception technique maximisera son engagement.&quot;
                       </p>
                    </div>
                 </div>
                 <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
              </div>
            </div>
          </div>

          {/* Trajectories */}
          <section className="space-y-10 mb-24">
            <div className="flex items-center gap-6">
               <div className="w-12 h-12 bg-on-surface text-white rounded-2xl flex items-center justify-center text-2xl font-black font-plus-jakarta">1</div>
               <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Trajectoires Académiques</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {trajectories.map((tr, i) => (
                  <div key={i} className="group bg-surface-container-low p-8 rounded-[2.5rem] border border-transparent hover:border-primary/20 hover:bg-white transition-all duration-500 relative overflow-hidden">
                     <div className="absolute -top-4 -right-4 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-150 transition-all duration-700">
                        <tr.icon size={80} />
                     </div>
                     <h4 className="text-xl font-black font-plus-jakarta text-primary mb-4">{tr.title}</h4>
                     <p className="text-sm font-medium text-on-surface-variant opacity-60 leading-relaxed mb-8">{tr.desc}</p>
                     <div className="flex flex-wrap gap-2">
                        {tr.tags.map(tag => (
                           <span key={tag} className="px-3 py-1 bg-white rounded-full text-[10px] font-black uppercase tracking-widest text-on-surface shadow-sm">{tag}</span>
                        ))}
                     </div>
                  </div>
               ))}
            </div>
          </section>

          {/* Recommandations */}
          <section className="space-y-10 mb-20">
             <div className="flex items-center gap-6">
               <div className="w-12 h-12 bg-on-surface text-white rounded-2xl flex items-center justify-center text-2xl font-black font-plus-jakarta">2</div>
               <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Recommandations Stratégiques</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="p-10 bg-surface-container-low/30 rounded-[3rem] border-l-8 border-primary space-y-8">
                  <h4 className="text-xl font-black font-plus-jakarta flex items-center gap-3 text-on-surface">
                     <BookOpen className="text-primary" /> Pour les Enseignants
                  </h4>
                  <ul className="space-y-6">
                     {[
                       "Privilégier les évaluations basées sur la résolution de problèmes ouverts.",
                       "Encourager l'utilisation de supports visuels (mind maps, schémas).",
                       "Donner des opportunités de tutorat par les pairs en mathématiques."
                     ].map((item, i) => (
                        <li key={i} className="flex gap-4 text-sm font-medium text-on-surface-variant leading-relaxed italic">
                           <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                           {item}
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="p-10 bg-surface-container-low/30 rounded-[3rem] border-l-8 border-secondary space-y-8">
                  <h4 className="text-xl font-black font-plus-jakarta flex items-center gap-3 text-on-surface">
                     <UsersIcon className="text-secondary" /> Pour les Parents
                  </h4>
                  <ul className="space-y-6">
                     {[
                       "Inscrire l'enfant à des ateliers de robotique ou programmation.",
                       "Soutenir l'exploration de projets personnels autonomes.",
                       "Travailler l'éloquence à travers des jeux de rôle ou débats."
                     ].map((item, i) => (
                        <li key={i} className="flex gap-4 text-sm font-medium text-on-surface-variant leading-relaxed italic">
                           <CheckCircle2 size={18} className="text-secondary shrink-0 mt-1" />
                           {item}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
          </section>

          {/* Next Steps */}
          <div className="bg-gradient-to-br from-primary to-primary-container p-1 rounded-[3.5rem] shadow-2xl shadow-primary/30">
             <div className="bg-white rounded-[3.4rem] p-12 overflow-hidden relative">
                <h3 className="text-3xl font-black font-plus-jakarta text-on-surface mb-12 flex items-center gap-4 relative z-10">
                   <Rocket className="text-primary" size={32} strokeWidth={2.5} /> Prochaines étapes
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
                   {steps.map((step) => (
                      <div key={step.id} className="group space-y-4">
                         <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary font-black text-xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
                            {step.id}
                         </div>
                         <div className="space-y-1">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">{step.label}</h4>
                            <p className="text-xs font-bold text-on-surface leading-tight">{step.desc}</p>
                         </div>
                      </div>
                   ))}
                </div>
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
             </div>
          </div>

          {/* Verification Footer */}
          <footer className="mt-24 pt-10 border-t border-surface-container-highest flex flex-col md:flex-row justify-between items-center gap-10">
             <div className="flex items-center gap-8 group">
                <div className="relative">
                   <BadgeCheck size={48} className="text-on-surface-variant opacity-20 group-hover:text-primary group-hover:opacity-100 transition-all duration-700" />
                   <div className="absolute inset-0 bg-primary/20 blur-xl scale-0 group-hover:scale-100 transition-transform"></div>
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] font-black text-on-surface-variant/40 leading-relaxed">
                   <p>Certifié Horizon AI v4.2</p>
                   <p>Généré par le moteur neuronal EduInsight</p>
                </div>
             </div>
             <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 text-right space-y-1">
                <p>© 2024 Horizon Global Education. Tous droits réservés.</p>
                <p>Ce document est strictement confidentiel.</p>
             </div>
          </footer>
        </article>

        {/* Floating Print Action (Fixed position at bottom-right) */}
        <div className="fixed bottom-10 right-10 no-print z-50 animate-in slide-in-from-right-10 duration-700 delay-500">
           <div className="bg-on-surface p-2 rounded-[2.5rem] shadow-2xl flex items-center gap-4 border border-white/10">
              <button className="bg-primary text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20">
                 <Share2 size={16} /> Partager
              </button>
              <div className="w-px h-8 bg-white/10"></div>
              <button className="text-white hover:text-primary transition-colors pr-6 font-black text-xs uppercase tracking-widest flex items-center gap-3 active:scale-95">
                 <Download size={16} /> PDF
              </button>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
