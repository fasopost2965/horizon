"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  Search, 
  Plus, 
  Video, 
  Phone, 
  MoreVertical, 
  Paperclip, 
  Smile, 
  Image as ImageIcon, 
  Send, 
  CheckCheck,
  FileText,
  Download,
  Mail
} from "lucide-react";
import { useState } from "react";

const contacts = [
  {
    id: 1,
    name: "Dr. Julian Vance",
    role: "Enseignant",
    online: true,
    time: "10:42",
    lastMsg: "La mise à jour du curriculum pour la Galerie Cognitive itère...",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKhoq0ZpsfmA52MAkbiZKXWHH7m7h01_I1qRnd34Kf3CLrTEPdoEW0rIeTd1Ef4TiVO30BFicKQoC-DBcdNoOXMLlicCHxh5diZ94Pl3dD18sO_HkydMHNm4Xp3v3OD9GSWLUrDcyYis7ZGSIpMU_4I8qMAyflLZvl1fRy-D_BkvfbgUDzyCyRBkUeC2RcVNDpqUOVGlWaqhCkcttj9902p68loTz6FlewTzyZyQZl7V6-Nm7KzGJwnGstUyXUUF6r31EQ6tRTXQ",
    unread: 12
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Élève",
    online: false,
    time: "Hier",
    lastMsg: "J'ai soumis ma dernière entrée de portfolio pour révision.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhBMzpCYad023CAUpoT0aw3xqlVqJ1Q4LH5r9zI7XohtcCCfcrf8scwwEMQhmiWy4gx_NbTb3x0SotHnf9miv-LksjOqnY7HxmjQkgrAyTqZdDjvFY_Z6cu4vo14Eul8KwJLbUjlGA_dp4vnEdme1VVmoIhTc618q2hbh-vmzmDnyu86-YPizBQvNQsQ1gVS_FXH6SSGvUzOcXQncZ8Qt3nEiBLssOiFhG98SYAjGyhjvVYqX8WrahI46KdrkekmFzsJBSLG8uLQ",
    unread: 0
  },
  {
    id: 3,
    name: "Marcus Aurelius",
    role: "Parent",
    online: false,
    time: "Lundi",
    lastMsg: "Merci pour la mise à jour sur les progrès en galerie.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoHFoyup5pyeIwZcEQ6mRpaufLeuLdgxjBJk9qa-5r5ptI4tmbcZ0zI35fXjuLj3gvwTYbubxlb5uzy5uPvVHVeRBRquFFPOntCxDGjpOIyHdlRDsGddCqg_G_2GaQcjYKquzylDN9uoulHY4vPTQNyomZXOmwnGaIls_Tyurw1g_6la50TPrh04rkN7Btbd1lIDhRa9sp5cgK2acmeMKAf4jSEiQh9buPgUoq7LCE4vtxyt5oCrwaEMvS-cKLFAIU8rx6cgqPLA",
    unread: 0
  }
];

export default function MessagingPage() {
  const [activeChat, setActiveChat] = useState(contacts[0]);

  return (
    <DashboardLayout title="Centre de messagerie">
      <div className="flex h-[calc(100vh-14rem)] bg-surface-container-low rounded-[2.5rem] overflow-hidden shadow-2xl border border-surface-container-highest animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Contacts Sidebar */}
        <div className="w-full md:w-80 lg:w-96 bg-white flex flex-col border-r border-surface-container-highest">
          <div className="p-8 space-y-8">
            <div className="flex justify-between items-end">
              <h2 className="text-3xl font-black font-plus-jakarta text-on-surface tracking-tight leading-none">Inbox</h2>
              {contacts[0].unread > 0 && (
                <span className="bg-primary/10 text-primary text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border border-primary/20">
                  {contacts[0].unread} Nouveaux
                </span>
              )}
            </div>
            
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
              {["Tous", "Teachers", "Parents", "Students"].map((role, i) => (
                <button 
                  key={role} 
                  className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap shadow-sm active:scale-95 ${i === 0 ? 'bg-primary text-white shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant hover:bg-surface-variant'}`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 space-y-2 pb-8 custom-scrollbar">
            {contacts.map((contact) => (
              <div 
                key={contact.id}
                onClick={() => setActiveChat(contact)}
                className={`p-5 rounded-3xl transition-all cursor-pointer flex gap-4 group relative ${activeChat.id === contact.id ? 'bg-primary/5 shadow-inner border border-primary/10' : 'hover:bg-surface-container-low'}`}
              >
                {activeChat.id === contact.id && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-primary rounded-r-full" />
                )}
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-md group-hover:scale-110 transition-transform duration-500">
                    <Image src={contact.img} alt={contact.name} fill className={`object-cover ${!contact.online && 'grayscale'}`} />
                  </div>
                  {contact.online && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-4 border-white rounded-full"></span>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`font-black text-sm truncate font-plus-jakarta ${activeChat.id === contact.id ? 'text-primary' : 'text-on-surface'}`}>{contact.name}</h3>
                    <span className="text-[10px] font-black text-on-surface-variant/40">{contact.time}</span>
                  </div>
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-1.5 ${contact.role === 'Enseignant' ? 'text-primary' : contact.role === 'Élève' ? 'text-secondary' : 'text-tertiary'} opacity-70`}>{contact.role}</p>
                  <p className="text-xs font-medium text-on-surface-variant truncate opacity-60 leading-tight">
                    &quot;{contact.lastMsg}&quot;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="hidden md:flex flex-1 flex-col bg-surface-container-lowest relative">
          {/* Chat Header */}
          <header className="px-10 py-6 bg-white/80 backdrop-blur-xl flex items-center justify-between border-b border-surface-container-highest shadow-sm z-10">
            <div className="flex items-center gap-5">
              <div className="relative h-12 w-12 rounded-2xl overflow-hidden shadow-lg">
                <Image src={activeChat.img} alt={activeChat.name} fill className="object-cover" />
              </div>
              <div>
                <h2 className="text-xl font-black text-on-surface font-plus-jakarta">{activeChat.name}</h2>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${activeChat.online ? 'bg-emerald-500 animate-pulse' : 'bg-on-surface-variant/40'}`}></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">{activeChat.online ? 'Online' : 'Offline'}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {[Video, Phone, MoreVertical].map((Icon, i) => (
                <button key={i} className="p-3 rounded-2xl hover:bg-surface-container-low text-on-surface-variant transition-all hover:text-primary active:scale-90">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </header>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
             <div className="flex justify-center mb-4">
                <span className="text-[10px] font-black tracking-[0.2em] uppercase text-on-surface-variant/40 bg-surface-container px-4 py-2 rounded-full">Aujourd&apos;hui, {activeChat.time}</span>
             </div>

             {/* Received */}
             <div className="flex items-start gap-5 max-w-2xl animate-in slide-in-from-left-4 duration-500">
                <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 shadow-md">
                   <Image src={activeChat.img} alt={activeChat.name} width={40} height={40} className="object-cover" />
                </div>
                <div className="space-y-3">
                   <div className="bg-white p-6 rounded-[2rem] rounded-tl-none shadow-xl shadow-surface-dim/5 text-sm font-medium text-on-surface-variant leading-relaxed border border-surface-container-highest">
                      Bonjour, Achraf! J&apos;ai passé la matinée à revoir les nouveaux modèles de données pour la Galerie Cognitive. La hiérarchie visuelle que vous avez suggérée pour les insights est exceptionnelle.
                   </div>
                   <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-surface-dim/5 text-sm font-medium text-on-surface-variant leading-relaxed border border-surface-container-highest">
                      J&apos;ai joint la mise à jour du programme pour l&apos;exposition du mois prochain. Pourriez-vous jeter un coup d&apos;œil à la section &quot;Modèles de raisonnement&quot; ?
                   </div>
                   <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border-2 border-primary/10 w-72 shadow-xl shadow-surface-dim/5 group hover:border-primary transition-all cursor-pointer">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                         <FileText size={24} />
                      </div>
                      <div className="flex-1 min-w-0">
                         <p className="text-xs font-black text-on-surface truncate font-plus-jakarta">Curriculum_Update_V2.pdf</p>
                         <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">4.2 MB • PDF</p>
                      </div>
                      <button className="text-primary hover:bg-primary/10 p-2 rounded-xl transition-all active:scale-90">
                         <Download size={18} />
                      </button>
                   </div>
                </div>
             </div>

             {/* Sent */}
             <div className="flex items-start gap-5 max-w-2xl ml-auto flex-row-reverse animate-in slide-in-from-right-4 duration-500">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-black text-[10px] shrink-0 shadow-lg shadow-primary/20">A</div>
                <div className="space-y-2 flex flex-col items-end">
                   <div className="bg-primary p-6 rounded-[2rem] rounded-tr-none shadow-2xl shadow-primary/20 text-sm font-bold text-white leading-relaxed">
                      Merci, Julian! Heureux que la direction vous plaise. J&apos;ouvre le PDF à l&apos;instant. Je vais me concentrer sur la logique des Modèles de raisonnement et voir comment on peut lier ça aux layouts bento.
                   </div>
                   <div className="flex items-center gap-2 pr-2">
                      <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">11:05</span>
                      <CheckCheck size={14} className="text-primary" />
                   </div>
                </div>
             </div>
          </div>

          {/* Input Area */}
          <footer className="p-8 bg-white/80 backdrop-blur-xl border-t border-surface-container-highest">
             <div className="max-w-4xl mx-auto flex items-end gap-5">
                <div className="flex-1 bg-surface-container-low rounded-[1.5rem] border border-surface-container-highest p-3 transition-all focus-within:ring-4 focus-within:ring-primary/10 focus-within:bg-white group shadow-inner">
                   <textarea 
                     rows={1} 
                     placeholder="Tapez un message ou joignez un fichier..." 
                     className="w-full border-none focus:ring-0 text-sm font-medium py-2 px-4 resize-none bg-transparent placeholder:text-on-surface-variant/40 custom-scrollbar"
                   />
                   <div className="flex items-center justify-between px-2 pt-2 border-t border-transparent group-focus-within:border-surface-container-highest/20 transition-all">
                      <div className="flex gap-1">
                         {[Paperclip, Smile, ImageIcon].map((Icon, i) => (
                           <button key={i} className="p-2.5 rounded-xl hover:bg-surface-container-low text-on-surface-variant/60 hover:text-primary transition-all active:scale-95">
                             <Icon size={18} />
                           </button>
                         ))}
                      </div>
                      <button className="bg-primary text-white p-3 rounded-2xl flex items-center justify-center shadow-xl shadow-primary/30 hover:scale-105 active:scale-90 transition-all group/send overflow-hidden">
                         <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </button>
                   </div>
                </div>
             </div>
          </footer>
        </div>

        {/* Empty State Mobile */}
        <div className="flex md:hidden flex-1 items-center justify-center p-12 text-center bg-white">
          <div className="space-y-10 max-w-xs animate-in zoom-in duration-700">
            <div className="w-24 h-24 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center mx-auto shadow-inner relative overflow-hidden">
              <Mail size={48} className="relative z-10" />
              <div className="absolute inset-0 bg-white/40 blur-2xl translate-y-12"></div>
            </div>
            <div>
              <h2 className="text-2xl font-black text-on-surface font-plus-jakarta mb-4">Sélectionnez une conversation</h2>
              <p className="text-sm font-medium text-on-surface-variant opacity-60 leading-relaxed">Choisissez un contact dans la liste pour commencer à collaborer dans la Galerie Cognitive.</p>
            </div>
            <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all text-xs uppercase tracking-widest font-plus-jakarta">Nouveau message</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
