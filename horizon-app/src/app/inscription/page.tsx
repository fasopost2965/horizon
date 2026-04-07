"use client";

import Link from "next/link";
import { ChevronDown, GraduationCap, ArrowRight, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useUserStore, UserRole } from "@/store/useUserStore";
import { useRouter } from "next/navigation";

export default function InscriptionPage() {
  const router = useRouter();
  const { login } = useUserStore();
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "eleve" as UserRole
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    login({
      name: formData.name,
      email: formData.email,
      role: formData.role,
    });
    
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#b8c1ec] to-[#f7d5ca] font-sans antialiased p-6">
      <main className="w-full max-w-lg">
        {/* Signup Card */}
        <div className="bg-white/80 backdrop-blur-3xl rounded-[3rem] shadow-2xl overflow-hidden px-12 py-14 border border-white/50 animate-in fade-in zoom-in duration-700">
          {/* Header Section */}
          <header className="text-center mb-12">
            <div className="flex justify-center mb-8">
              <Link href="/" className="flex items-center gap-4 group">
                 <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
                    <GraduationCap size={28} strokeWidth={2.5} />
                 </div>
                 <div className="flex flex-col text-left">
                    <span className="text-2xl font-black text-on-surface tracking-tighter font-plus-jakarta uppercase leading-none">Horizon</span>
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1">Cognitive Tool</span>
                 </div>
              </Link>
            </div>
            <h1 className="text-3xl font-black text-on-surface mb-3 font-plus-jakarta tracking-tight">
              Rejoindre l&apos;aventure
            </h1>
            <p className="text-on-surface-variant/60 text-xs font-bold uppercase tracking-widest leading-loose">
              Créez votre profil pour débloquer votre potentiel cognitif.
            </p>
          </header>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Name */}
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 ml-4">Nom Complet</label>
                 <input 
                   required
                   value={formData.name}
                   onChange={e => setFormData({...formData, name: e.target.value})}
                   className="w-full px-6 py-4 bg-surface-container-low border border-surface-container-highest rounded-2xl placeholder:text-on-surface-variant/30 text-sm outline-none focus:border-primary/30 transition-all font-medium" 
                   placeholder="ex: Achraf Ben" 
                   type="text"
                 />
              </div>

              {/* Email */}
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 ml-4">Email</label>
                 <input 
                   required
                   value={formData.email}
                   onChange={e => setFormData({...formData, email: e.target.value})}
                   className="w-full px-6 py-4 bg-surface-container-low border border-surface-container-highest rounded-2xl placeholder:text-on-surface-variant/30 text-sm outline-none focus:border-primary/30 transition-all font-medium" 
                   placeholder="votre@email.com" 
                   type="email"
                 />
              </div>

              {/* Role Selector */}
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 ml-4">Vous êtes ?</label>
                 <div className="relative">
                   <select 
                     value={formData.role}
                     onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                     className="w-full px-6 py-4 bg-surface-container-low border border-surface-container-highest rounded-2xl text-sm font-bold appearance-none cursor-pointer outline-none focus:border-primary/30 transition-all"
                   >
                     <option value="eleve">Élève / Étudiant</option>
                     <option value="parent">Parent d&apos;élève</option>
                     <option value="pro">Professionnel / Conseiller</option>
                   </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant/40">
                     <ChevronDown size={18} />
                   </div>
                 </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-on-surface text-white font-black py-5 rounded-2xl text-xs uppercase tracking-[0.2em] shadow-2xl shadow-black/20 hover:bg-primary transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                 {isLoading ? (
                   <Loader2 size={18} className="animate-spin" />
                 ) : (
                   <>S&apos;inscrire & Continuer <ArrowRight size={18} /></>
                 )}
              </button>
            </div>
          </form>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-surface-container-highest text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-on-surface-variant/40">
              Déjà inscrit ?{" "}
              <Link className="text-primary hover:underline ml-1" href="/connexion">Se connecter</Link>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
