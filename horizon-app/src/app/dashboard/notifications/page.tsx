"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Bell, 
  Search, 
  Settings, 
  Archive, 
  Trash2, 
  TrendingUp, 
  Clock, 
  Paperclip, 
  Bold, 
  Italic, 
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  History,
  Sparkles,
  Edit2,
  X
} from "lucide-react";
import { useState } from "react";

const notifications = [
  { 
    id: 1, 
    type: "Alerte", 
    time: "Il y a 10 min", 
    title: "Test complété", 
    desc: "Les résultats pour l'évaluation de géométrie de la classe 4B sont maintenant disponibles...", 
    color: "text-primary", 
    bg: "bg-primary/10",
    selected: true 
  },
  { 
    id: 2, 
    type: "Message", 
    time: "9:45 AM", 
    title: "Dr. Lefebvre", 
    desc: "Je souhaitais faire un point sur l'intégration de Lucas dans les activités de groupe...", 
    color: "text-secondary", 
    bg: "bg-secondary/10",
    initials: "DL" 
  },
  { 
    id: 3, 
    type: "Rappel", 
    time: "Hier", 
    title: "Rappel de conseil de classe", 
    desc: "N'oubliez pas d'imprimer les rapports de synthèse pour la réunion de ce soir à 17h00.", 
    color: "text-tertiary", 
    bg: "bg-tertiary/10" 
  },
  { 
    id: 4, 
    type: "Archives", 
    time: "2 oct.", 
    title: "Mise à jour système", 
    desc: "Horizon a été mis à jour vers la version 2.4 avec de nouvelles fonctionnalités de suivi.", 
    color: "text-on-surface-variant/60", 
    bg: "bg-surface-container-high" 
  },
];

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState("Tout");
  const [selectedNotif, setSelectedNotif] = useState(notifications[0]);

  return (
    <DashboardLayout title="Centre de Notifications">
      <div className="flex h-[calc(100vh-12rem)] bg-surface-container-low rounded-[2.5rem] overflow-hidden shadow-2xl border border-surface-container-highest animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Left Pane: Thread List */}
        <aside className="w-[400px] bg-white flex flex-col border-r border-surface-container-highest">
           {/* Filter Header */}
           <div className="p-8 space-y-8 border-b border-surface-container-highest">
              <div className="flex gap-2 p-1.5 bg-surface-container-low rounded-2xl shadow-inner">
                 {["Tout", "Messages", "Alertes"].map((tab) => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white shadow-xl shadow-surface-dim/10 text-primary' : 'text-on-surface-variant/40 hover:text-on-surface'}`}
                    >
                       {tab}
                    </button>
                 ))}
              </div>
              <div className="relative group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-primary transition-colors" size={16} />
                 <input 
                   type="text" 
                   placeholder="Rechercher..." 
                   className="w-full pl-12 pr-6 py-3 bg-surface-container-low border-none rounded-2xl text-xs font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                 />
              </div>
           </div>

           <div className="flex-1 overflow-y-auto px-4 py-8 space-y-4 custom-scrollbar">
              {notifications.map((notif) => (
                 <div 
                   key={notif.id}
                   onClick={() => setSelectedNotif(notif)}
                   className={`p-6 rounded-[2rem] transition-all cursor-pointer group relative ${selectedNotif.id === notif.id ? 'bg-primary/5 shadow-inner border border-primary/10' : 'hover:bg-surface-container-low'}`}
                 >
                    {selectedNotif.id === notif.id && (
                       <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-primary rounded-r-full shadow-[2px_0_10px_rgba(0,90,194,0.3)]" />
                    )}
                    <div className="flex justify-between items-start mb-4">
                       <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-lg border border-transparent shadow-sm ${notif.bg} ${notif.color} group-hover:scale-110 transition-transform`}>
                          {notif.type}
                       </span>
                       <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{notif.time}</span>
                    </div>
                    <div className="space-y-2">
                       <h3 className={`font-black font-plus-jakarta text-sm leading-tight ${selectedNotif.id === notif.id ? 'text-primary' : 'text-on-surface'}`}>{notif.title}</h3>
                       <p className="text-xs font-medium text-on-surface-variant/60 line-clamp-2 leading-relaxed italic">{notif.desc}</p>
                    </div>
                 </div>
              ))}
           </div>
        </aside>

        {/* Right Pane: Detail View */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
           <div className="p-12 max-w-5xl mx-auto space-y-12">
              
              {/* Detail Header */}
              <header className="flex flex-col md:flex-row justify-between items-start gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div className="space-y-6">
                    <div className="flex items-center gap-4">
                       <span className="bg-primary text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20">Alerte Système</span>
                       <div className="flex items-center gap-2 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">
                          <Clock size={14} /> Posté à 10:15
                       </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-on-surface font-plus-jakarta tracking-tight leading-[1.1] max-w-2xl group cursor-default">
                       Test complété : <span className="text-primary italic group-hover:underline underline-offset-8 decoration-4 decoration-primary/20 transition-all">Géométrie descriptive 4B</span>
                    </h1>
                 </div>
                 <div className="flex gap-4 scroll-mt-24">
                    <button className="p-4 rounded-2xl border-2 border-surface-container-highest text-on-surface-variant hover:bg-white hover:text-primary hover:border-primary/20 hover:shadow-xl transition-all active:scale-95">
                       <Archive size={20} strokeWidth={2.5} />
                    </button>
                    <button className="p-4 rounded-2xl border-2 border-surface-container-highest text-on-surface-variant hover:bg-white hover:text-tertiary hover:border-tertiary/20 hover:shadow-xl transition-all active:scale-95">
                       <Trash2 size={20} strokeWidth={2.5} />
                    </button>
                 </div>
              </header>

              {/* Metrics Bento */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                 <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest group hover:scale-105 transition-transform">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-4">Moyenne Classe</p>
                    <div className="text-6xl font-black text-primary font-plus-jakarta tracking-tighter">14.2</div>
                    <div className="text-[10px] font-black text-secondary bg-secondary/10 px-3 py-2 rounded-full mt-6 flex items-center justify-center gap-2 shadow-inner">
                       <TrendingUp size={14} /> +1.2 vs dernier test
                    </div>
                 </div>
                 <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest group hover:scale-105 transition-transform">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-4">Participation</p>
                    <div className="text-6xl font-black text-on-surface font-plus-jakarta tracking-tighter">98%</div>
                    <div className="text-[10px] font-black text-on-surface-variant/40 px-3 py-2 rounded-full mt-6 flex items-center justify-center gap-2 shadow-inner uppercase tracking-widest">
                       <CheckCircle2 size={14} /> 29/30 élèves
                    </div>
                 </div>
                 <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border border-surface-container-highest group hover:scale-105 transition-transform">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-4">Point Critique</p>
                    <div className="text-3xl font-black text-tertiary font-plus-jakarta leading-none uppercase tracking-tighter">Projection 3D</div>
                    <div className="text-[10px] font-black text-tertiary bg-tertiary/10 px-3 py-2 rounded-full mt-10 flex items-center justify-center gap-2 shadow-inner uppercase tracking-widest">
                       <AlertCircle size={14} /> Zone à retravailler
                    </div>
                 </div>
              </div>

              {/* Analysis Content */}
              <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-surface-dim/10 border border-surface-container-highest space-y-12 relative overflow-hidden">
                 <div className="relative z-10 space-y-8">
                    <h2 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight">Analyse de la performance</h2>
                    <p className="text-xl font-medium text-on-surface-variant/60 leading-relaxed italic border-l-4 border-primary/20 pl-8">
                       &quot;Félicitations, la classe a montré une compréhension solide des concepts fondamentaux de la perspective. Cependant, l&apos;analyse automatique indique une faiblesse récurrente sur les exercices de rotation complexe.&quot;
                    </p>
                    
                    <div className="p-10 bg-primary/5 rounded-[2.5rem] border-2 border-primary/10 relative group overflow-hidden">
                       <div className="relative z-10 space-y-4">
                          <h3 className="text-xl font-black font-plus-jakarta text-primary flex items-center gap-3">
                             <Sparkles size={24} strokeWidth={2.5} /> Recommandation pédagogique
                          </h3>
                          <p className="text-on-surface-variant font-medium leading-relaxed">
                             Prévoyez une session de remédiation de 20 minutes focalisée sur les projections orthogonales avant de passer au chapitre suivant.
                          </p>
                          <button className="mt-8 bg-white text-primary px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/10 hover:shadow-primary/20 transition-all active:scale-95">
                             Générer exercices de soutien
                          </button>
                       </div>
                       {/* Background abstract decoration */}
                       <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-1000"></div>
                    </div>
                 </div>
              </div>

              {/* Response Section */}
              <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                 <div className="flex items-center justify-between border-b border-surface-container-highest pb-6">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Répondre à l&apos;alerte</h3>
                    <div className="flex gap-4">
                       <button className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-widest hover:text-primary transition-colors">Marquer comme lu</button>
                    </div>
                 </div>
                 <div className="bg-white rounded-[2.5rem] shadow-xl shadow-surface-dim/5 border-2 border-surface-container-highest overflow-hidden focus-within:border-primary/20 transition-all">
                    <div className="bg-surface-container-low px-8 py-4 flex gap-8 items-center border-b border-surface-container-highest">
                       <button className="p-3 rounded-xl hover:bg-white hover:text-primary transition-all active:scale-95"><Paperclip size={20} /></button>
                       <button className="p-3 rounded-xl hover:bg-white hover:text-primary transition-all active:scale-95"><Bold size={20} /></button>
                       <button className="p-3 rounded-xl hover:bg-white hover:text-primary transition-all active:scale-95"><Italic size={20} /></button>
                       <div className="flex-grow"></div>
                       <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 hover:bg-primary-container transition-all active:scale-95">
                          <Send size={16} /> Envoyer
                       </button>
                    </div>
                    <textarea 
                      className="w-full p-10 text-lg font-medium border-none focus:ring-0 placeholder:text-on-surface-variant/20 min-h-[12rem] bg-transparent resize-none leading-relaxed" 
                      placeholder="Écrire une note ou une consigne pour cette classe..."
                    ></textarea>
                 </div>
              </div>
           </div>
        </main>
      </div>

      {/* Floating Contextual Actions */}
      <div className="fixed bottom-10 right-10 flex flex-col items-end gap-6 z-50 animate-in slide-in-from-right-10 duration-700 delay-500">
         <div className="bg-on-surface p-6 rounded-[2.5rem] shadow-2xl shadow-black/40 border border-white/10 flex items-center gap-8 group">
            <div className="flex flex-col text-left">
               <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Action Rapide</span>
               <span className="text-sm font-black text-white font-plus-jakarta">Archiver toutes les alertes lues ?</span>
            </div>
            <button className="bg-primary text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
               Archiver
            </button>
         </div>
         <button className="w-20 h-20 bg-secondary text-white rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(253,118,26,0.5)] border-4 border-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all group">
            <Edit2 size={32} strokeWidth={3} className="group-hover:rotate-12 transition-transform duration-500" />
         </button>
      </div>
    </DashboardLayout>
  );
}
