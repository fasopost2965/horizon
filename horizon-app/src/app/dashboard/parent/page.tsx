"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  Eye, 
  Calendar, 
  Star, 
  MessageSquare, 
  BookOpen, 
  Compass, 
  Sparkles,
  ChevronRight,
  Download,
  Info
} from "lucide-react";

const academicLevels = [
  { subject: "Mathématiques", score: 18, total: 20, color: "bg-primary" },
  { subject: "Physique-Chimie", score: 16.5, total: 20, color: "bg-primary" },
  { subject: "Français & Littérature", score: 14, total: 20, color: "bg-secondary" },
];

const observations = [
  { teacher: "Mme Martin", time: "Hier, 14:30", text: "Emma a montré une excellente participation lors du débat sur la biodiversité. Son esprit critique est un atout...", border: "border-primary" },
  { teacher: "M. Bernard", time: "05 Octobre", text: "Travail rigoureux en laboratoire. Attention toutefois à la rédaction des synthèses finales...", border: "border-surface-container-highest" },
];

const events = [
  { date: "12", month: "OCT", title: "Réunion parents-enseignants", sub: "18:00 • Salle de conférence A", color: "bg-primary-fixed text-on-primary-fixed" },
  { date: "15", month: "OCT", title: "Atelier orientation", sub: "09:00 • Bibliothèque", color: "bg-secondary-fixed text-on-secondary-fixed" },
  { date: "30", month: "OCT", title: "Bulletin trimestriel", sub: "Disponible sur le portail", color: "bg-surface-container-high text-on-surface", icon: Download },
];

export default function ParentDashboard() {
  return (
    <DashboardLayout title="Tableau de bord parent">
      <div className="max-w-7xl mx-auto pb-20">
        {/* Welcome Section */}
        <header className="mb-10 animate-in fade-in slide-in-from-left-4 duration-500">
          <h1 className="text-4xl font-extrabold text-on-surface tracking-tight font-plus-jakarta">Bonjour, ACHRAF!</h1>
          <p className="text-on-surface-variant mt-1 font-medium text-lg">Voici un aperçu de la progression académique de vos enfants aujourd&apos;hui.</p>
        </header>

        {/* Bento Grid Section */}
        <div className="grid grid-cols-12 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          {/* Child Profile Card */}
          <div className="col-span-12 lg:col-span-7 bg-surface-container-lowest rounded-3xl p-8 shadow-xl shadow-surface-dim/5 border border-surface-container-highest transition-all hover:shadow-2xl hover:border-primary/20 group">
            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center gap-6">
                <div className="relative w-24 h-24">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCp0tUR-oB3s7VYFRf8wQBJCO-MhL_ebUWhXHPVxRvJHFXB1l67rWwDhZbRbhPPhuE26SOrlZBIuj7hl06QYYKvvoDNehsvZVbKE5yFGewfHBg_eN96jzm6Y4A02J6PmEwpG7c7G4HOZ1RmRtjdgvMlQ752xvzgI1tbnGEYP7M9mwjGhP0-KEq9KTCW7dLIvWjL5cl3iRdXkxpMIhhwSwrrgi2yP61zO3N9wjLw__7Z7udNcwAcQTjGKH7dbfjLg1rTRUwCnlsuGg" 
                    alt="Emma Dupont" 
                    fill 
                    className="rounded-full object-cover border-4 border-primary/10 group-hover:scale-110 transition-transform duration-700" 
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-black font-plus-jakarta text-on-surface">Profil de Emma Dupont</h3>
                  <p className="text-on-surface-variant font-bold text-sm tracking-tight opacity-70">Classe: Terminale S2 • École Horizon</p>
                </div>
              </div>
              <span className="bg-secondary/10 text-secondary text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-secondary/20">Top 5%</span>
            </div>

            <div className="space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-60 flex items-center gap-2">
                <BarChart3 className="w-3 h-3" /> Niveaux Académiques
              </h4>
              <div className="space-y-6">
                {academicLevels.map((level) => (
                  <div key={level.subject} className="space-y-2.5 group/level cursor-pointer">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-on-surface-variant group-hover/level:text-on-surface transition-colors">{level.subject}</span>
                      <span className={`text-lg font-black ${level.color.replace('bg-', 'text-')}`}>{level.score}/{level.total}</span>
                    </div>
                    <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full ${level.color} rounded-full transition-all duration-1000 ease-out shadow-lg shadow-primary/20`} 
                        style={{ width: `${(level.score / level.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Teacher Observations */}
          <div className="col-span-12 lg:col-span-5 bg-surface-container-low rounded-3xl p-8 flex flex-col border border-surface-container-highest shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <Eye className="text-primary w-6 h-6" />
              <h3 className="text-xl font-black font-plus-jakarta text-on-surface">Observations des enseignants</h3>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto max-h-[400px] pr-2 mb-8 custom-scrollbar">
              {observations.map((obs, i) => (
                <div key={i} className={`bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-l-8 ${obs.border} hover:shadow-xl transition-all group cursor-default`}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-black text-on-surface uppercase tracking-wider">{obs.teacher}</span>
                    <span className="text-[10px] font-bold text-on-surface-variant/40">{obs.time}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant font-medium leading-relaxed group-hover:text-on-surface transition-colors">
                    {obs.text}
                  </p>
                </div>
              ))}
            </div>
            <button className="w-full py-4 bg-white border-2 border-primary/10 text-primary font-black text-sm rounded-2xl hover:bg-primary hover:text-white transition-all shadow-lg active:scale-95">
              Voir toutes les observations
            </button>
          </div>
        </div>

        {/* Middle Section: Events & Resources */}
        <div className="grid grid-cols-12 gap-10 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          {/* Événements à venir */}
          <div className="col-span-12 md:col-span-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black font-plus-jakarta text-on-surface">Événements à venir</h3>
              <Calendar className="text-on-surface-variant/20 w-8 h-8" />
            </div>
            <div className="space-y-5">
              {events.map((event, i) => (
                <div key={i} className="flex gap-6 items-center group cursor-pointer p-2 rounded-2xl hover:bg-surface-container-low transition-all">
                  <div className={`w-16 h-16 shrink-0 rounded-2xl flex flex-col items-center justify-center font-black shadow-lg ${event.color} group-hover:scale-110 transition-transform`}>
                    <span className="text-[10px] opacity-60 tracking-widest">{event.month}</span>
                    <span className="text-2xl leading-none">{event.date}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-on-surface group-hover:text-primary transition-colors font-plus-jakarta">{event.title}</h4>
                    <p className="text-xs font-bold text-on-surface-variant/60 tracking-tight">{event.sub}</p>
                  </div>
                  {event.icon ? <event.icon className="w-5 h-5 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" /> : <ChevronRight className="w-5 h-5 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />}
                </div>
              ))}
            </div>
          </div>

          {/* Ressources pour parents */}
          <div className="col-span-12 md:col-span-6">
            <h3 className="text-2xl font-black font-plus-jakarta text-on-surface mb-8">Ressources pour parents</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { icon: Sparkles, title: "Guide des intelligences", desc: "Découvrez comment accompagner le style d'apprentissage de votre enfant.", color: "text-secondary", bg: "bg-secondary/10" },
                { icon: Compass, title: "Le parcours d'orientation", desc: "Les étapes clés pour les choix de spécialités et d'études supérieures.", color: "text-primary", bg: "bg-primary/10" },
                { icon: BookOpen, title: "Soutenir les apprentissages", desc: "Techniques de mémorisation et de gestion du temps.", color: "text-tertiary", bg: "bg-tertiary/10", large: true },
              ].map((res, i) => (
                <div key={i} className={`bg-surface-container-low p-6 rounded-3xl shadow-sm border border-surface-container-highest hover:translate-y-[-8px] hover:shadow-xl transition-all cursor-pointer group ${res.large ? "sm:col-span-2 flex items-center gap-6" : ""}`}>
                  <div className={`shrink-0 w-12 h-12 ${res.bg} ${res.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <res.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-sm mb-2 font-plus-jakarta text-on-surface">{res.title}</h4>
                    <p className="text-[11px] font-bold text-on-surface-variant leading-relaxed opacity-60">{res.desc}</p>
                  </div>
                  {res.large && <ChevronRight className="w-6 h-6 text-on-surface-variant group-hover:translate-x-1 transition-transform" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Action Banner */}
        <div className="fixed bottom-8 left-64 right-6 p-4 z-40 pointer-events-none">
          <div className="max-w-7xl mx-auto flex justify-end">
            <div className="pointer-events-auto bg-gradient-to-r from-primary to-primary-container rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 max-w-2xl border-2 border-white/20 relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_20%_30%,#ffffff_0%,transparent_50%)]"></div>
              <div className="flex items-center gap-6 relative z-10 text-white">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-black font-plus-jakarta text-white">Équipe éducative</h4>
                  <p className="text-blue-100 text-sm font-bold opacity-80">Une question ? Nos enseignants sont à votre écoute.</p>
                </div>
              </div>
              <button className="bg-white text-primary px-8 py-4 rounded-2xl font-black text-sm shadow-xl hover:scale-105 active:scale-95 transition-all relative z-10 font-plus-jakarta uppercase tracking-widest">
                Contacter
              </button>
              <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
                <Sparkles size={160} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function BarChart3(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  )
}
