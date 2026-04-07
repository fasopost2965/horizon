import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  Search, 
  Map,
  MessageSquare,
  HelpCircle,
  ChevronDown
} from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-12 px-8 max-w-7xl mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2 font-plus-jakarta">
              Contactez-nous
            </h1>
            <p className="text-on-surface-variant max-w-2xl leading-relaxed">
              Nous sommes là pour vous aider. Que vous ayez des questions sur notre plateforme éducative ou que vous souhaitiez une démonstration personnalisée, notre équipe est à votre écoute.
            </p>
          </div>

          {/* Bento Layout Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Contact Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl shadow-sm border border-surface-container-highest overflow-hidden p-8 lg:p-10 animate-in fade-in slide-in-from-left-4 duration-500">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-on-surface mb-2 font-plus-jakarta">Envoyez-nous un message</h3>
                <p className="text-sm text-on-surface-variant">Réponse garantie sous 24 heures ouvrées.</p>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Prénom</label>
                    <input className="w-full bg-surface-container-low border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Ex: Jean" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Nom</label>
                    <input className="w-full bg-surface-container-low border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Ex: Dupont" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Email Professionnel</label>
                  <input className="w-full bg-surface-container-low border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="jean.dupont@ecole.fr" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Sujet</label>
                  <div className="relative">
                    <select className="w-full bg-surface-container-low border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none cursor-pointer">
                      <option>Demande d&apos;information</option>
                      <option>Support technique</option>
                      <option>Demande de partenariat</option>
                      <option>Recrutement</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Message</label>
                  <textarea className="w-full bg-surface-container-low border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none" placeholder="Comment pouvons-nous vous aider ?" rows={5}></textarea>
                </div>
                <button className="w-full bg-primary hover:bg-primary-container text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex justify-center items-center gap-2 group active:scale-[0.98]" type="submit">
                  Envoyer le message
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Right: Info Panels */}
            <div className="lg:col-span-5 space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              {/* Contact Methods */}
              <div className="bg-surface-container-low rounded-3xl p-8 space-y-8 border border-surface-container-highest">
                <h3 className="text-xl font-bold text-on-surface font-plus-jakarta">Informations de contact</h3>
                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">Email</h4>
                    <p className="text-sm text-on-surface-variant mt-1">contact@horizon-edu.fr</p>
                    <p className="text-sm text-on-surface-variant">support@horizon-edu.fr</p>
                  </div>
                </div>
                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">Téléphone</h4>
                    <p className="text-sm text-on-surface-variant mt-1">+33 (0)1 45 67 89 00</p>
                    <p className="text-xs text-on-surface-variant opacity-75">Appel non surtaxé</p>
                  </div>
                </div>
                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">Adresse</h4>
                    <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                      12 Avenue de l&apos;Innovation<br />
                      75008 Paris, France
                    </p>
                  </div>
                </div>
              </div>

              {/* Opening Hours Card */}
              <div className="bg-primary/90 p-8 rounded-3xl text-white relative overflow-hidden group shadow-xl">
                <div className="absolute -right-10 -bottom-10 opacity-10 transition-transform group-hover:rotate-12 duration-700">
                  <Clock className="w-48 h-48" />
                </div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 font-plus-jakarta">
                  <Clock className="w-6 h-6" />
                  Horaires d&apos;ouverture
                </h3>
                <ul className="space-y-4 relative z-10">
                  <li className="flex justify-between items-center text-sm border-b border-white/20 pb-2">
                    <span className="font-medium opacity-80">Lundi - Vendredi</span>
                    <span className="font-bold">09:00 - 18:30</span>
                  </li>
                  <li className="flex justify-between items-center text-sm border-b border-white/20 pb-2">
                    <span className="font-medium opacity-80">Samedi</span>
                    <span className="font-bold">10:00 - 16:00</span>
                  </li>
                  <li className="flex justify-between items-center text-sm opacity-60">
                    <span className="font-medium">Dimanche</span>
                    <span className="italic font-bold">Fermé</span>
                  </li>
                </ul>
              </div>

              {/* Map/Visual Section */}
              <div className="h-48 rounded-3xl overflow-hidden relative group shadow-sm border border-surface-container-highest">
                <Image 
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE8hBELRuU8qj-ywN2LNDthNkdY15y0ikPgMwr3KYcfUYPNY8iZK02tlo75dLX4fB7Jkmm4SOK64TR3ofWW0j3TDWXq_rH_xmLquxVGMUm5f3baLIvu-Eh-wWWq83OfrXNtSDaSDnM6bZHjJq24f0KK4NuF0055botcvShjDVJSE8wlvJ2h9b3Y8QtgaDup6yZvb5UgaFVqXm5LObFohTTBaFAuxQuH7v6fXbpQMSXpeUkUnorKJP3fQpIkDi0nO3b23zGaLa-3w"
                  alt="Office building"
                  width={600}
                  height={300}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] font-extrabold text-primary shadow-lg cursor-pointer hover:bg-primary hover:text-white transition-all active:scale-95 uppercase tracking-widest font-plus-jakarta">
                    <Map className="w-4 h-4" />
                    VOIR SUR LA CARTE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Signature Action Banner */}
          <div className="mt-16 bg-gradient-to-r from-on-surface to-on-surface-variant rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden relative group">
            <div className="relative z-10 text-white">
              <h3 className="text-2xl font-bold mb-2 font-plus-jakarta">Besoin d&apos;une réponse immédiate ?</h3>
              <p className="text-white/70 max-w-md">Consultez notre base de connaissances ou discutez en direct avec un conseiller Horizon.</p>
            </div>
            <div className="flex gap-4 flex-shrink-0 relative z-10">
              <button className="bg-white text-on-surface font-extrabold px-8 py-3.5 rounded-xl hover:scale-105 transition-all shadow-xl active:scale-95 inline-flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Centre d&apos;aide
              </button>
              <button className="bg-primary hover:bg-primary-container text-white font-extrabold px-8 py-3.5 rounded-xl hover:scale-105 transition-all shadow-xl active:scale-95 inline-flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Chat en direct
              </button>
            </div>
            <div className="absolute right-[-20px] top-[-20px] opacity-5 transition-transform group-hover:scale-110 duration-700">
              <MessageSquare className="w-64 h-64 text-white" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
