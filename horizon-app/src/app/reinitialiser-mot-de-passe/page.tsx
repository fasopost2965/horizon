"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowRight, ArrowLeft } from "lucide-react";

export default function PasswordResetPage() {
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col relative overflow-hidden font-inter selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(at_0%_0%,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
         <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(at_100%_0%,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full p-8 flex justify-between items-center z-50">
         <Link href="/" className="text-3xl font-black text-primary font-plus-jakarta tracking-tighter hover:scale-105 transition-transform">
            Horizon
         </Link>
         <Link href="/connexion" className="text-sm font-black text-on-surface-variant/60 uppercase tracking-widest hover:text-primary transition-colors">
            Retour à la connexion
         </Link>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-6 relative z-10">
         <div className="max-w-md w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Cognitive Gallery Layering */}
            <div className="relative">
               {/* Decorative Back Layer */}
               <div className="absolute -top-4 -right-4 w-full h-full bg-surface-container-high rounded-[2.5rem] -z-10 opacity-30 rotate-2"></div>
               
               {/* Main Card */}
               <div className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-surface-dim/10 border border-surface-container-highest">
                  <div className="flex flex-col items-center text-center mb-10">
                     <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 shadow-inner group transition-all duration-500 hover:rotate-12">
                        <Lock className="text-primary group-hover:scale-110 transition-transform" size={28} strokeWidth={2.5} />
                     </div>
                     <h1 className="text-3xl font-black text-on-surface font-plus-jakarta tracking-tight mb-4">
                        Réinitialiser votre mot de passe
                     </h1>
                     <p className="text-sm font-medium text-on-surface-variant/60 leading-relaxed max-w-[280px] italic">
                        Horizon sécurise vos données avec des protocoles d&apos;intelligence artificielle de pointe.
                     </p>
                  </div>

                  <form className="space-y-8">
                     <div className="space-y-4">
                        <label className="block text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] ml-2" htmlFor="email">
                           Adresse Email
                        </label>
                        <div className="relative group">
                           <input 
                             type="email" 
                             id="email" 
                             required 
                             placeholder="nom@exemple.com"
                             className="w-full px-8 py-5 bg-surface-container-low border-2 border-transparent rounded-2xl text-on-surface font-bold focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all outline-none placeholder:text-on-surface-variant/20"
                           />
                        </div>
                     </div>

                     <button className="w-full bg-primary py-5 rounded-2xl text-white font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:bg-primary-container hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group">
                        <span>Envoyer le lien</span>
                        <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                     </button>
                  </form>

                  <div className="mt-12 pt-10 border-t border-surface-container-low">
                     <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.15em] text-center leading-loose italic">
                        Saisissez l&apos;adresse e-mail associée à votre compte et nous vous enverrons un lien automatique de réinitialisation.
                     </p>
                  </div>
               </div>
            </div>

            {/* Bottom Link */}
            <div className="mt-12 text-center">
               <Link href="/connexion" className="inline-flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-[0.2em] hover:text-primary-container transition-all group">
                  <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                  <span>Retour à la connexion</span>
               </Link>
            </div>
         </div>
      </main>

      {/* Artistic Decoration */}
      <footer className="py-12 px-8 flex justify-center opacity-10 grayscale pointer-events-none">
         <div className="flex gap-12 items-center">
            <div className="h-px w-16 bg-on-surface"></div>
            <div className="text-[10px] font-black tracking-[0.4em] uppercase text-on-surface">Horizon Intellect Systems</div>
            <div className="h-px w-16 bg-on-surface"></div>
         </div>
      </footer>

      {/* Foreground Abstract Asset */}
      <div className="fixed bottom-0 right-0 p-16 -z-10 opacity-5 pointer-events-none animate-in fade-in zoom-in duration-1000 delay-500">
         <div className="relative w-64 h-64">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px]"></div>
            <div className="relative bg-white/20 backdrop-blur-3xl w-full h-full rounded-[3rem] border border-white/20 rotate-12"></div>
         </div>
      </div>
    </div>
  );
}
