"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";
import { 
  User, 
  ShieldCheck, 
  BellRing, 
  Trash2, 
  Camera,
  Lock,
  Smartphone,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [twoFA, setTwoFA] = useState(true);

  return (
    <DashboardLayout title="Paramètres du compte">
      <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header>
          <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2 font-plus-jakarta">Paramètres du compte</h1>
          <p className="text-on-surface-variant font-medium">Gérez votre expérience Horizon et vos préférences de sécurité.</p>
        </header>

        {/* Bento Layout for Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Section: Personal Information */}
          <section className="lg:col-span-8 bg-surface-container-lowest rounded-3xl p-8 shadow-xl shadow-surface-dim/10 relative overflow-hidden border border-surface-container-highest">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <User size={28} />
                </div>
                <h2 className="text-xl font-bold text-on-surface font-plus-jakarta">Informations personnelles</h2>
              </div>
              <button className="text-sm font-extrabold text-primary hover:text-primary-container transition-colors px-4 py-2 hover:bg-primary/5 rounded-xl">Modifier le profil</button>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="relative group">
                <div className="w-40 h-40 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv4qadQLxtjgmOZLl-KyXb6zK-hGitE7PM5SwLfmHsmA0tzisEZeypkxHP_2WY4dzZ0dnP82rqcc6DzDhsGgQNc0gwSnkVYtoMZaZlb7VnH-IrRvf7ZXAbYDWINxZzLhdOp-aIbDvgkUKGlK8gXQ6QBdmbKqjVCh_KWDupszasWzTlv_ky5qwhHQh33OWLDSSedjfcuAFXG2RY3aRto2tn_8Xg0jfYf67B-tZmAxb_8O70Q5sFT7ixavQ2kxT2Z7FnDl2S2ZWWLw" 
                    alt="Administrator profile" 
                    width={160} 
                    height={160}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <button className="absolute -bottom-2 -right-2 bg-primary text-white p-3 rounded-2xl shadow-xl hover:scale-110 active:scale-90 transition-all border-4 border-white">
                  <Camera size={20} />
                </button>
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                {[
                  { label: "Nom complet", value: "Achraf Ben Amar" },
                  { label: "Adresse e-mail", value: "achraf@horizon.edu" },
                  { label: "Rôle", value: "Administrateur Senior" },
                  { label: "Organisation", value: "Global Insight Academy" },
                ].map((field) => (
                  <div key={field.label} className="space-y-2 group cursor-pointer">
                    <label className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-[0.2em]">{field.label}</label>
                    <p className="text-on-surface font-bold text-lg border-b-2 border-surface-container-highest pb-3 group-hover:border-primary transition-colors">{field.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Subscription/Plan */}
          <section className="lg:col-span-4 bg-primary text-white rounded-[3rem] p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl transition-transform group-hover:scale-110 duration-700"></div>
            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">Plan actuel</span>
              <h2 className="text-4xl font-black mb-3 font-plus-jakarta tracking-tight">Entreprise</h2>
              <p className="text-blue-100 text-sm font-medium leading-relaxed">Accès complet à la suite Cognitive Gallery et analyses prédictives avancées.</p>
            </div>
            <div className="space-y-6 relative z-10">
              <div className="flex justify-between items-end border-b border-white/20 pb-4">
                <span className="text-sm font-bold opacity-80">Facturation mensuelle</span>
                <span className="text-3xl font-black">149€<span className="text-sm font-medium opacity-60">/mois</span></span>
              </div>
              <button className="w-full py-4 bg-white text-primary font-black rounded-2xl hover:bg-blue-50 transition-all shadow-xl active:scale-[0.98]">Changer de plan</button>
            </div>
          </section>

          {/* Section: Security */}
          <section className="lg:col-span-6 bg-surface-container-low rounded-3xl p-8 border border-surface-container-highest shadow-sm">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                <ShieldCheck size={24} />
              </div>
              <h2 className="text-xl font-bold text-on-surface font-plus-jakarta">Sécurité & Confidentialité</h2>
            </div>
            <div className="space-y-4">
              {[
                { icon: Lock, title: "Mot de passe", subtitle: "Changé il y a 3 mois", action: "Modifier" },
                { icon: Smartphone, title: "Double authentification", subtitle: "Sécurisez votre compte", toggle: true },
                { icon: User, title: "Sessions actives", subtitle: "3 appareils connectés", action: "Gérer" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-surface-container-lowest rounded-2xl border border-surface-container-highest hover:shadow-md transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{item.title}</p>
                      <p className="text-xs font-bold text-on-surface-variant/60">{item.subtitle}</p>
                    </div>
                  </div>
                  {item.action && (
                    <button className="text-xs font-black text-primary hover:bg-primary/10 px-4 py-2 rounded-lg transition-all">{item.action}</button>
                  )}
                  {item.toggle && (
                    <button 
                      onClick={() => setTwoFA(!twoFA)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${twoFA ? 'bg-primary' : 'bg-surface-container-highest'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${twoFA ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Section: Notifications */}
          <section className="lg:col-span-6 bg-surface-container-lowest rounded-3xl p-8 shadow-xl shadow-surface-dim/5 border border-surface-container-highest">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <BellRing size={24} />
              </div>
              <h2 className="text-xl font-bold text-on-surface font-plus-jakarta">Notifications</h2>
            </div>
            <div className="space-y-8">
              {[
                { title: "Notifications par e-mail", desc: "Recevez des résumés hebdomadaires et les mises à jour de la plateforme.", checked: true },
                { title: "Notifications Push", desc: "Alertes en temps réel pour les évènements critiques et interactions élèves.", checked: true },
                { title: "Marketing & Recherche", desc: "Aidez-nous à améliorer Horizon en participant à des tests bêta.", checked: false },
              ].map((notif, i) => (
                <div key={i} className={`flex items-start justify-between gap-6 ${i !== 0 ? 'border-t border-surface-container-highest pt-8' : ''}`}>
                  <div className="flex-1">
                    <p className="font-bold text-on-surface mb-1">{notif.title}</p>
                    <p className="text-sm font-medium text-on-surface-variant leading-relaxed">{notif.desc}</p>
                  </div>
                  <input defaultChecked={notif.checked} className="w-6 h-6 rounded-lg border-2 border-surface-container-highest text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer transition-all" type="checkbox" />
                </div>
              ))}
            </div>
          </section>

          {/* Danger Zone */}
          <section className="lg:col-span-12 border-2 border-dashed border-red-200 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 bg-red-50/30">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 bg-red-100 rounded-[2rem] flex items-center justify-center text-red-600 shadow-inner">
                <Trash2 size={36} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-red-600 font-plus-jakarta mb-2">Zone de danger</h2>
                <p className="text-on-surface-variant font-medium max-w-md">Une fois votre compte supprimé, toutes vos données de galerie et vos analyses seront définitivement perdues.</p>
              </div>
            </div>
            <button className="px-10 py-5 bg-red-600 text-white font-black rounded-2xl hover:bg-red-700 transition-all shadow-xl shadow-red-200 active:scale-[0.98]">Supprimer le compte</button>
          </section>
        </div>

        {/* Status Bubble */}
        <div className="fixed bottom-8 right-8 pointer-events-none hidden md:block">
          <div className="pointer-events-auto bg-on-surface text-white p-6 rounded-[2rem] shadow-2xl flex items-center gap-8 max-w-lg animate-in slide-in-from-right-8 duration-700 border border-white/10">
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">Rapport de statut</p>
              <p className="text-lg font-bold font-plus-jakarta">Synchronisation active.</p>
            </div>
            <button className="px-6 py-3 bg-primary text-white font-black rounded-xl shadow-lg hover:bg-primary-container transition-all active:scale-95 text-sm">Support</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
