"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Search,
  ArrowRight,
  Mail,
  FileText,
  Brain,
  Compass,
  BarChart3,
  Terminal,
  Clock
} from "lucide-react";

export default function TeacherDashboard() {
  return (
    <DashboardLayout title="Tableau de bord enseignant">
      {/* Welcome Section */}
      <header className="mb-12 animate-in fade-in slide-in-from-left-4 duration-500">
        <h1 className="text-5xl font-extrabold text-on-surface tracking-tight mb-2 font-plus-jakarta">Bonjour, ACHRAF!</h1>
        <p className="text-on-surface-variant font-medium text-lg">Voici un aperçu de vos activités pédagogiques aujourd&apos;hui.</p>
      </header>

      {/* Top-Level Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        {[
          { label: "Mes classes", value: "3", icon: Users, color: "text-primary", border: "border-primary" },
          { label: "Tests complétés", value: "85%", icon: CheckCircle2, color: "text-secondary", border: "border-secondary" },
          { label: "À faire", value: "3", icon: AlertCircle, color: "text-tertiary", border: "border-tertiary" },
        ].map((stat, i) => (
          <div key={i} className={`bg-surface-container-lowest p-8 rounded-3xl shadow-xl shadow-surface-dim/5 flex flex-col justify-between border-t-8 ${stat.border}`}>
            <stat.icon className={`${stat.color} mb-6 w-10 h-10`} />
            <div>
              <p className="text-on-surface-variant text-xs font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <p className="text-6xl font-black text-on-surface tracking-tighter leading-none font-plus-jakarta">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytics Section */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
        <div className="lg:col-span-3 bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-2xl font-black text-on-surface mb-1 font-plus-jakarta">Aperçu des classes</h2>
              <p className="text-on-surface-variant text-sm font-medium">Progression temporelle des tests (Septembre - Avril)</p>
            </div>
            <button className="text-primary text-sm font-black flex items-center gap-1 hover:gap-2 transition-all">
              Détails <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {/* Mockup Bar Chart */}
          <div className="relative h-64 w-full flex items-end justify-between gap-3 px-2">
            {[40, 55, 45, 60, 75, 65, 80, 95].map((val, i) => (
              <div key={i} className="flex-1 bg-primary/10 rounded-t-2xl relative group transition-all duration-500 hover:bg-primary" style={{ height: `${val}%` }}>
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all bg-on-surface text-white text-[10px] font-black px-2.5 py-1.5 rounded-lg shadow-xl translate-y-2 group-hover:translate-y-0">
                  {val}%
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 text-[10px] text-on-surface-variant font-black tracking-widest uppercase">
            {["Sept", "Oct", "Nov", "Dec", "Jan", "Fev", "Mar", "Avr"].map(m => <span key={m}>{m}</span>)}
          </div>
        </div>

        <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest flex flex-col">
          <h3 className="text-xl font-black text-on-surface mb-8 font-plus-jakarta">Distribution des intelligences</h3>
          <div className="flex-grow flex items-center justify-center relative py-6">
             <div className="relative w-48 h-48 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-[20px] border-primary/20"></div>
                <div className="absolute inset-0 rounded-full border-[20px] border-t-primary border-r-secondary border-b-tertiary border-l-primary/40 rotate-45 shadow-inner"></div>
                <div className="text-center">
                  <p className="text-4xl font-black text-on-surface font-plus-jakarta tracking-tighter">120</p>
                  <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest">Élèves total</p>
                </div>
             </div>
          </div>
          <div className="space-y-4 mt-8">
            {[
              { label: "Verbale-linguistique", val: "45%", color: "bg-primary" },
              { label: "Logique-mathématique", val: "30%", color: "bg-secondary" },
              { label: "Autres", val: "25%", color: "bg-tertiary" },
            ].map((dist) => (
              <div key={dist.label} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${dist.color} group-hover:scale-125 transition-transform`}></span>
                  <span className="text-sm font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">{dist.label}</span>
                </div>
                <span className="text-sm font-black text-on-surface">{dist.val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Detail Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-surface-container-highest">
          <h3 className="text-xl font-black text-on-surface mb-8 font-plus-jakarta">Tâches à venir</h3>
          <div className="space-y-4">
            {[
              { title: "Evaluations trimestrielles", sub: "Deadline: Dans 2 jours", type: "URGENT", color: "text-tertiary", bg: "bg-tertiary/10" },
              { title: "Conseil de classe", sub: "Prévu le 15 Mai, 14:00", type: "PLANIFIÉ", color: "text-secondary", bg: "bg-secondary/10" },
            ].map((task, i) => (
              <div key={i} className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm flex items-center justify-between border border-surface-container-highest hover:shadow-lg transition-all group">
                <div className="flex items-center gap-5">
                  <div className={`${task.bg} ${task.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-on-surface text-sm">{task.title}</h4>
                    <p className="text-xs font-bold text-on-surface-variant/60">{task.sub}</p>
                  </div>
                </div>
                <span className={`${task.bg} ${task.color} text-[10px] font-black px-4 py-1.5 rounded-full tracking-widest`}>{task.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-surface-container-highest">
          <h3 className="text-xl font-black text-on-surface mb-8 font-plus-jakarta">Élèves nécessitant attention</h3>
          <div className="space-y-4">
            {[
              { name: "Sophie Martin", sub: "Baisse de participation (Test -15%)", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzM763I-oLC63t2zJ87dd6uodyif9ZdTG-Lbfvjd_ortHR-tn6cXhNuGoyhSEc4ufFnfB2ZtrYUzO0cCAEqr7o6QtqzIdUItzNtBAACVulsyFoEbAE7v5SFmmxGrqMzj7WZuTCgkSnmagDTvUFapd6M_O6vqHjnU2ldsDLgKc95yAnz8CuTW9UU_Hya_YHqin5ZdWc58pkZTbqTdCqGEZssJeVEaEUzSjkS4z4YNF2gggzZGr4ffOQHKoT0_oap_YKFmFulTlarQ" },
              { name: "Lucas Bernard", sub: "Difficultés en mathématiques", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANXV1828_dPUp3Bk03mTthAtDPpOm3EAsaI9tsdmqu9nB_JWuK2j5Az6AMQvpJCErCMQLv_K5Ml4K9rGS_xxLWqp3pom7B26hWepxNOl1hjkPXt8M47G7sTJnsxqmTK9h3lpzU3o-xS6oitB0UPgPN-ant37S7MhEgjRXF6KP8_cZ76KaE8bCTPS3KCdM1XOVrrhRQadtwt9hQovhAiGOYD6VcFJKDZtw40WTorV9HeBgzA0nlDZkNRCFaAjw705w7Kk717TDgvA" },
            ].map((student, i) => (
              <div key={i} className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-highest flex items-center gap-5 group hover:shadow-lg transition-all">
                <div className="relative w-12 h-12 shrink-0">
                  <Image src={student.img} alt={student.name} fill className="rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-black text-on-surface text-sm">{student.name}</h4>
                  <p className="text-xs font-bold text-on-surface-variant/60">{student.sub}</p>
                </div>
                <button className="bg-surface-container-low p-3 rounded-xl hover:bg-primary hover:text-white text-primary transition-all active:scale-90">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Action Banner */}
      <section className="bg-gradient-to-br from-primary to-primary-container rounded-[3rem] p-12 relative overflow-hidden group shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
        <div className="relative z-10">
          <h2 className="text-white text-3xl font-black mb-10 font-plus-jakarta tracking-tight">Outils pédagogiques</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FileText, title: "Fiches pédagogiques", desc: "Accédez à plus de 500 ressources éditables." },
              { icon: Brain, title: "Activités par intelligence", desc: "Exercices personnalisés selon les profils." },
              { icon: Compass, title: "Ressources d'orientation", desc: "Accompagnez vos élèves vers leur futur." },
              { icon: BarChart3, title: "Modèles de rapport", desc: "Générez des bilans détaillés en un clic." },
            ].map((tool, i) => (
              <a key={i} className="bg-surface-container-lowest rounded-2xl p-6 hover:scale-105 transition-all shadow-xl group/card cursor-pointer border border-transparent hover:border-white/20" href="#">
                <tool.icon className="text-primary w-10 h-10 mb-6 group-hover/card:scale-110 transition-transform" />
                <h4 className="font-black text-on-surface text-sm mb-2 font-plus-jakarta">{tool.title}</h4>
                <p className="text-[11px] font-bold text-on-surface-variant leading-relaxed opacity-60">{tool.desc}</p>
              </a>
            ))}
          </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl transition-transform group-hover:scale-110 duration-700"></div>
      </section>
    </DashboardLayout>
  );
}
