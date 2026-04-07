import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { 
  BookOpen, 
  Calculator, 
  Users, 
  Palette, 
  Trees, 
  Music,
  ArrowRight,
  Sparkles
} from "lucide-react";

const intelligences = [
  { 
    title: "Linguistique", 
    desc: "Capacité à utiliser et à comprendre les mots et les nuances du langage.", 
    icon: BookOpen, 
    color: "text-primary", 
    bg: "bg-blue-50" 
  },
  { 
    title: "Logique", 
    desc: "Aisance avec les nombres, le raisonnement déductif et la résolution de problèmes.", 
    icon: Calculator, 
    color: "text-secondary", 
    bg: "bg-orange-50" 
  },
  { 
    title: "Interpersonnelle", 
    desc: "Comprendre les autres, coopérer et agir avec empathie au sein d'un groupe social.", 
    icon: Users, 
    color: "text-tertiary", 
    bg: "bg-red-50",
    large: true 
  },
  { 
    title: "Spatiale", 
    desc: "Percevoir le monde visuel avec précision et transformer ces perceptions.", 
    icon: Palette, 
    color: "text-primary", 
    bg: "bg-blue-50" 
  },
  { 
    title: "Naturaliste", 
    desc: "Sensibilité aux caractéristiques du monde vivant et de l'environnement.", 
    icon: Trees, 
    color: "text-emerald-600", 
    bg: "bg-green-50" 
  },
  { 
    title: "Musicale", 
    desc: "Aptitude à percevoir, distinguer, transformer et exprimer des formes musicales.", 
    icon: Music, 
    color: "text-primary", 
    bg: "bg-primary-fixed",
    large: true 
  },
];

const team = [
  { name: "Dr. Amélie Laurent", role: "Fondatrice & Directrice Pédagogique", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgXDQVzhcAu3eXcVBCIK2-ZWiOuDzEXKRjenmxr4tSVbM4IgsY_loacgTFY1gF3OXIo8p_KmEzq0lb8CqjsE9Oj_iTpR88ScMit8809AdDslATy9ou4QvXjX0AKHDaTioLnwQXoHQfmcCH9o5k4xp1OhaalizHXJ9_bj_lghQpk9G27iiTak4UaqsMil9gR8dYHixa9HLv9VyDt4tEg63Am2_iWZDwVPkPzEDoW4go-SIyn6W69Cf0hKaDKjraFSNgCmbWF88PKQ" },
  { name: "Julien Moreau", role: "Responsable IA & Technologie", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3vsFn_ZBHY07III7Mz-1FtzARcH49BpU3LqeS2A6_m_4KdpRDf7xikIvIrbT9NAVUKpYwIg9dw21zLh_0P1F1cPp79E2DudsTwVRiZ8zKnXaf9habLZP7Sx86mTi14uTmWugEbTtsoCve1LJQPERmYTCHOI5aq8py0E9eG9rxOY5T9CmReNZBTGLLWr4GqCqXN_20tQtECmf1k3hbzecaxYNG4hEtSF8MXXL9-JBiHEQEEw3grV_0vTF9_5sMX8pQQWc9R4Mveg" },
  { name: "Sofia Benali", role: "Psychologue de l'Éducation", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEKfyD51GtzDzKlllF1hxwkPEo-lHA4VaXOfx8NW5vqFx_3F5VgobEVMgWWIRwkMoYZdboHHIRsSPACwzRuGoRg-3jy4QzwiV09dfeBy6w2fWRFmMIACK_iTRJFFktcpeBJOKQGoCIU0C3ddsORbWgWGV_CEQOK-nFxqoYQj_47M_phQcRBtVP_1bprIdp3YSEg5zcyLSFQfUyXqY4rZX4wNpH-eYefprwmlTXiaCjUWhlMITo0MJPlI1qDqYj0a5nHjv5sviYaA" },
  { name: "Marc Dubois", role: "Directeur des Opérations", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5BbqRtJiLpxjCKSNOuFfl6urtkjOAWnYCfk1ca5vakx56jOm0I6oGkONXeFqX1e7zRX2FErjeyjl9YnFv3eNHwJ3phRMEsGKm8htKQIzHnv1yz-qpTob8IpNoPW0DYSh00e3R01kGMFmCjdVNZveie1Bp_NcwlTE62dcOwkAvrJe6S_rCQfhgVairyrgPp-72FKKHBwA6QqmylxWtbx_H3LV9lhxSBQH_xs7EGOz6d2P6eP16m2oDFvhoGo7RoWBO164jpc_Cww" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-primary font-extrabold tracking-widest text-xs uppercase">NOTRE MISSION</span>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-on-surface leading-tight tracking-tight font-plus-jakarta">
                Éclairer le potentiel de chaque <span className="text-primary">étudiant</span>.
              </h1>
              <p className="text-lg text-on-surface-variant leading-relaxed max-w-xl">
                Chez Horizon, nous croyons que l&apos;éducation n&apos;est pas un moule uniforme. Notre mission est de transformer l&apos;apprentissage en une expérience personnalisée qui respecte le rythme et les forces uniques de chaque apprenant.
              </p>
              <div className="flex gap-4 pt-4">
                <button className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold hover:bg-primary-container transition-all shadow-lg shadow-primary/20 active:scale-95">
                  Découvrir nos outils
                </button>
                <button className="bg-surface-container-low text-primary px-8 py-3 rounded-xl font-bold hover:bg-surface-container-highest transition-all active:scale-95">
                  Nous contacter
                </button>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
              <Image 
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0h3Cyr6t1a890xPIH9tp-VLOK5TobiV2femCSq4QrAY678m9qL861TNuYq-iSCnG3OvR1NWWBvXppmWtSwOIzDxznUL9cbw29eseXt_vAqjMpT2pBAqBQGWY0bRcJQD7S7ImSxjtil6xnl20y4waXbxzfIt4YhlHkzPY5tcUijjCaWPdujr0hsw8nHB4hUOYcA8VEH7q84TRDpMub1QwWXfdsPZ71e1aMyXF7TizGTetn4-KyY2j1vvjP19GorIb8_WPQYGCT-g"
                alt="Student collaboration"
                width={800}
                height={500}
                priority
              />
            </div>
          </div>
        </section>

        {/* Pedagogy Section */}
        <section className="mb-24 p-12 bg-surface-container-low rounded-[2.5rem]">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-extrabold tracking-tight font-plus-jakarta text-on-surface">La Théorie des Intelligences Multiples</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Fondée sur les travaux de Howard Gardner, notre approche pédagogique reconnaît huit formes d&apos;intelligence distinctes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {intelligences.map((intelligence, i) => {
              const Icon = intelligence.icon;
              return (
                <div 
                  key={intelligence.title}
                  className={`bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group ${intelligence.large ? "md:col-span-2" : ""}`}
                >
                  <div className={`flex ${intelligence.large ? "gap-8 items-center h-full" : "flex-col"}`}>
                    <div className={`${intelligence.large ? "w-20 h-20" : "w-12 h-12 mb-6"} ${intelligence.bg} ${intelligence.color} rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300`}>
                      <Icon className={intelligence.large ? "w-10 h-10" : "w-6 h-6"} />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-3 font-plus-jakarta text-on-surface">{intelligence.title}</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {intelligence.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 text-center md:text-left">
            <div className="max-w-xl">
              <h2 className="text-4xl font-extrabold tracking-tight mb-4 font-plus-jakarta text-on-surface">Rencontrez nos experts</h2>
              <p className="text-on-surface-variant">Une équipe pluridisciplinaire de pédagogues, de psychologues et d&apos;ingénieurs passionnés par le futur de l&apos;éducation.</p>
            </div>
            <button className="flex items-center gap-2 text-primary font-bold group">
              Rejoindre l&apos;aventure
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group overflow-hidden">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-4">
                  <Image 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                    src={member.img}
                    alt={member.name}
                    width={400}
                    height={500}
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg font-plus-jakarta text-on-surface">{member.name}</h4>
                  <p className="text-sm text-primary font-bold">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Signature Banner */}
        <section className="bg-gradient-to-br from-primary to-primary-container p-12 lg:p-20 rounded-[3rem] text-white overflow-hidden relative group">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-extrabold mb-6 font-plus-jakarta">Prêt à réinventer votre façon d&apos;enseigner ?</h2>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed">
              Rejoignez des milliers d&apos;éducateurs qui utilisent déjà Horizon pour créer des parcours d&apos;apprentissage mémorables et efficaces.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-primary px-10 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-xl active:scale-95">
                Commencer gratuitement
              </button>
              <button className="border border-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-xl font-bold hover:bg-white/10 transition-all active:scale-95">
                Demander une démo
              </button>
            </div>
          </div>
          {/* Decorative Element */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-700">
            <Sparkles className="w-80 h-80 absolute -right-20 -top-20" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
