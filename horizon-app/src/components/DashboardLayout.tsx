"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  UserCircle2, 
  ClipboardCheck,
  ChevronDown,
  Settings,
  GraduationCap,
  Sparkles,
  Users,
  Briefcase,
  FileText,
  TrendingUp,
  LogOut
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useEffect, useState } from "react";

type SidebarLink = {
  name: string;
  href: string;
  icon: any;
  roles: string[];
};

const sidebarLinks: SidebarLink[] = [
  { name: "Accueil", href: "/dashboard", icon: LayoutDashboard, roles: ["eleve", "parent", "pro"] },
  { name: "Mon Parcours", href: "/dashboard/parcours", icon: Sparkles, roles: ["eleve"] },
  { name: "Faire le Test", href: "/dashboard/test", icon: ClipboardCheck, roles: ["eleve"] },
  { name: "Exploration Métiers", href: "/dashboard/carrieres", icon: Briefcase, roles: ["eleve", "parent"] },
  { name: "Parcours de l'Enfant", href: "/dashboard/parcours", icon: GraduationCap, roles: ["parent"] },
  { name: "Liste des Élèves", href: "/dashboard/eleves", icon: Users, roles: ["pro"] },
  { name: "Analyses Groupées", href: "/dashboard/analyses", icon: TrendingUp, roles: ["pro"] },
  { name: "Rapports IA", href: "/dashboard/rapports", icon: FileText, roles: ["pro"] },
];

export default function DashboardLayout({
  children,
  title = "Tableau de bord"
}: {
  children: React.ReactNode;
  title?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isLoggedIn } = useUserStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  // Simple protection: if not logged in, redirect to login (simulated)
  if (!isLoggedIn && pathname !== "/connexion") {
    // In a real app we'd redirect, for this demo we'll just show the UI
  }

  const roleLabels = {
    eleve: "Étudiant",
    parent: "Parent d'élève",
    pro: "Conseiller Professionnel"
  };

  const filteredLinks = sidebarLinks.filter(link => user ? link.roles.includes(user.role) : link.roles.includes("eleve"));

  return (
    <div className="min-h-screen bg-surface-container-low font-inter selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* SideNavBar */}
      <nav className="h-screen w-72 fixed left-0 top-0 bg-white z-50 flex flex-col py-8 px-6 border-r border-surface-container-highest shadow-[20px_0_40px_-20px_rgba(0,0,0,0.05)]">
        <div className="mb-12 px-2">
           <Link href="/" className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
                 <GraduationCap size={28} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                 <span className="text-2xl font-black text-on-surface tracking-tighter font-plus-jakarta uppercase leading-none">Horizon</span>
                 <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1">Cognitive Tool</span>
              </div>
           </Link>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar space-y-10">
           <div className="space-y-4">
              <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.25em] px-4">Navigation {user?.role}</span>
              <ul className="space-y-2">
                 {filteredLinks.map((link) => {
                   const Icon = link.icon;
                   const isActive = pathname === link.href;
                   return (
                     <li key={link.href}>
                       <Link
                         href={link.href}
                         className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                           isActive
                             ? "text-primary font-black bg-primary/5 shadow-inner"
                             : "text-on-surface-variant/60 hover:text-primary hover:bg-surface-container-low"
                         }`}
                       >
                         <Icon className={`w-5 h-5 transition-transform duration-500 ${isActive ? "text-primary scale-110" : "text-on-surface-variant/40 group-hover:text-primary group-hover:scale-110"}`} strokeWidth={isActive ? 3 : 2} />
                         <span className="text-[10px] uppercase tracking-widest font-bold">{link.name}</span>
                         {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-lg shadow-primary/40 animate-pulse"></div>}
                       </Link>
                     </li>
                   );
                 })}
              </ul>
           </div>
        </div>

        {/* Footer Sidebar */}
        <div className="mt-auto pt-8 border-t border-surface-container-highest space-y-4">
           <button 
             onClick={() => { logout(); router.push("/connexion"); }}
             className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-on-surface-variant/60 hover:text-red-500 hover:bg-red-50 transition-all duration-300 group"
           >
              <LogOut size={20} className="text-on-surface-variant/40 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
              <span className="text-[10px] font-black uppercase tracking-widest">Déconnexion</span>
           </button>
           
           <div className="p-6 bg-surface-container-low rounded-3xl flex items-center gap-4 border border-surface-container-highest/20 group cursor-pointer hover:bg-white transition-all duration-500 shadow-inner">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-black text-xs shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                 {user?.name.charAt(0) || "U"}
              </div>
              <div className="flex flex-col">
                 <span className="text-xs font-black text-on-surface uppercase tracking-tight">{user?.name || "Utilisateur"}</span>
                 <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">
                    {user ? roleLabels[user.role] : "Session"}
                 </span>
              </div>
              <ChevronDown size={14} className="ml-auto text-on-surface-variant/40 group-hover:translate-y-1 transition-transform" />
           </div>
        </div>
      </nav>

      {/* Main Content Wrapper */}
      <div className="ml-72 flex flex-col min-h-screen">
        <header className="h-20 px-12 flex justify-between items-center bg-white/80 backdrop-blur-3xl sticky top-0 z-40 border-b border-surface-container-highest">
          <div className="flex flex-col">
             <h2 className="text-2xl font-black text-on-surface font-plus-jakarta tracking-tight leading-none uppercase">{title}</h2>
             <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">
                   {user?.organization || "Horizon System v4.2"}
                </span>
             </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="h-8 w-px bg-surface-container-highest"></div>
            <button className="flex items-center gap-3 px-6 py-2.5 bg-on-surface text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-black/20 hover:scale-105 active:scale-95 transition-all">
               Assistance IA
            </button>
          </div>
        </header>

        <div className="p-12 flex-1 relative animate-in fade-in slide-in-from-bottom-8 duration-1000">
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10 opacity-30 pointer-events-none"></div>
           {children}
        </div>
      </div>
    </div>
  );
}
