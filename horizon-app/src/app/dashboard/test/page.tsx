"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Brain, 
  ArrowLeft, 
  ArrowRight, 
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { useState, useEffect } from "react";
import { useIntelligenceStore, QUESTIONS } from "@/store/useIntelligenceStore";
import { useRouter } from "next/navigation";

export default function TestPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { responses, setResponse } = useIntelligenceStore();

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);
  const selectedValue = responses[currentQuestion.id] || 0;

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.push("/dashboard/parcours");
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const options = [
    { label: "Pas du tout", val: 1 },
    { label: "Rarement", val: 2 },
    { label: "Parfois", val: 3 },
    { label: "Souvent", val: 4 },
    { label: "Tout à fait", val: 5 }
  ];

  return (
    <DashboardLayout title="Évaluation Cognitive">
      <main className="max-w-5xl mx-auto space-y-12 pb-32">
        
        {/* Progress Header */}
        <section className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="flex justify-between items-end">
              <div className="space-y-1">
                 <h1 className="text-3xl font-black font-plus-jakarta text-on-surface uppercase tracking-tight">Analyse <span className="text-primary italic">Personnalisée</span></h1>
                 <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.3em]">Question {currentIndex + 1} sur {QUESTIONS.length}</p>
              </div>
              <div className="text-right">
                 <span className="text-2xl font-black font-plus-jakarta text-primary">{progress}%</span>
                 <p className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest">Complété</p>
              </div>
           </div>
           <div className="h-3 bg-white rounded-full overflow-hidden border border-surface-container-highest shadow-inner">
              <div 
                 className="h-full bg-primary rounded-full transition-all duration-700 ease-out shadow-lg shadow-primary/20" 
                 style={{ width: `${progress}%` }}
              ></div>
           </div>
        </section>

        {/* Question Card */}
        <section className="bg-white rounded-[3.5rem] p-12 md:p-20 shadow-2xl shadow-surface-dim/5 border border-surface-container-highest relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700">
           {/* Background Decoration */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-1000"></div>
           
           <div className="relative z-10 space-y-12">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center animate-pulse">
                    <Sparkles size={24} />
                 </div>
                 <span className="px-4 py-1.5 bg-surface-container-low text-on-surface-variant/60 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-surface-container-highest">
                    Intelligence {currentQuestion.type}
                 </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black font-plus-jakarta text-on-surface leading-tight tracking-tight">
                 &ldquo;{currentQuestion.text}&rdquo;
              </h2>

              <div className="space-y-8">
                 <p className="text-[10px] font-black text-on-surface-variant/40 text-center uppercase tracking-[0.4em]">Choisissez votre niveau d&apos;affinité</p>
                 <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {options.map((opt) => {
                       const isActive = selectedValue === opt.val;
                       return (
                          <button 
                             key={opt.val}
                             onClick={() => setResponse(currentQuestion.id, opt.val)}
                             className={`group/choice flex flex-col items-center gap-4 p-8 rounded-[2.5rem] transition-all duration-500 border ${
                                isActive 
                                   ? "bg-primary text-white border-primary shadow-2xl shadow-primary/30 scale-105 active:scale-95" 
                                   : "bg-white border-surface-container-highest hover:border-primary/30 hover:bg-primary/5"
                             }`}
                          >
                             <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                                isActive ? "border-white bg-white/20" : "border-surface-container-highest group-hover/choice:border-primary/50"
                             }`}>
                                <div className={`w-4 h-4 rounded-full transition-all duration-500 ${isActive ? "bg-white scale-100" : "bg-primary scale-0 opacity-0 group-hover/choice:scale-100 group-hover/choice:opacity-20"}`}></div>
                             </div>
                             <span className={`text-[10px] font-black uppercase tracking-widest text-center leading-tight transition-colors ${isActive ? "text-white" : "text-on-surface-variant/60 group-hover/choice:text-primary"}`}>
                                {opt.label}
                             </span>
                          </button>
                       );
                    })}
                 </div>
              </div>
           </div>
        </section>

        {/* Navigation Controls */}
        <section className="flex justify-between items-center px-4 animate-in fade-in duration-1000 delay-300">
           <button 
              disabled={currentIndex === 0}
              onClick={handlePrevious}
              className={`flex items-center gap-3 px-8 py-5 rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${
                 currentIndex === 0 
                    ? "opacity-0 pointer-events-none" 
                    : "text-on-surface-variant/60 hover:text-primary hover:bg-white hover:shadow-xl active:scale-95"
              }`}
           >
              <ArrowLeft size={18} /> Précédent
           </button>
           
           <button 
              onClick={handleNext}
              disabled={selectedValue === 0}
              className={`flex items-center gap-4 px-12 py-5 rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-2xl group ${
                 selectedValue === 0
                    ? "bg-surface-container-high text-on-surface-variant/40 cursor-not-allowed opacity-50"
                    : "bg-on-surface text-white hover:bg-primary hover:shadow-primary/30 active:scale-95"
              }`}
           >
              {currentIndex === QUESTIONS.length - 1 ? (
                 <>Terminer le Test <CheckCircle2 size={18} /></>
              ) : (
                 <>Suivant <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></>
              )}
           </button>
        </section>

        {/* Support Banner */}
        <section className="bg-surface-container-high rounded-[3rem] p-10 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden group">
           <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-on-surface shadow-xl group-hover:scale-110 transition-transform">
                 <HelpCircle size={28} />
              </div>
              <div className="text-left">
                 <h4 className="text-lg font-black font-plus-jakarta text-on-surface tracking-tight leading-none uppercase">Besoin d&apos;assistance ?</h4>
                 <p className="text-xs font-medium text-on-surface-variant/60 mt-2">Cliquez sur &quot;Assistance IA&quot; dans la barre supérieure pour obtenir de l&apos;aide.</p>
              </div>
           </div>
           <div className="flex gap-4 relative z-10">
              <div className="px-4 py-2 bg-on-surface/5 rounded-full flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 <span className="text-[9px] font-black uppercase tracking-widest text-on-surface/40">Serveur IA en ligne</span>
              </div>
           </div>
           {/* Abstract Circle */}
           <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-0"></div>
        </section>

      </main>
    </DashboardLayout>
  );
}
