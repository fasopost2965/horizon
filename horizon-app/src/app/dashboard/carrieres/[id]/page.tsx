"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Euro, 
  CheckCircle2, 
  ChevronRight,
  Zap,
  TrendingUp,
  Brain,
  Lightbulb,
  GraduationCap
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useState, useEffect } from "react";

const careerDetails = {
    "ing-ia": {
        title: "Ingénieur Cloud & IA",
        fullDesc: "L'architecte des systèmes de demain. Vous concevez des infrastructures capables d'héberger et d'entraîner des modèles d'intelligence artificielle à l'échelle mondiale.",
        missions: ["Déploiement d'architectures scalables", "Optimisation de modèles ML", "Sécurité des données cloud"],
        skills: ["Python", "AWS/GCP/Azure", "Docker & Kubernetes"],
        education: "Master en Informatique ou Diplôme d'Ingénieur",
        salary: "45k - 80k€ / an",
        market: "Très Elevé",
        matches: ["Logico-Mathématique", "Visuo-Spatiale"]
    },
    "ux-designer": {
        title: "UX/UI Designer",
        fullDesc: "Le garant de l'expérience utilisateur. Vous réconciliez les besoins humains avec les contraintes techniques pour créer des interfaces fluides et captivantes.",
        missions: ["User Research", "Wireframing & Prototypage", "Design System"],
        skills: ["Figma", "Design Thinking", "Psychologie Cognitive"],
        education: "Bac +3 à Bac +5 en Design ou Multimédia",
        salary: "35k - 65k€ / an",
        market: "Elevé",
        matches: ["Visuo-Spatiale", "Interpersonnelle"]
    }
};

export default function CareerDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useUserStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const careerId = id as keyof typeof careerDetails;
  const career = careerDetails[careerId] || careerDetails["ing-ia"];

  return (
    <DashboardLayout title="Détail du Métier">
      <div className="max-w-6xl mx-auto space-y-12 pb-32">
        
        {/* Navigation & Header */}
        <div className="space-y-12 animate-in fade-in slide-in-from-top-4 duration-500">
           <button onClick={() => router.back()} className="flex items-center gap-3 px-6 py-3 bg-white border border-surface-container-highest rounded-2xl text-[10px] uppercase font-black tracking-widest hover:text-primary hover:shadow-xl transition-all">
              <ArrowLeft size={16} /> Retour à la bibliothèque
           </button>
           
           <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              <div className="space-y-6 flex-1">
                 <div className="flex items-center gap-4">
                    <span className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">Horizon Insight</span>
                    {user?.role === "eleve" && <div className="flex items-center gap-2 text-green-600 font-black text-[10px] uppercase tracking-widest"><TrendingUp size={14} /> 98% Match Profil</div>}
                 </div>
                 <h1 className="text-5xl md:text-7xl font-black font-plus-jakarta text-on-surface tracking-tighter leading-none">{career.title}</h1>
                 <p className="text-lg font-medium text-on-surface-variant/60 leading-relaxed max-w-3xl">
                    {career.fullDesc}
                 </p>
              </div>
              <div className="bg-white p-10 rounded-[3rem] border border-surface-container-highest shadow-2xl shadow-surface-dim/5 w-full md:w-80 space-y-8">
                 <div className="flex justify-between items-center text-on-surface-variant/40">
                    <span className="text-[10px] font-black uppercase tracking-widest">Salaire</span>
                    <Euro size={18} />
                 </div>
                 <div className="text-3xl font-black font-plus-jakarta tracking-tight">{career.salary}</div>
                 <div className="pt-6 border-t border-surface-container-low space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold">
                       <span className="text-on-surface-variant/60">Marché</span>
                       <span className="text-green-600">{career.market}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold">
                       <span className="text-on-surface-variant/60">Études</span>
                       <span>{career.education}</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Content Tabs Simulation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           {/* Detailed Missions */}
           <div className="lg:col-span-8 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="bg-white rounded-[3.5rem] p-12 md:p-16 border border-surface-container-highest shadow-lg space-y-12">
                 <h2 className="text-3xl font-black font-plus-jakarta tracking-tight leading-none uppercase">Missions <span className="text-primary">Quotidiennes</span></h2>
                 <div className="space-y-8">
                    {career.missions.map((mission, i) => (
                       <div key={i} className="flex gap-6 items-start group">
                          <div className="w-10 h-10 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform flex-shrink-0 mt-1">
                             <CheckCircle2 size={24} />
                          </div>
                          <p className="text-lg font-bold text-on-surface leading-tight pt-2">{mission}</p>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="bg-on-surface rounded-[3.5rem] p-12 md:p-16 text-white overflow-hidden relative group">
                 <div className="relative z-10 space-y-8">
                    <h2 className="text-2xl font-black font-plus-jakarta uppercase tracking-tight">Compétences Durables</h2>
                    <div className="flex flex-wrap gap-4">
                       {career.skills.map(skill => (
                          <span key={skill} className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest">{skill}</span>
                       ))}
                    </div>
                 </div>
                 <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-0"></div>
              </div>
           </div>

           {/* Advisor Sidebar */}
           <div className="lg:col-span-4 space-y-10 animate-in fade-in slide-in-from-right-8 duration-700">
              <div className="bg-surface-container-low rounded-[3rem] p-10 space-y-10 border border-surface-container-highest/30">
                 <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-on-surface shadow-xl">
                       <Brain className="text-primary" size={28} />
                    </div>
                    <div className="text-left">
                       <h3 className="text-lg font-black font-plus-jakarta text-on-surface tracking-tight uppercase leading-none">Conseil IA</h3>
                       <p className="text-[9px] font-black text-primary uppercase tracking-widest mt-2">Horizon Cognitive Advisor</p>
                    </div>
                 </div>
                 <p className="text-xs font-medium text-on-surface-variant/60 leading-relaxed italic border-l-2 border-primary pl-4">
                    &quot;Étant donné vos scores élevés en intelligence logico-mathématique, ce métier vous permettra d&apos;utiliser vos capacités d&apos;abstraction tout au long de votre carrière.&quot;
                 </p>
                 <button className="w-full py-5 bg-on-surface text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.25em] shadow-2xl hover:bg-primary transition-all active:scale-95">
                    Planifier un Mentorat
                 </button>
              </div>

              <div className="p-10 border border-surface-container-highest rounded-[3rem] space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Filières Connectées</h4>
                 <div className="space-y-3">
                    {["Génie Logiciel", "Mathématiques Appliquées"].map(fil => (
                       <div key={fil} className="p-4 bg-white border border-surface-container-highest rounded-2xl flex items-center justify-between group cursor-pointer hover:border-primary/20 transition-all">
                          <span className="text-xs font-bold">{fil}</span>
                          <ChevronRight size={14} className="text-on-surface-variant/40 group-hover:text-primary transition-all" />
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

      </div>
    </DashboardLayout>
  );
}
