"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  ChevronRight, 
  MoreVertical,
  UserCheck,
  Clock,
  AlertCircle,
  TrendingUp,
  Download,
  Mail,
  Zap,
  Star
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useState, useEffect } from "react";

const students = [
  { id: "1", name: "Achraf Ben", class: "Tale-2", status: "Completed", score: "A+", lastActive: "Il y a 2h" },
  { id: "2", name: "Sophia M.", class: "1ère-4", status: "In Progress", score: "—", lastActive: "Il y a 10m" },
  { id: "3", name: "Lucas D.", class: "Tale-2", status: "Completed", score: "B", lastActive: "Hier" },
  { id: "4", name: "Emma L.", class: "2nde-1", status: "Not Started", score: "—", lastActive: "Jamais" },
  { id: "5", name: "Karim V.", class: "1ère-4", status: "Completed", score: "A", lastActive: "Il y a 3j" },
  { id: "6", name: "Léa P.", class: "Tale-2", status: "Completed", score: "A-", lastActive: "Ce matin" },
];

export default function ElevesListPage() {
  const { user } = useUserStore();
  const [isClient, setIsClient] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  if (user?.role !== "pro") {
    return (
       <DashboardLayout title="Accès Refusé">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
             <AlertCircle size={48} className="text-red-500" />
             <h2 className="text-2xl font-black font-plus-jakarta uppercase">Accès Réservé aux Professionnels</h2>
             <p className="text-on-surface-variant/60 max-w-md">Cette page contient des données confidentielles accessibles uniquement aux conseillers d&apos;orientation.</p>
             <Link href="/dashboard" className="px-8 py-4 bg-on-surface text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95">Retour au Dashboard</Link>
          </div>
       </DashboardLayout>
    );
  }

  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <DashboardLayout title="Gestion des Élèves">
      <div className="max-w-7xl mx-auto space-y-10 pb-32">
        
        {/* Statistics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-in fade-in slide-in-from-top-4 duration-500">
           {[
             { label: "Total Élèves", val: "850", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
             { label: "Tests Finis", val: "642", icon: UserCheck, color: "text-emerald-500", bg: "bg-emerald-50" },
             { label: "En Cours", val: "158", icon: Clock, color: "text-amber-500", bg: "bg-amber-50" },
             { label: "Alertes", val: "3", icon: AlertCircle, color: "text-red-500", bg: "bg-red-50" },
           ].map((stat, i) => (
             <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-surface-container-highest shadow-sm flex items-center gap-6">
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner`}>
                   <stat.icon size={24} />
                </div>
                <div>
                   <div className="text-2xl font-black font-plus-jakarta">{stat.val}</div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">{stat.label}</div>
                </div>
             </div>
           ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={18} />
              <input 
                type="text" 
                placeholder="Rechercher un élève..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-white border border-surface-container-highest rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
              />
           </div>
           <div className="flex gap-4 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center gap-3 px-6 py-4 bg-white border border-surface-container-highest rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-primary transition-all shadow-sm">
                 <Filter size={18} /> Filtrer
              </button>
              <button className="flex-1 md:flex-none flex items-center gap-3 px-8 py-4 bg-on-surface text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all">
                 <Download size={18} /> Exporter .CSV
              </button>
           </div>
        </div>

        {/* Students Table */}
        <section className="bg-white rounded-[3.5rem] border border-surface-container-highest shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-1000">
           <div className="overflow-x-auto no-scrollbar">
              <table className="w-full border-collapse">
                 <thead>
                    <tr className="bg-surface-container-low/50 border-b border-surface-container-highest">
                       <th className="px-10 py-6 text-left text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant/50">Élève</th>
                       <th className="px-10 py-6 text-left text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant/50">Classe</th>
                       <th className="px-10 py-6 text-left text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant/50">Statut Test</th>
                       <th className="px-10 py-6 text-left text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant/50">Score Moyen</th>
                       <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant/50">Actions</th>
                    </tr>
                 </thead>
                 <tbody>
                    {filteredStudents.map((student, i) => (
                       <tr key={student.id} className="group hover:bg-primary/[0.02] border-b border-surface-container-low last:border-0 transition-colors">
                          <td className="px-10 py-6">
                             <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-xs font-black text-on-surface/40 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                   {student.name.charAt(0)}
                                </div>
                                <div className="flex flex-col">
                                   <span className="text-sm font-black text-on-surface tracking-tight leading-none mb-1 group-hover:text-primary transition-colors">{student.name}</span>
                                   <span className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest">{student.lastActive}</span>
                                </div>
                             </div>
                          </td>
                          <td className="px-10 py-6">
                             <span className="text-xs font-black text-on-surface-variant/60 uppercase tracking-widest">{student.class}</span>
                          </td>
                          <td className="px-10 py-6">
                             <div className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${
                                  student.status === "Completed" ? "bg-emerald-500" : 
                                  student.status === "In Progress" ? "bg-amber-500 animate-pulse" : "bg-slate-300"
                                }`}></div>
                                <span className={`text-[10px] font-black uppercase tracking-widest ${
                                  student.status === "Completed" ? "text-emerald-600" : 
                                  student.status === "In Progress" ? "text-amber-600" : "text-on-surface-variant/40"
                                }`}>
                                   {student.status === "Completed" ? "Terminé" : 
                                    student.status === "In Progress" ? "En Cours" : "Non Débuté"}
                                </span>
                             </div>
                          </td>
                          <td className="px-10 py-6">
                             <span className={`text-sm font-black ${
                               student.score === "A+" || student.score === "A" ? "text-primary" : "text-on-surface-variant/40"
                             }`}>
                                {student.score}
                             </span>
                          </td>
                          <td className="px-10 py-6 text-right">
                             <div className="flex items-center justify-end gap-2">
                                <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:text-primary transition-all text-on-surface-variant/30">
                                   <Mail size={16} />
                                </button>
                                <Link 
                                  href="/dashboard/parcours" 
                                  className="flex items-center gap-2 px-5 py-2 bg-surface-container-low text-on-surface font-black text-[9px] uppercase tracking-widest rounded-xl hover:bg-primary hover:text-white transition-all shadow-inner"
                                >
                                   Rapport <ChevronRight size={14} />
                                </Link>
                                <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-surface-container-highest transition-all text-on-surface-variant/30 rotate-90">
                                   <MoreVertical size={16} />
                                </button>
                             </div>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
           
           {/* Pagination Simulation */}
           <div className="px-10 py-8 bg-surface-container-low/20 border-t border-surface-container-low flex justify-between items-center text-[9px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">
              <div>Affichage de 6 sur 850 élèves</div>
              <div className="flex gap-2">
                 {[1, 2, 3, "...", 20].map((p, i) => (
                    <button key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center border ${i === 0 ? "bg-on-surface text-white border-on-surface" : "bg-white border-surface-container-highest"}`}>
                       {p}
                    </button>
                 ))}
              </div>
           </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

const Users = ({ size, className }: { size?: number, className?: string }) => (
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
);
