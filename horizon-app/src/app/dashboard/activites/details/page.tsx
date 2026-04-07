"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle2, 
  Globe, 
  Link as LinkIcon, 
  ChevronRight,
  Zap,
  Lock,
  ArrowRight,
  Info
} from "lucide-react";

const objectives = [
  "Les fondamentaux du Machine Learning et du Deep Learning.",
  "Études de cas réels : De la théorie à l'application industrielle.",
  "Les soft skills indispensables pour collaborer en équipe projet.",
  "Perspectives de carrière et salaires sur le marché actuel.",
];

const similarActivities = [
  { 
    title: "La Robotique Médicale", 
    time: "10:00 - 12:00", 
    tag: "Demain", 
    left: "8 places", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAD9myrEUeFdt_lovi_v0tOFk8rvRzLOUhlk4VQGOjlZyhYOp4aslTkfc_mB3sXvGLsFsFVoUkTiyC4njQ9dtHaGBRrO9ea0qhCUDnKPLqAm7bziWSkjCiKiTUHG-TewsSq27r79Z_joPuMOCeNR3E2Hny3rCBChAabAf61uic46xrbStPC1K-mkX1kV9Bi4_A90NJC1Tyb1R8aTbMAzuIZbeTfstgJ8xgoDHFVcm3fntCU5SCIxFdzk8fMO0ClV5BN2F1WyAcVig" 
  },
  { 
    title: "Data Scientist : Le métier du siècle", 
    time: "En ligne (Zoom)", 
    tag: "26 Oct", 
    left: "24 places", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVh1ybDwgPcLrJNxkfOG2vblP_YyshdUlRjlMMcncmd3aHYRShcRSZ4OTMVnF7GQ0erpsnejknvNp9oFBSTgg8751kgZ1vgg8LkKQqFph4Ya2KAisXvBsnjRSLt41z2TZvWQdetGNjeaDGGOBJPNmzsug5YJkCdlHZcA0zIneaI3b8yCfJ967Z3KZmy4WFzWOokw5cikEQQJeO_tlBJJ8jvV9c3TngZyD9-vA_hJWsO687JV41LsBiiJ8U6en8F2u5zEKE1B7FTQ" 
  },
  { 
    title: "Networking & Soft Skills", 
    time: "Hub Innovation", 
    tag: "28 Oct", 
    left: "Complet", 
    locked: true, 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbzKK7kK7KjHH7X0L2d4lHUQkUsqEOs7FFhgfhMp4ERRx7a2wPeUL4Sdbz9deUoYiy0-L_a4xwmcduKUoKmZ60AEjCwpsglpxIyjrNbsuIaNyTCL5YnkAWhbezHc4po_tAod4Dtlrrnr71hx_lgSe7IYM1YYJdhzCB1GMZTPhQ6cvgWKxUf5ZjILncC3hRSQL_tVFqJT1SPDjkU-KuaK76ra2d4xp-QIxwecVOc55S__Yg5Kx7-wLGvKjs63TMYiQs2X54rnUYVg" 
  },
];

export default function ActivityDetailsPage() {
  return (
    <DashboardLayout title="Détails de l'activité">
      <div className="max-w-7xl mx-auto space-y-12 pb-32">
        
        {/* Back Button */}
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
           <button className="flex items-center gap-3 text-on-surface-variant font-black text-[10px] uppercase tracking-widest hover:text-primary transition-colors group">
              <div className="w-10 h-10 rounded-full border-2 border-surface-container-low flex items-center justify-center group-hover:border-primary transition-all">
                 <ArrowLeft size={16} />
              </div>
              Retour aux Activités
           </button>
        </div>

        {/* Hero Section */}
        <div className="relative rounded-[3.5rem] overflow-hidden aspect-[21/9] flex items-end p-12 md:p-16 group shadow-2xl animate-in fade-in zoom-in-95 duration-700">
           <Image 
             src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn7AAoREB4aN1RSpV-RqFU2TCRu2sMOYjUpcxBlOWpr4FUi4lCbi6Oxw-NqsM9PoBBhBtRLxlmeNIlT7gronws3aJuabhqesNVq5Kztqo_fcv9YJI7ee5dnhGtJjp7GE2NhSYe3sy98oQHGTVykBqJNPBk42L8BFKyGijzRDCDhvrQ0f2LSTHyKRLWX4qPsFNgYsI5rKXlUVM9B9tsuFAvoI-r3Xb8yfJaYto_l0WfY6p9eMvALITFy7xNw5bfLNNvd7Yk9B51YA" 
             alt="Workshop Hero" 
             fill 
             className="object-cover transition-transform duration-[2s] group-hover:scale-110"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-on-background/95 via-on-background/40 to-transparent"></div>
           <div className="relative z-10 space-y-6">
              <div className="flex gap-3">
                 <span className="px-5 py-1.5 rounded-full bg-secondary text-white text-[10px] font-black tracking-widest uppercase shadow-lg shadow-secondary/20">Orientation</span>
                 <span className="px-5 py-1.5 rounded-full bg-white/10 backdrop-blur-xl text-white text-[10px] font-black tracking-widest uppercase border border-white/20">Ingénierie</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white font-plus-jakarta tracking-tight max-w-4xl leading-[1.05]">Atelier découverte des métiers : <span className="text-secondary italic">Ingénieur en IA</span></h2>
              <div className="flex flex-wrap items-center gap-8 text-white/60 font-black text-[10px] uppercase tracking-[0.2em]">
                 <div className="flex items-center gap-3">
                    <Calendar size={18} className="text-secondary" />
                    <span>Mardi 24 Octobre</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Clock size={18} className="text-secondary" />
                    <span>14:30 - 16:00</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-secondary" />
                    <span>Amphithéâtre C1, Campus Sud</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
           {/* Left Content */}
           <div className="xl:col-span-8 space-y-12 animate-in fade-in slide-in-from-left-8 duration-700">
              <section className="bg-white rounded-[3rem] p-12 md:p-16 shadow-2xl shadow-surface-dim/5 border border-surface-container-highest space-y-10">
                 <h3 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">À propos de l&apos;activité</h3>
                 <div className="space-y-8">
                    <p className="text-xl font-medium text-on-surface-variant/70 leading-relaxed italic border-l-4 border-primary/20 pl-8">
                       Plus Jakarta Sans Plongez au cœur de l&apos;innovation technologique avec notre prochain atelier &quot;Découverte des métiers&quot;. Cette session immersive est conçue pour démystifier le rôle crucial de l&apos;ingénieur en Intelligence Artificielle dans le paysage industriel moderne.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       {objectives.map((obj, i) => (
                          <div key={i} className="flex gap-5 bg-surface-container-low/50 p-6 rounded-[2rem] border border-surface-container-highest/20 group hover:bg-white transition-all duration-500 shadow-inner">
                             <CheckCircle2 size={24} className="text-primary shrink-0 group-hover:scale-125 transition-transform" />
                             <span className="text-sm font-bold text-on-surface/80 leading-relaxed">{obj}</span>
                          </div>
                       ))}
                    </div>
                 </div>
              </section>

              {/* Speaker Card */}
              <section className="bg-gradient-to-br from-surface-container-low to-white rounded-[3.5rem] p-12 md:p-16 border border-surface-container-highest flex flex-col md:flex-row gap-12 items-center group">
                 <div className="relative w-40 h-40 shrink-0 rotate-3 group-hover:rotate-0 transition-transform duration-700">
                    <div className="absolute inset-0 bg-primary/20 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                       <Image 
                         src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM527rIAxMTSCCZcFUyahnNxP5a62tXdb_jf7hm9k124whRlb2octlbiroo-Imt6OeAujKESOaz_odsZ0ZS2hC1MR1aQA_wTyMDqQkaE_x2O595CaZKhuAsfO2zgIGtiaTY5pjiBFdf287kntRIvr5yg41LYPKxK5ijkcYhXTEJOvFYxbd6B7dysu66rhUgKeQkF_dm8Eu7e5v6TiUAswx8uvQ26pHOas430JrfXlpcwW4KZCYrmJK73Edh-WDhWyHezc0pD2CDQ" 
                         alt="Dr. Marc Lefebvre" 
                         fill 
                         className="object-cover"
                       />
                    </div>
                 </div>
                 <div className="space-y-6 text-center md:text-left">
                    <div>
                       <span className="text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">Intervenant Expert</span>
                       <h3 className="text-3xl font-black font-plus-jakarta text-on-surface">Dr. Marc Lefebvre</h3>
                       <p className="text-sm font-bold text-on-surface-variant/40 italic">Lead AI Researcher @ DeepTech Solutions</p>
                    </div>
                    <p className="text-sm font-medium text-on-surface-variant/60 leading-relaxed max-w-xl">
                       Avec plus de 15 ans d&apos;expérience dans la vision par ordinateur, Dr. Lefebvre a dirigé des équipes de recherche chez plusieurs géants de la tech. Il est passionné par la transmission du savoir et l&apos;éthique de l&apos;IA.
                    </p>
                    <div className="flex justify-center md:justify-start gap-4">
                       <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[10px] font-black uppercase tracking-widest text-on-surface shadow-lg shadow-surface-dim/5 hover:scale-105 transition-all">
                          <LinkIcon size={14} /> LinkedIn
                       </button>
                       <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[10px] font-black uppercase tracking-widest text-on-surface shadow-lg shadow-surface-dim/5 hover:scale-105 transition-all">
                          <Globe size={14} /> Portfolio
                       </button>
                    </div>
                 </div>
              </section>
           </div>

           {/* Sidebar Actions */}
           <aside className="xl:col-span-4 space-y-10 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
              <div className="bg-on-surface rounded-[3.5rem] p-12 text-white shadow-3xl shadow-primary/20 border-2 border-white/5 relative overflow-hidden group">
                 <div className="relative z-10 space-y-10">
                    <div className="space-y-2">
                       <div className="text-5xl font-black font-plus-jakarta tracking-tighter">Gratuit</div>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Pour tous les étudiants Horizon</p>
                    </div>
                    
                    <div className="space-y-4">
                       <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5 group-hover:bg-white/10 transition-colors">
                          <div className="flex items-center gap-4">
                             <Users className="text-primary" size={20} />
                             <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Places restantes</span>
                          </div>
                          <span className="text-2xl font-black font-plus-jakarta tracking-tighter text-primary">12/45</span>
                       </div>
                       <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5 group-hover:bg-white/10 transition-colors">
                          <div className="flex items-center gap-4">
                             <Clock className="text-secondary" size={20} />
                             <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Inscriptions</span>
                          </div>
                          <span className="text-sm font-black text-secondary uppercase tracking-widest">J-2 Restant</span>
                       </div>
                    </div>

                    <button className="w-full py-6 bg-primary text-white font-black text-xs uppercase tracking-[0.2em] rounded-[1.5rem] shadow-2xl shadow-primary/40 hover:bg-primary-container transition-all active:scale-95">
                       S&apos;inscrire à l&apos;activité
                    </button>
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/20 text-center leading-loose">Confirmation immédiate envoyée par e-mail après validation.</p>
                 </div>
                 {/* Decorative background */}
                 <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-1000"></div>
              </div>

              {/* Map Preview */}
              <div className="bg-white p-6 rounded-[3rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest overflow-hidden">
                 <div className="space-y-6">
                    <div className="flex items-center justify-between px-4">
                       <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Localisation</h4>
                       <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Ouvrir Maps</button>
                    </div>
                    <div className="relative aspect-video rounded-[2rem] overflow-hidden group cursor-pointer shadow-inner">
                       <Image 
                         src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkbfjeRZ_WWQbM7sd_B86WxcS9cctOpMFbfoncUfr4ftvBm-j_H44ao_fkG4CbF3ZjdcZE3GYsS3zibHVhijc6I6I3Xl-gqU3LMrhg6rTPvAQ1Zct80UHWpTz6f_UHU8BlSUx0qJiST-b_gvmixA3g3VaaIeNom4kQVxTuXgAz8CDM1XIAI6TEj1ab4kloZ9Cx2PZlum44S6wexmBvASgLJJ-Gfxgj8VL2Ng-gDvI3PajHi0jaQBTDbg-33hqdAmccyK1yWD4rpg" 
                         alt="Map Preview" 
                         fill 
                         className="object-cover group-hover:scale-110 transition-transform duration-700" 
                       />
                       <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div className="flex gap-4 px-4 pb-4">
                       <Info className="text-secondary shrink-0" size={18} />
                       <p className="text-[10px] font-bold text-on-surface-variant/60 leading-relaxed uppercase tracking-widest">L&apos;Amphithéâtre se trouve au 2ème étage du bâtiment C, aile droite.</p>
                    </div>
                 </div>
              </div>
           </aside>
        </div>

        {/* Similar Activities */}
        <section className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
           <div className="flex items-end justify-between">
              <div className="space-y-2">
                 <h3 className="text-4xl font-black font-plus-jakarta text-on-surface tracking-tight">Activités similaires</h3>
                 <p className="text-sm font-bold text-on-surface-variant/40 uppercase tracking-widest">D&apos;autres opportunités de découvrir votre futur métier</p>
              </div>
              <button className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em] group">
                 Voir tout le catalogue <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </button>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {similarActivities.map((act, i) => (
                 <div key={i} className="bg-white rounded-[3rem] overflow-hidden group hover:shadow-3xl hover:shadow-primary/5 transition-all duration-500 border border-surface-container-highest cursor-pointer">
                    <div className="relative h-64 overflow-hidden">
                       <Image src={act.img} alt={act.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                       <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-xl px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest text-on-surface shadow-2xl">{act.tag}</div>
                       {act.locked && (
                         <div className="absolute inset-0 bg-on-background/40 backdrop-blur-sm flex items-center justify-center">
                            <Lock className="text-white" size={40} />
                         </div>
                       )}
                    </div>
                    <div className="p-10 space-y-6">
                       <h4 className="text-xl font-black font-plus-jakarta text-on-surface group-hover:text-primary transition-colors leading-tight">{act.title}</h4>
                       <div className="flex items-center gap-4 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">
                          <Clock size={16} strokeWidth={2.5} /> {act.time}
                       </div>
                       <div className="flex items-center justify-between border-t border-surface-container-low pt-6">
                          <span className={`text-[10px] font-black uppercase tracking-widest ${act.locked ? 'text-on-surface-variant/40' : 'text-secondary'}`}>{act.left}</span>
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${act.locked ? 'bg-surface-container-low text-on-surface-variant/40' : 'bg-primary text-white shadow-lg shadow-primary/20 group-hover:scale-110'}`}>
                             {act.locked ? <Lock size={16} /> : <ArrowRight size={16} />}
                          </div>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </section>

      </div>
    </DashboardLayout>
  );
}
