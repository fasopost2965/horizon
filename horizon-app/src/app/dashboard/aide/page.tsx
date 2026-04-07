"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Search, 
  Rocket, 
  Brain, 
  Settings, 
  LifeBuoy, 
  FileText, 
  ChevronRight, 
  MessageSquare, 
  Mail, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { useState } from "react";

const categories = [
  { 
    title: "Premiers pas", 
    desc: "Configurez votre espace de travail et invitez votre équipe pédagogique.", 
    icon: Rocket, 
    color: "text-primary", 
    bg: "bg-primary/10" 
  },
  { 
    title: "Tests d'intelligences", 
    desc: "Comprendre les méthodologies d'évaluation et interpréter les résultats.", 
    icon: Brain, 
    color: "text-secondary", 
    bg: "bg-secondary/10" 
  },
  { 
    title: "Gestion de compte", 
    desc: "Gérez vos abonnements, factures et paramètres de sécurité.", 
    icon: Settings, 
    color: "text-tertiary", 
    bg: "bg-tertiary/10" 
  },
  { 
    title: "Support technique", 
    desc: "Résoudre les problèmes de connexion ou de synchronisation des données.", 
    icon: LifeBuoy, 
    color: "text-emerald-600", 
    bg: "bg-emerald-50" 
  },
];

const popularArticles = [
  { title: "Comment exporter mes observations en PDF ?", meta: "Mis à jour il y a 2 jours • 5 min de lecture" },
  { title: "Ajouter des co-enseignants à une classe", meta: "Mis à jour il y a 1 semaine • 3 min de lecture" },
  { title: "Comprendre le score de progression cognitive", meta: "Mis à jour il y a 1 mois • 10 min de lecture" },
  { title: "Problèmes de synchronisation sur l'application mobile", meta: "Mis à jour il y a 3 jours • 4 min de lecture" },
];

const faqs = [
  { 
    q: "Puis-je utiliser Horizon sans connexion internet ?", 
    a: "Oui, l'application mobile permet une saisie hors-ligne. Les données seront synchronisées dès que vous retrouverez une connexion stable." 
  },
  { 
    q: "Comment supprimer définitivement mes données ?", 
    a: "Vous pouvez initier une demande de suppression complète via l'onglet Sécurité de vos paramètres. Le processus prend 30 jours." 
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <DashboardLayout title="Centre d'aide">
      <div className="max-w-7xl mx-auto space-y-20 pb-24">
        
        {/* Hero Section */}
        <section className="relative rounded-[4rem] bg-surface-container-low p-16 md:p-24 overflow-hidden animate-in fade-in zoom-in duration-700">
           <div className="max-w-3xl mx-auto relative z-10 text-center space-y-12">
              <div className="space-y-6">
                 <h1 className="text-5xl md:text-7xl font-black font-plus-jakarta text-on-surface tracking-tight leading-[1.1]">
                    Comment pouvons-nous <span className="text-primary italic">vous aider ?</span>
                 </h1>
                 <p className="text-xl font-medium text-on-surface-variant opacity-60">Recherchez parmi nos guides, FAQ et ressources pédagogiques.</p>
              </div>

              <div className="relative group max-w-2xl mx-auto scale-110">
                 <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                    <Search className="text-on-surface-variant group-focus-within:text-primary transition-colors" size={24} />
                 </div>
                 <input 
                    type="text" 
                    placeholder="Rechercher une réponse..." 
                    className="w-full bg-surface-container-lowest border-none py-6 pl-16 pr-8 rounded-3xl shadow-2xl shadow-surface-dim/20 focus:ring-8 focus:ring-primary/5 text-xl font-medium transition-all outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                 />
                 <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <button className="bg-primary text-white px-6 py-2.5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all">Chercher</button>
                 </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">
                 <span>Recherches fréquentes :</span>
                 <button className="text-primary hover:text-primary-container transition-colors">Connexion</button>
                 <button className="text-primary hover:text-primary-container transition-colors">Rapports</button>
                 <button className="text-primary hover:text-primary-container transition-colors">Licences</button>
              </div>
           </div>

           {/* Decorative Background Patterns */}
           <div className="absolute -top-40 -right-40 w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[120px] animate-pulse"></div>
           <div className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[100px] animation-delay-2000"></div>
        </section>

        {/* Category Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
           {categories.map((cat, i) => (
              <div key={i} className="bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer group flex flex-col items-start gap-6">
                 <div className={`w-16 h-16 ${cat.bg} ${cat.color} rounded-[1.5rem] flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-inner p-3`}>
                    <cat.icon size={32} strokeWidth={2.5} />
                 </div>
                 <div className="space-y-3">
                    <h3 className="text-2xl font-black font-plus-jakarta text-on-surface leading-tight">{cat.title}</h3>
                    <p className="text-sm font-medium text-on-surface-variant leading-relaxed opacity-60">{cat.desc}</p>
                 </div>
                 <div className="mt-4 flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all">
                    Explorer <ArrowRight size={14} />
                 </div>
              </div>
           ))}
        </section>

        {/* Main Content: Popular Articles & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 px-4">
           {/* Articles List */}
           <div className="lg:col-span-8 space-y-12 animate-in fade-in slide-in-from-left-8 duration-700 delay-200">
              <div className="flex items-center justify-between border-b border-surface-container-highest pb-6">
                 <h2 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Articles populaires</h2>
                 <button className="text-primary font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                    Voir tout <ChevronRight size={14} />
                 </button>
              </div>

              <div className="grid gap-4">
                 {popularArticles.map((article, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2rem] hover:bg-surface-container-low transition-all duration-300 group cursor-pointer flex items-center justify-between border border-surface-container-highest shadow-sm hover:shadow-xl hover:shadow-surface-dim/5">
                       <div className="flex items-center gap-6">
                          <div className="w-12 h-12 bg-surface-container rounded-2xl flex items-center justify-center text-on-surface-variant/40 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                             <FileText size={20} />
                          </div>
                          <div>
                             <h4 className="text-lg font-black font-plus-jakarta text-on-surface group-hover:text-primary transition-colors">{article.title}</h4>
                             <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mt-2 opacity-50">{article.meta}</p>
                          </div>
                       </div>
                       <ChevronRight className="text-on-surface-variant/20 group-hover:translate-x-2 group-hover:text-primary transition-all" size={24} />
                    </div>
                 ))}
              </div>

              {/* FAQ Section */}
              <div className="pt-20 space-y-12">
                 <h2 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Questions fréquentes</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {faqs.map((faq, i) => (
                       <div key={i} className="space-y-4 p-8 rounded-[2rem] bg-surface-container-low/50 border border-transparent hover:border-surface-container-highest transition-all">
                          <h4 className="text-xl font-black font-plus-jakarta text-on-surface leading-snug">{faq.q}</h4>
                          <p className="text-sm font-medium text-on-surface-variant leading-relaxed opacity-70 italic border-l-2 border-primary/20 pl-6">{faq.a}</p>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Sidebar Support */}
           <aside className="lg:col-span-4 animate-in fade-in slide-in-from-right-8 duration-700 delay-300">
              <div className="bg-surface-container-low p-10 rounded-[3rem] sticky top-24 border border-surface-container-highest shadow-2xl shadow-surface-dim/10 space-y-10 group">
                 <div className="space-y-6">
                    <div className="flex justify-between items-start">
                       <h3 className="text-2xl font-black font-plus-jakarta text-on-surface leading-tight">Besoin d&apos;aide supplémentaire ?</h3>
                       <Sparkles className="text-primary animate-pulse" size={28} />
                    </div>
                    <p className="text-sm font-medium text-on-surface-variant mb-8 leading-relaxed opacity-70">
                       Si vous ne trouvez pas la réponse à vos questions, notre équipe de support est là pour vous accompagner 7j/7.
                    </p>
                 </div>

                 <div className="space-y-4">
                    <button className="w-full bg-primary text-white py-5 px-8 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-primary/20 hover:bg-primary-container">
                       <MessageSquare size={18} /> Discuter avec nous
                    </button>
                    <button className="w-full bg-white text-primary border-2 border-primary/10 py-5 px-8 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary/5 active:scale-95 transition-all">
                       <Mail size={18} /> Envoyer un email
                    </button>
                 </div>

                 <div className="pt-10 border-t border-surface-container-highest">
                    <h4 className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mb-6">Statut des services</h4>
                    <div className="flex items-center gap-3 bg-white/50 p-4 rounded-2xl border border-surface-container-highest shadow-sm">
                       <div className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                       </div>
                       <span className="text-xs font-black text-on-surface uppercase tracking-widest">Opérationnel</span>
                    </div>
                 </div>
              </div>
           </aside>
        </div>

        {/* Floating Call-to-Action */}
        <section className="px-4">
           <div className="bg-primary rounded-[3.5rem] p-12 md:p-20 relative overflow-hidden group shadow-[0_40px_80px_-20px_rgba(0,90,194,0.4)] border border-white/10 text-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
              <div className="relative z-10 max-w-3xl mx-auto space-y-10">
                 <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-black font-plus-jakarta text-white tracking-tight leading-tight">Prêt à transformer votre classe ?</h2>
                    <p className="text-blue-100/70 text-lg font-medium">Rejoignez plus de 5,000 enseignants utilisant Horizon au quotidien.</p>
                 </div>
                 <div className="flex flex-wrap justify-center gap-6">
                    <button className="bg-white text-primary px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-black/20 hover:scale-105 active:scale-95 transition-all">Essai gratuit</button>
                    <button className="bg-primary-container/30 text-white border-2 border-white/20 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] backdrop-blur-md hover:bg-white/10 active:scale-95 transition-all">Démo en direct</button>
                 </div>
              </div>
              
              {/* Abstract decorative elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-1000"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>
           </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
