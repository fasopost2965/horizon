"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  Search, 
  Filter, 
  BookOpen, 
  Video, 
  FileText, 
  Download, 
  ExternalLink, 
  Play, 
  Plus, 
  Sparkles,
  ChevronDown
} from "lucide-react";

const categories = ["Orientation", "Mathématiques", "Soft Skills", "Français", "Langues", "Sciences"];
const resourceTypes = ["Documents PDF", "Leçons Vidéo", "Outils Interactifs"];

const resources = [
  {
    id: 1,
    title: "Digital Math Sandbox v2.0",
    desc: "Un environnement immersif pour visualiser les transformations géométriques complexes et les équations algébriques.",
    category: "Mathématiques",
    type: "Outil Interactif",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCM6x2G8z7PHON5oLLNEZnNAfqZezLeBYiD98uX5lwN39ZdTlVYftcaw8JPHeOuLW9duwbRqtd0vgz2n7YFY0lM_n74ABsBX6XCv96gLQOtf9QdpX5Dsz--nfgJbaE3jFU84HiajYa-vR3edap6bBBKioBOZScqD-_KoEmUrZ5BqvdUt4lWY15ZO1sAvMX_NB0TrThNYqvz65GC42VZOZiVwrHAow1Lhmmt6np6V57NoFTTFm5Apq8RCwNzP5tnrsDt2idNR3gRkA",
    icon: ExternalLink,
    color: "bg-primary"
  },
  {
    id: 2,
    title: "Soft Skills: Guide de l'éducateur 2024",
    desc: "Cadre complet pour intégrer l'intelligence émotionnelle et la collaboration dans les routines de classe.",
    category: "Soft Skills",
    type: "Document PDF",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKTmoNwVCm7P2fTVnCCA4CXZ1zPdLXqwSnwnWWuy5R9X82mTFAlVzkJE6Rg67BH1oGl2-Xg4PHvBwN-bI6hpPMTtbaRRb7Im6Dm9gSBi8Q44U8XDE-v9iXchup0AStYGiFjYgK1syKYw62DlRBhc4-molDA5a6F2j5pt_THqxP3l9BxsDTt8Nhq6Hkduf92bYzs0HKw6MeNF-lkq2kXg10aoUnxZB3wJXinW7ET0EetD8DDXe1NGWkSDmJWWkaNmFi3tJj9w01tQ",
    icon: Download,
    color: "bg-secondary"
  },
  {
    id: 3,
    title: "Orientation: Stratégies Clés",
    desc: "Un breakdown de 15 minutes sur le conseil efficace aux étudiants pour leurs parcours post-bac.",
    category: "Orientation",
    type: "Leçon Vidéo",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcsiZltKNvmI6IvneqyOIPlxzVcKjdPGYdUJmLEd7F1lEywnR0V1-os9_Q02qmMsI6Vl81A9pCP94aJmXhSjMQ48uOYG_g1mzdrxNsjceve0pBEw-eq6EjocbxYlzGdHE4B5cffHxbeUhhxTO58M-Ov0JrxuA1uVrtyWrhxoLXfHgfPYVL1Jj6lVq394elLXWEHQ9Lycoy2RbneNHewUDBvZXcBjnl6R6LkeAHqA8NIEDwxf1MFVdbwJ8Wt06YPMicmQD6IX06uw",
    icon: Play,
    color: "bg-tertiary"
  },
  {
    id: 4,
    title: "Probability Simulator Pro",
    desc: "Lancez des millions de simulations de Monte Carlo pour enseigner les concepts statistiques par l'expérimentation.",
    category: "Mathématiques",
    type: "Outil Interactif",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2ySwhy1yfH5Vhwc43t4hZkwfEY2hnuCp_elWYuQA9nUyWB-k92Y252iHgUAr6EB801eY_hAq-1Z1GokLm0-BrJn-t1qEGq2IcziHhTWd1rhd31Zss7PDaC6v53iEjp3J7jKF4m1tQKoFNr0IqvA8908i2PSWhSVfRyRtQokfkglhntBQnPax0UkvWIUqiPEUDt2tqrmmwsbn477BTnM9GCfgkTPCpqDR_pk6OpP5avdwG0jOOT5Mmqi97lkJdmCbDJuqBLnUUvw",
    icon: ExternalLink,
    color: "bg-primary"
  }
];

export default function ResourcesLibraryPage() {
  return (
    <DashboardLayout title="Bibliothèque de ressources">
      <div className="max-w-7xl mx-auto space-y-12 pb-24">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 animate-in fade-in slide-in-from-left-4 duration-500">
           <div>
             <h1 className="text-5xl font-extrabold text-on-surface tracking-tight font-plus-jakarta mb-4">Bibliothèque</h1>
             <div className="flex flex-wrap items-center gap-3 text-on-surface-variant font-medium">
               <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-bold border border-surface-container-highest">128 ressources vérifiées</span>
               <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
               <span className="text-secondary font-bold text-sm">Nouveau contenu ajouté aujourd&apos;hui</span>
             </div>
           </div>
           
           <div className="relative w-full md:w-96 group">
             <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5 group-hover:text-primary transition-colors" />
             <input 
               type="text" 
               placeholder="Rechercher une ressource..." 
               className="w-full pl-14 pr-6 py-4 bg-surface-container-lowest border border-surface-container-highest rounded-2xl shadow-xl shadow-surface-dim/5 focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
             />
           </div>
        </header>

        {/* Filters & Bento Grid Wrapper */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-10 animate-in fade-in slide-in-from-left-4 duration-500 delay-100">
            <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-surface-container-highest shadow-xl shadow-surface-dim/5 space-y-12">
              <section className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-60">Catégories</h3>
                <div className="space-y-4">
                  {categories.map((cat, i) => (
                    <label key={i} className="flex items-center gap-3 group cursor-pointer">
                      <input type="checkbox" defaultChecked={i < 3} className="w-5 h-5 rounded-lg border-2 border-surface-container-highest text-primary focus:ring-primary/20 transition-all" />
                      <span className="text-sm font-bold text-on-surface-variant group-hover:text-primary transition-colors">{cat}</span>
                    </label>
                  ))}
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-60">Type de ressource</h3>
                <div className="space-y-4">
                  {resourceTypes.map((type, i) => (
                    <label key={i} className="flex items-center gap-3 group cursor-pointer">
                      <input type="checkbox" className="w-5 h-5 rounded-lg border-2 border-surface-container-highest text-primary focus:ring-primary/20 transition-all" />
                      <span className="text-sm font-bold text-on-surface-variant group-hover:text-primary transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </section>

              <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-container transition-all active:scale-95 flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" /> Créer Observation
              </button>
            </div>
          </aside>

          {/* Resources Grid */}
          <div className="flex-1 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              {resources.map((res) => (
                <article key={res.id} className="group bg-surface-container-lowest rounded-[2.5rem] overflow-hidden shadow-xl shadow-surface-dim/5 border border-surface-container-highest flex flex-col hover:shadow-2xl transition-all duration-500">
                  <div className="relative aspect-video overflow-hidden">
                    <Image 
                      src={res.img} 
                      alt={res.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-xl rounded-full shadow-lg">
                       <span className={`text-[10px] font-black uppercase tracking-widest ${res.color.replace('bg-', 'text-')}`}>{res.type}</span>
                    </div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4 gap-4">
                      <h3 className="text-2xl font-black font-plus-jakarta text-on-surface leading-tight group-hover:text-primary transition-colors">{res.title}</h3>
                      <res.icon className="w-6 h-6 text-on-surface-variant/40 group-hover:text-primary transition-colors flex-shrink-0" />
                    </div>
                    <p className="text-sm font-medium text-on-surface-variant leading-relaxed opacity-70 mb-8 line-clamp-3">
                      {res.desc}
                    </p>
                    <div className="mt-auto pt-6 flex items-center justify-between border-t border-surface-container-highest">
                      <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">{res.category}</span>
                      <button className={`px-6 py-2.5 rounded-xl text-white font-black text-xs shadow-lg ${res.color} hover:brightness-110 active:scale-95 transition-all`}>
                        {res.type === 'Document PDF' ? 'Télécharger' : res.type === 'Leçon Vidéo' ? 'Regarder' : 'Lancer'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Featured Collection Banner */}
            <div className="bg-gradient-to-br from-primary to-primary-container rounded-[3rem] p-10 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden group shadow-2xl animate-in fade-in duration-500 delay-300">
               <div className="flex-1 z-10 space-y-6">
                  <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-black uppercase tracking-widest">Collection Curatée</div>
                  <h2 className="text-4xl font-black font-plus-jakarta text-white leading-tight">Maitriser la Pédagogie Hybride 2024</h2>
                  <p className="text-blue-50 text-base font-medium opacity-80 leading-relaxed max-w-xl">Une collection exhaustive conçue spécifiquement pour les environnements d&apos;apprentissage mixtes. Inclut 15 vidéos, 8 modules interactifs et 12 guides imprimables.</p>
                  <button className="bg-white text-primary px-8 py-4 rounded-2xl font-black shadow-2xl hover:bg-blue-50 transition-all flex items-center gap-3 active:scale-95 group-hover:gap-4 duration-300 font-plus-jakarta uppercase tracking-widest text-sm">
                    <BookOpen size={20} /> Voir la collection
                  </button>
               </div>
               <div className="w-full lg:w-64 aspect-square relative rounded-[2.5rem] overflow-hidden shadow-2xl z-10 group-hover:scale-105 transition-transform duration-700 border-4 border-white/20">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8Kty8PSYqG70Z7LaC--mWzvSDXeiWwnuTNLIsmX9Fw7cTZvyn41FzNbv7Tq-Mxl5FsTw85kYcq6ZI7I2WGz8mZ4v0xi5G_fhqMpC2Zv-aApaTFX0lUgLWfYRP5SLmMoEeY2NY9NEZJXjlL6g7coG9DOMfKWCTMoEoeY8bIQUuOKcibiWjFpImaKRBsZ9A0VZleR7sgAWqhK5B_Pf1Nz7FMqolfnBKPf3yymwzdWSIzTnvVgpdrnqn0X1vUsv4o7yHR75xovTSGg" 
                    alt="Hybrid Pedagogy" 
                    fill 
                    className="object-cover" 
                  />
               </div>
               {/* Decorative highlights */}
               <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700"></div>
            </div>

            {/* Pagination / Load More */}
            <div className="pt-10 flex flex-col items-center gap-6 animate-in fade-in duration-500 delay-400">
               <span className="text-sm font-black text-on-surface-variant/40 font-plus-jakarta tracking-tight">Affichage de 4 sur 128 ressources</span>
               <button className="group flex flex-col items-center gap-4 hover:-translate-y-1 transition-transform">
                  <span className="text-xs font-black text-primary uppercase tracking-[0.2em]">Charger plus</span>
                  <div className="w-14 h-14 rounded-full border-2 border-surface-container-highest flex items-center justify-center group-hover:bg-primary/5 group-hover:border-primary transition-all shadow-sm">
                     <ChevronDown className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-all group-hover:translate-y-1" />
                  </div>
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Prompt Banner */}
      <div className="fixed bottom-10 left-64 right-6 p-4 z-40 pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-end">
           <div className="pointer-events-auto bg-on-surface rounded-[2rem] p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10 max-w-3xl border border-white/5 animate-in slide-in-from-right-10 duration-700">
              <div className="flex items-center gap-6">
                 <div className="w-14 h-14 bg-primary/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
                    <Sparkles className="w-8 h-8 text-primary" />
                 </div>
                 <div className="text-left">
                    <h4 className="text-xl font-black font-plus-jakarta text-white">Besoin d&apos;une ressource sur mesure ?</h4>
                    <p className="text-white/50 text-xs font-bold font-plus-jakarta">Sollicitez notre équipe d&apos;ingénierie pédagogique pour du contenu spécifique.</p>
                 </div>
              </div>
              <div className="flex items-center gap-5 w-full md:w-auto">
                 <button className="flex-1 md:flex-none py-4 px-8 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-container transition-all active:scale-95 text-xs uppercase tracking-widest font-plus-jakarta">
                    Soumettre une requête
                 </button>
                 <button className="text-white/40 font-black text-xs hover:text-white transition-colors uppercase tracking-widest font-plus-jakarta">Ignorer</button>
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
