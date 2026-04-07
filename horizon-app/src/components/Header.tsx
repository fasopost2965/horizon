import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
               <GraduationCap size={24} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
               <span className="text-xl font-black text-on-surface tracking-tighter font-plus-jakarta uppercase leading-none">Horizon</span>
               <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mt-0.5">Cognitive Tool</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <Link
              className="text-xs font-black uppercase tracking-widest text-on-surface hover:text-primary transition-colors"
              href="/"
            >
              Accueil
            </Link>
            <Link
              className="text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
              href="/dashboard/test"
            >
              Test d'intelligences
            </Link>
            <Link
              className="text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
              href="/a-propos"
            >
              À Propos
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              className="text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary px-3 py-2"
              href="/connexion"
            >
              Se Connecter
            </Link>
            <Link
              className="text-xs font-black uppercase tracking-widest bg-primary text-white px-6 py-3 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-container hover:-translate-y-0.5 transition-all active:scale-95"
              href="/inscription"
            >
              S&apos;inscrire
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
