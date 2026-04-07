"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  ChevronRight, 
  Star, 
  Clock, 
  MapPin,
  TrendingUp,
  Brain,
  Zap,
  Grid3X3,
  Users,
  Terminal
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useState, useEffect } from "react";

const careers = [
  {
    id: "ing-ia",
    title: "Ingénieur Cloud & IA",
    category: "Tech & Science",
    match: 98,
    salary: "45k - 75k€",
    studies: "Bac +5",
    intelligence: "Logico-Mathématique",
    icon: Terminal,
    color: "text-primary",
    bg: "bg-primary/5"
  },
  {
    id: "ux-designer",
    title: "UX/UI Designer",
    category: "Design & Digital",
    match: 92,
    salary: "35k - 60k€",
    studies: "Bac +3/5",
    intelligence: "Visuo-Spatiale",
    icon: Grid3X3,
    color: "text-secondary",
    bg: "bg-secondary/5"
  },
  {
    id: "psychologue",
    title: "Psychologue Clinicien",
    category: "Santé & Social",
    match: 88,
    salary: "30k - 50k€",
    studies: "Bac +5",
    intelligence: "Interpersonnelle",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    id: "architecte-durable",
    title: "Architecte Durable",
    category: "Architecture",
    match: 85,
    salary: "40k - 70k€",
    studies: "Bac +5",
    intelligence: "Visuo-Spatiale",
    icon: Zap,
    color: "text-orange-500",
    bg: "bg-orange-50"
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    category: "Tech & Science",
    match: 95,
    salary: "45k - 80k€",
    studies: "Bac +5",
    intelligence: "Logico-Mathématique",
    icon: Brain,
    color: "text-indigo-500",
    bg: "bg-indigo-50"
  }
];

export default function CareersPage() {
  const { user } = useUserStore();
  const [isClient, setIsClient] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const filteredCareers = careers.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout title="Exploration Métiers">
      <div className="max-w-7xl mx-auto space-y-12 pb-32">
        
        {/* Search & Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="space-y-2">
              <h1 className="text-4xl font-black font-plus-jakarta text-on-surface tracking-tight uppercase leading-none">
                 Bibliothèque <span className="text-primary italic">Professionnelle</span>
              </h1>
              <p className="text-sm font-medium text-on-surface-variant/60">
                 {user?.role === "parent" ? "Explorez les opportunités pour votre enfant." : "Découvrez les métiers qui résonnent avec votre profil."}
              </p>
           </div>
           
           <div className="flex w-full md:w-auto gap-4">
              <div className="relative flex-1 md:w-80">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={18} />
                 <input 
                   type="text" 
                   placeholder="Rechercher un métier..."
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   className="w-full pl-12 pr-6 py-4 bg-white border border-surface-container-highest rounded-2xl text-xs font-bold uppercase tracking-widest outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                 />
              </div>
              <button className="p-4 bg-white border border-surface-container-highest rounded-2xl text-on-surface-variant/60 hover:text-primary transition-all shadow-sm">
                 <Filter size={20} />
              </button>
           </div>
        </div>

        {/* Categories Bar */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
           {["Tous", "Tech & Science", "Design", "Santé", "Business", "Art"].map((cat, i) => (
              <button 
                key={cat} 
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                  i === 0 ? "bg-on-surface text-white border-on-surface" : "bg-white text-on-surface-variant/40 border-surface-container-highest hover:border-primary/30"
                }`}
              >
                {cat}
              </button>
           ))}
        </div>

        {/* Careers Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {filteredCareers.map((career, i) => (
              <Link 
                href={`/dashboard/carrieres/${career.id}`} 
                key={career.id}
                className="group bg-white rounded-[3rem] p-10 border border-surface-container-highest shadow-xl shadow-surface-dim/5 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 relative overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                 <div className="flex justify-between items-start mb-8">
                    <div className={`w-14 h-14 ${career.bg} ${career.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                       <career.icon size={28} />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/5 text-primary rounded-full border border-primary/10">
                       <TrendingUp size={12} />
                       <span className="text-[10px] font-black">{career.match}% Match</span>
                    </div>
                 </div>

                 <div className="space-y-2 mb-8">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">{career.category}</span>
                    <h3 className="text-xl font-black font-plus-jakarta text-on-surface leading-tight tracking-tight group-hover:text-primary transition-colors">{career.title}</h3>
                 </div>

                 <div className="grid grid-cols-2 gap-4 mb-10 pt-6 border-t border-surface-container-low">
                    <div className="flex flex-col gap-1">
                       <span className="text-[8px] font-black uppercase tracking-widest text-on-surface-variant/30">Intelligence Clé</span>
                       <span className="text-[10px] font-bold text-on-surface">{career.intelligence}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                       <span className="text-[8px] font-black uppercase tracking-widest text-on-surface-variant/30">Salaire Moyen</span>
                       <span className="text-[10px] font-bold text-on-surface">{career.salary}</span>
                    </div>
                 </div>

                 <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-4 text-on-surface-variant/40">
                       <div className="flex items-center gap-1.5">
                          <Clock size={12} />
                          <span className="text-[9px] font-bold uppercase">{career.studies}</span>
                       </div>
                    </div>
                    <div className="w-10 h-10 bg-surface-container-low rounded-xl flex items-center justify-center text-on-surface-variant/40 group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                       <ChevronRight size={20} />
                    </div>
                 </div>

                 {/* Hover Glow */}
                 <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
           ))}
        </section>

      </div>
    </DashboardLayout>
  );
}
