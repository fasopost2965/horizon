"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";
import { 
  Rocket, 
  BrainCircuit, 
  Lightbulb, 
  ArrowRight, 
  ChevronRight,
  ClipboardCheck,
  Zap,
  TrendingUp,
  Star,
  Users,
  ShieldCheck,
  FileText
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useState, useEffect } from "react";

export default function DashboardHubPage() {
  const { user } = useUserStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const role = user?.role || "eleve";

  const renderEleveView = () => (
    <div className="space-y-12">
      <section className="relative overflow-hidden bg-on-surface rounded-[4rem] p-12 md:p-20 text-white shadow-2xl shadow-black/20">
         <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-8 text-left">
               <div className="flex items-center gap-4">
                  <span className="px-4 py-1.5 bg-primary/20 text-primary border border-primary/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">Session active • Étudiant</span>
               </div>
               <h1 className="text-5xl md:text-7xl font-black font-plus-jakarta tracking-tighter leading-none">
                  Bonjour, <span className="text-primary italic">{user?.name || "Achraf"}</span>.
               </h1>
               <p className="text-lg md:text-xl font-medium text-white/50 leading-relaxed max-w-xl">
                  Prêt à découvrir votre plein potentiel ? Votre analyse cognitive est prête pour une nouvelle phase d&apos;exploration.
               </p>
               <div className="flex flex-wrap gap-6 pt-4">
                  <Link href="/dashboard/parcours" className="px-10 py-5 bg-primary text-white rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:bg-primary-container hover:scale-105 active:scale-95 transition-all flex items-center gap-4 group">
                     <span>Mon Parcours</span>
                     <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                  <Link href="/dashboard/test" className="px-10 py-5 bg-white/5 backdrop-blur-xl text-white border border-white/10 rounded-3xl font-black text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-on-surface transition-all active:scale-95">
                     Refaire le Test
                  </Link>
               </div>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-6">
               {[
                 { label: "Tests Complétés", val: "3/3", icon: Star, color: "text-yellow-400" },
                 { label: "Matches Carrière", val: "12", icon: Zap, color: "text-primary" },
                 { label: "Niveau Cognitif", val: "A+", icon: TrendingUp, color: "text-secondary" },
                 { label: "Phase", val: "Rush", icon: Rocket, color: "text-blue-400" },
               ].map((stat, i) => (
                  <div key={i} className="bg-white/5 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/5 group hover:border-white/20 transition-all duration-500">
                     <stat.icon className={`${stat.color} mb-6 group-hover:scale-125 transition-transform`} size={28} />
                     <div className="text-3xl font-black font-plus-jakarta tracking-tighter mb-1">{stat.val}</div>
                     <div className="text-[9px] font-black uppercase tracking-widest text-white/30">{stat.label}</div>
                  </div>
               ))}
            </div>
         </div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-0 pointer-events-none opacity-20">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/30 rounded-full blur-[160px]"></div>
         </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="bg-white p-12 rounded-[4rem] border border-surface-container-highest shadow-2xl shadow-surface-dim/5 group hover:shadow-primary/5 transition-all duration-700">
            <div className="w-16 h-16 bg-surface-container-low rounded-[1.8rem] flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 mb-10 shadow-inner">
               <BrainCircuit size={32} />
            </div>
            <h2 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight mb-4">Profil d&apos;Intelligences</h2>
            <p className="text-sm font-medium text-on-surface-variant/60 leading-relaxed mb-10">Consultez votre radar d&apos;intelligence complet et découvrez comment vous apprenez le mieux.</p>
            <Link href="/dashboard/parcours" className="inline-flex items-center gap-4 text-primary font-black text-[10px] uppercase tracking-widest hover:gap-6 transition-all">
               Explorer le radar <ChevronRight size={18} />
            </Link>
         </div>
         <div className="bg-white p-12 rounded-[4rem] border border-surface-container-highest shadow-2xl shadow-surface-dim/5 group hover:shadow-secondary/5 transition-all duration-700">
            <div className="w-16 h-16 bg-surface-container-low rounded-[1.8rem] flex items-center justify-center text-secondary group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-500 mb-10 shadow-inner">
               <Briefcase size={32} />
            </div>
            <h2 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight mb-4">Exploration Métiers</h2>
            <p className="text-sm font-medium text-on-surface-variant/60 leading-relaxed mb-10">Explorez les métiers et les filières qui correspondent à votre profil neurologique unique.</p>
            <Link href="/dashboard/carrieres" className="inline-flex items-center gap-4 text-secondary font-black text-[10px] uppercase tracking-widest hover:gap-6 transition-all">
               Voir les fiches métiers <ChevronRight size={18} />
            </Link>
         </div>
      </section>
    </div>
  );

  const renderParentView = () => (
    <div className="space-y-12">
      <section className="relative overflow-hidden bg-secondary rounded-[4rem] p-12 md:p-20 text-white shadow-2xl shadow-black/20">
         <div className="relative z-10 flex flex-col space-y-8">
            <div className="flex items-center gap-4">
               <span className="px-4 py-1.5 bg-white/10 text-white border border-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">Accès Parent • Suivi de l&apos;élève</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black font-plus-jakarta tracking-tighter leading-none">
               Bonjour, <span className="italic">{user?.name || "Mme Martin"}</span>.
            </h1>
            <p className="text-lg font-medium text-white/50 leading-relaxed max-w-xl">
               Le parcours d&apos;Achraf progresse bien. L&apos;IA a détecté une hausse de 15% dans son engagement sur les matières scientifiques.
            </p>
         </div>
         <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/10 rounded-full blur-[100px]"></div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
         <div className="bg-white p-10 rounded-[3rem] border border-surface-container-highest shadow-xl">
            <TrendingUp className="text-secondary mb-6" size={32} />
            <div className="text-4xl font-black mb-2">92%</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Engagement Global</div>
         </div>
         <div className="bg-white p-10 rounded-[3rem] border border-surface-container-highest shadow-xl">
            <Star className="text-yellow-400 mb-6" size={32} />
            <div className="text-4xl font-black mb-2">A+</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Profil Cognitif</div>
         </div>
         <div className="bg-white p-10 rounded-[3rem] border border-surface-container-highest shadow-xl">
            <Zap className="text-primary mb-6" size={32} />
            <div className="text-4xl font-black mb-2">3</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Objectifs Atteints</div>
         </div>
      </div>
    </div>
  );

  const renderProView = () => (
    <div className="space-y-12">
      <section className="relative overflow-hidden bg-slate-900 rounded-[4rem] p-12 md:p-20 text-white shadow-2xl shadow-black/20">
         <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-4">
               <span className="px-4 py-1.5 bg-white/10 text-white border border-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">Portail Conseiller • {user?.organization || "Horizon System"}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black font-plus-jakarta tracking-tighter leading-none">
               Bonjour, <span className="text-slate-400 italic">{user?.name || "Dr. Lucas"}</span>.
            </h1>
            <p className="text-lg font-medium text-white/50 leading-relaxed max-w-xl">
              Vue d&apos;ensemble de la cohorte Q1-2024. 850 élèves actifs analysés par l&apos;intelligence artificielle.
            </p>
         </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         {[
           { label: "Élèves Total", val: "850", icon: Users, color: "text-blue-400" },
           { label: "Rapports IA", val: "42", icon: FileText, color: "text-emerald-400" },
           { label: "Alertes Décrochage", val: "3", icon: ShieldCheck, color: "text-red-400" },
           { label: "Mise à jour System", val: "95%", icon: Rocket, color: "text-secondary" },
         ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-surface-container-highest shadow-lg hover:translate-y-[-4px] transition-all">
               <stat.icon className={`${stat.color} mb-6`} size={28} />
               <div className="text-3xl font-black">{stat.val}</div>
               <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/40">{stat.label}</div>
            </div>
         ))}
      </div>
    </div>
  );

  const Briefcase = ({ size, className }: { size?: number, className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  );

  return (
    <DashboardLayout title="Espace Personnel">
      <div className="max-w-7xl mx-auto space-y-12 pb-32">
        {role === "eleve" && renderEleveView()}
        {role === "parent" && renderParentView()}
        {role === "pro" && renderProView()}
      </div>
    </DashboardLayout>
  );
}
