"use client";

import Link from "next/link";
import { useUserStore, TEST_ACCOUNTS } from "@/store/useUserStore";
import { useRouter } from "next/navigation";
import { User, Users, GraduationCap, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";

export default function ConnexionPage() {
  const router = useRouter();
  const { login } = useUserStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const handleTestLogin = (role: keyof typeof TEST_ACCOUNTS) => {
    login(TEST_ACCOUNTS[role]);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#c3dafb] to-[#f7d7be] font-sans antialiased p-6">
      <main className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Context */}
        <div className="hidden md:flex flex-col space-y-8 text-on-surface">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                 <GraduationCap size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase font-plus-jakarta">Horizon</span>
           </div>
           <h1 className="text-5xl font-black font-plus-jakarta tracking-tight leading-tight">
              L&apos;orientation <span className="text-primary italic">augmentée</span> par l&apos;IA.
           </h1>
           <p className="text-lg font-medium opacity-60 leading-relaxed">
              Connectez-vous pour explorer votre profil cognitif unique et découvrir les parcours qui vous correspondent vraiment.
           </p>
           <div className="pt-8 space-y-4">
              <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-primary">
                 <ShieldCheck size={20} /> Interface Sécurisée
              </div>
           </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="bg-white/80 backdrop-blur-3xl shadow-2xl rounded-[3rem] overflow-hidden p-10 md:p-14 border border-white/50 animate-in fade-in zoom-in duration-700">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-on-surface mb-3 font-plus-jakarta tracking-tight">
              Bienvenue sur Horizon
            </h2>
            <p className="text-on-surface-variant/60 text-xs font-bold uppercase tracking-widest">
              Accès en mode test disponible ci-dessous
            </p>
          </div>

          {/* Quick Access Grid - USER REQUESTED THIS */}
          <div className="space-y-4 mb-12">
             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 text-center mb-6">Sélectionnez un profil pour tester</p>
             <div className="grid grid-cols-1 gap-4">
                <button 
                  onClick={() => handleTestLogin('eleve')}
                  className="group flex items-center gap-5 p-5 bg-white rounded-3xl border border-surface-container-highest hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 text-left active:scale-[0.98]"
                >
                   <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <GraduationCap size={24} />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-sm font-black text-on-surface uppercase tracking-tight">Accès Élève</span>
                      <span className="text-[10px] font-medium text-on-surface-variant/60">Vue Achraf • Mon Parcours</span>
                   </div>
                </button>

                <button 
                  onClick={() => handleTestLogin('parent')}
                  className="group flex items-center gap-5 p-5 bg-white rounded-3xl border border-surface-container-highest hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300 text-left active:scale-[0.98]"
                >
                   <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Users size={24} />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-sm font-black text-on-surface uppercase tracking-tight">Accès Parent</span>
                      <span className="text-[10px] font-medium text-on-surface-variant/60">Vue Mme Martin • Suivi Élève</span>
                   </div>
                </button>

                <button 
                  onClick={() => handleTestLogin('pro')}
                  className="group flex items-center gap-5 p-5 bg-white rounded-3xl border border-surface-container-highest hover:border-slate-400/30 hover:bg-slate-400/5 transition-all duration-300 text-left active:scale-[0.98]"
                >
                   <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <User size={24} />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-sm font-black text-on-surface uppercase tracking-tight">Accès Professionnel</span>
                      <span className="text-[10px] font-medium text-on-surface-variant/60">Vue Dr. Lucas • Admin & Stats</span>
                   </div>
                </button>
             </div>
          </div>

          <div className="relative mb-12">
             <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-surface-container-highest"></div></div>
             <div className="relative flex justify-center text-[10px] uppercase font-black text-on-surface-variant/20 tracking-widest"><span className="bg-white px-4">Ou via identifiants</span></div>
          </div>

          <form className="space-y-6 opacity-40 pointer-events-none">
            <div className="space-y-4">
              <input 
                className="w-full px-6 py-4 bg-surface-container-low border border-surface-container-highest rounded-2xl placeholder:text-on-surface-variant/30 text-sm outline-none" 
                placeholder="Email professionnel" 
                type="email"
              />
              <input 
                className="w-full px-6 py-4 bg-surface-container-low border border-surface-container-highest rounded-2xl placeholder:text-on-surface-variant/30 text-sm outline-none" 
                placeholder="Mot de passe" 
                type="password"
              />
            </div>
            <button className="w-full bg-on-surface text-white font-black py-5 rounded-2xl text-xs uppercase tracking-[0.2em] shadow-2xl opacity-50" disabled>Se Connecter</button>
          </form>

          {/* Footer Links */}
          <div className="mt-12 text-center">
            <Link className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-primary transition-all" href="/inscription">Pas encore de compte ? S&apos;inscrire</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
