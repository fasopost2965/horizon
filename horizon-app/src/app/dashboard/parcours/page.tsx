"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  TrendingUp, 
  Terminal, 
  Grid3X3, 
  Beaker, 
  Users, 
  BookOpen, 
  Brain, 
  Zap, 
  Rocket, 
  CheckCircle2, 
  ChevronRight, 
  Download,
  Printer,
  Lightbulb,
  ArrowRight,
  Music,
  Trees,
  UserCheck,
  GraduationCap
} from "lucide-react";
import { useIntelligenceStore } from "@/store/useIntelligenceStore";
import { useUserStore } from "@/store/useUserStore";
import { useEffect, useState, useMemo } from "react";

export default function MyParcoursPage() {
  const { getScores } = useIntelligenceStore();
  const { user } = useUserStore();
  const [isClient, setIsClient] = useState(false);
  const scores = useMemo(() => getScores(), [getScores]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const intelligenceConfig = [
    { label: "Logico-Mathématique", key: "Logico-Mathématique", icon: Terminal, color: "text-primary", barColor: "bg-primary" },
    { label: "Visuo-Spatiale", key: "Visuo-Spatiale", icon: Grid3X3, color: "text-secondary", barColor: "bg-secondary" },
    { label: "Interpersonnelle", key: "Interpersonnelle", icon: Users, color: "text-blue-500", barColor: "bg-blue-500" },
    { label: "Linguistique", key: "Linguistique", icon: BookOpen, color: "text-slate-400", barColor: "bg-slate-400" },
    { label: "Musicale", key: "Musicale", icon: Music, color: "text-purple-500", barColor: "bg-purple-500" },
    { label: "Kinesthésique", key: "Kinesthésique", icon: TrendingUp, color: "text-orange-500", barColor: "bg-orange-500" },
    { label: "Intrapersonnelle", key: "Intrapersonnelle", icon: UserCheck, color: "text-emerald-500", barColor: "bg-emerald-500" },
    { label: "Naturaliste", key: "Naturaliste", icon: Trees, color: "text-lime-600", barColor: "bg-lime-600" },
  ];

  // Map the 8 intelligences to the Radar
  // Order: Top, TopRight, Right, BottomRight, Bottom, BottomLeft, Left, TopLeft
  const radarOrder: string[] = [
    "Logico-Mathématique", 
    "Visuo-Spatiale", 
    "Interpersonnelle", 
    "Musicale", 
    "Kinesthésique", 
    "Naturaliste", 
    "Linguistique", 
    "Intrapersonnelle"
  ];

  const radarPoints = radarOrder.map((key, i) => {
    const score = scores[key] || 20; // Default min 20 for visual
    const angle = (i * 45 - 90) * (Math.PI / 180);
    const r = (score / 100) * 90;
    return {
      x: 100 + Math.cos(angle) * r,
      y: 100 + Math.sin(angle) * r
    };
  });

  const pointsString = radarPoints.map(p => `${p.x},${p.y}`).join(" ");

  const trajectories = [
    { 
      title: "Génie Logiciel & IA", 
      desc: "Conception de systèmes intelligents et d'architectures de données complexes.", 
      match: scores["Logico-Mathématique"] > 70 ? "98%" : "82%",
      tags: ["STEM", "ALGO", "CODE"],
      icon: Zap,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    { 
      title: "Architecture & Design", 
      desc: "Utilisation de la vision spatiale pour l'urbanisme et l'éco-conception durable.", 
      match: scores["Visuo-Spatiale"] > 70 ? "91%" : "75%",
      tags: ["3D", "ENV", "ART"],
      icon: Grid3X3,
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    { 
      title: "Data Science & Analyse", 
      desc: "Modélisation statistique pour les secteurs de la finance ou de la santé.", 
      match: scores["Logico-Mathématique"] > 60 ? "88%" : "70%",
      tags: ["MATH", "DATA"],
      icon: Beaker,
      color: "text-blue-600",
      bg: "bg-blue-50/50"
    },
  ];

  return (
    <DashboardLayout title="Mon Parcours Horizon">
      <div className="max-w-7xl mx-auto space-y-12 pb-32">
        
        {/* Header Actions */}
        <div className="flex justify-between items-center animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="flex flex-col">
              <h1 className="text-4xl font-black font-plus-jakarta text-on-surface tracking-tight leading-none uppercase">Profil Cognitif : <span className="text-primary italic">{user?.name || "Achraf"}</span></h1>
              <p className="text-sm font-bold text-on-surface-variant/40 mt-2 uppercase tracking-widest">Analyse Certifiée Horizon AI v4.2</p>
           </div>
           <div className="flex items-center gap-4 no-print">
              <button 
                onClick={() => window.print()} 
                className="p-4 bg-white rounded-2xl text-on-surface-variant hover:text-primary hover:shadow-xl transition-all border border-surface-container-highest flex items-center gap-3 font-bold text-xs uppercase tracking-widest"
              >
                 <Printer size={18} /> Imprimer
              </button>
              <button 
                onClick={() => window.print()}
                className="bg-primary text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary-container transition-all flex items-center gap-3"
              >
                 <Download size={18} /> Télécharger Dossier
              </button>
           </div>
        </div>

        {/* Top Insights Hub */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-10">
           <div className="md:col-span-8 bg-white p-12 md:p-16 rounded-[3.5rem] shadow-2xl shadow-surface-dim/5 border border-surface-container-highest animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
                 <div>
                    <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight mb-2">Distribution des Intelligences</h3>
                    <p className="text-sm font-medium text-on-surface-variant/60">Analyse basée sur 8 axes cognitifs fondamentaux</p>
                 </div>
              </div>

              <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                 {/* SVG Radar */}
                 <div className="relative w-80 h-80 flex-shrink-0">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 200 200">
                       <circle cx="100" cy="100" r="90" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" strokeDasharray="4 4" />
                       <circle cx="100" cy="100" r="60" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" strokeDasharray="4 4" />
                       <circle cx="100" cy="100" r="30" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="0.5" strokeDasharray="4 4" />
                       <polygon 
                          points={pointsString} 
                          fill="rgba(0, 90, 194, 0.08)" 
                          stroke="var(--color-primary)" 
                          strokeWidth="4"
                          strokeLinejoin="round"
                          className="transition-all duration-1000"
                       />
                       {radarPoints.map((p, i) => (
                          <circle key={i} cx={p.x} cy={p.y} r="4" fill="white" stroke="var(--color-primary)" strokeWidth="3" />
                       ))}
                    </svg>
                    {/* Labels */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 text-[8px] font-black uppercase text-primary">Logique</div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 text-[8px] font-black uppercase text-secondary">Kinesthésique</div>
                 </div>

                 <div className="flex-1 w-full space-y-6">
                    {intelligenceConfig.slice(0, 4).map((int, i) => (
                       <div key={i} className="space-y-2">
                          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                             <div className="flex items-center gap-2">
                                <int.icon className={int.color} size={14} />
                                <span>{int.label}</span>
                             </div>
                             <span>{scores[int.key] || 0}%</span>
                          </div>
                          <div className="h-2 bg-surface-container-low rounded-full overflow-hidden">
                             <div className={`h-full ${int.barColor} rounded-full transition-all duration-1000`} style={{ width: `${scores[int.key] || 0}%` }}></div>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* AI Insight */}
           <div className="md:col-span-4 bg-on-surface p-12 rounded-[3.5rem] text-white flex flex-col justify-between relative overflow-hidden animate-in fade-in slide-in-from-right-8 duration-700">
              <div className="relative z-10">
                 <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-10 shadow-2xl shadow-primary/20">
                    <Brain className="text-white" size={28} />
                 </div>
                 <h3 className="text-2xl font-black font-plus-jakarta mb-6 leading-tight">Insight de l&apos;IA</h3>
                 <p className="text-sm font-medium text-white/50 italic leading-relaxed border-l-2 border-primary pl-4">
                    &quot;Votre profil montre un équilibre intéressant entre les capacités d&apos;analyse et la vision spatiale. L&apos;IA recommande d&apos;explorer des domaines alliant rigueur logique et conception créative.&quot;
                 </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/5 relative z-10">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Conseil Prioritaire</h4>
                 <p className="text-xs font-bold flex items-center gap-2"><Lightbulb size={12} className="text-primary" /> Consolider vos acquis en modélisation.</p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
           </div>
        </section>

        {/* Trajectories */}
        <section className="space-y-10">
           <h2 className="text-2xl font-black font-plus-jakarta uppercase tracking-tight">Trajectoires Recommandées</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {trajectories.map((tr, i) => (
                 <div key={i} className="bg-white p-10 rounded-[3rem] border border-surface-container-highest shadow-xl shadow-surface-dim/5 hover:scale-[1.02] transition-transform cursor-pointer">
                    <div className={`w-12 h-12 ${tr.bg} ${tr.color} rounded-2xl flex items-center justify-center mb-8`}>
                       <tr.icon size={24} />
                    </div>
                    <div className="flex justify-between items-start mb-4">
                       <h4 className="text-lg font-black font-plus-jakarta">{tr.title}</h4>
                       <span className="text-[10px] font-black text-primary">{tr.match}</span>
                    </div>
                    <p className="text-xs font-medium text-on-surface-variant/70 leading-relaxed mb-8">{tr.desc}</p>
                    <div className="flex flex-wrap gap-2">
                       {tr.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-surface-container-low rounded-full text-[8px] font-black uppercase text-on-surface-variant/40">{tag}</span>
                       ))}
                    </div>
                 </div>
              ))}
           </div>
        </section>

        {/* Print Only Footer */}
        <footer className="hidden print:flex flex-col items-center pt-20 border-t border-surface-container-low mt-20 text-center space-y-4">
           <GraduationCap size={40} className="text-primary" />
           <div className="text-xl font-black uppercase tracking-tighter">Horizon Cognitive Tool</div>
           <p className="text-xs text-on-surface-variant/40 max-w-md">Ce rapport a été généré via l&apos;IA d&apos;Horizon. Il constitue une base de discussion pour l&apos;orientation et ne remplace pas l&apos;avis d&apos;un conseiller professionnel.</p>
           <div className="pt-8 text-[10px] font-black uppercase tracking-widest opacity-20">Document Certifié • ID {Math.random().toString(36).substring(7).toUpperCase()}</div>
        </footer>

      </div>
    </DashboardLayout>
  );
}
