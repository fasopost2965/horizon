import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low pt-20 pb-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                 <GraduationCap size={24} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                 <span className="text-xl font-black text-on-surface tracking-tighter font-plus-jakarta uppercase leading-none">Horizon</span>
                 <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mt-0.5">Cognitive Tool</span>
              </div>
            </Link>
            <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed font-medium">
              Plateforme d&apos;orientation scolaire nouvelle génération basée sur la théorie des
              intelligences multiples et l&apos;analyse cognitive assistée par IA.
            </p>
          </div>
          {/* Navigation Links */}
          <div>
            <h4 className="font-black text-on-surface mb-8 uppercase text-[10px] tracking-[0.3em] font-plus-jakarta">
              Navigation
            </h4>
            <ul className="space-y-4">
              <li>
                <Link className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all" href="/">Accueil</Link>
              </li>
              <li>
                <Link className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all" href="/dashboard/test">Le Test</Link>
              </li>
              <li>
                <Link className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all" href="/a-propos">À Propos</Link>
              </li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h4 className="font-black text-on-surface mb-8 uppercase text-[10px] tracking-[0.3em] font-plus-jakarta">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="text-xs font-bold text-on-surface">hello@horizon-edu.com</li>
              <li className="text-[10px] font-medium text-on-surface-variant/60 leading-relaxed uppercase tracking-widest">
                Paris • France
              </li>
            </ul>
          </div>
        </div>
        {/* Bottom Footer */}
        <div className="pt-10 border-t border-surface-container-highest flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.15em] text-on-surface-variant/40">
            © 2024 Horizon Cognitive Tool. Tous droits réservés.
          </p>
          <div className="flex gap-8">
            <Link className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/30 hover:text-primary transition-all" href="#">Confidentialité</Link>
            <Link className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/30 hover:text-primary transition-all" href="#">Mentions Légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
