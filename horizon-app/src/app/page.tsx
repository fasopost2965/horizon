import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div>
                <span className="inline-block px-3 py-1 text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 rounded-full mb-6">
                  Orientation scolaire innovante
                </span>
                <h1 className="text-4xl lg:text-5xl font-extrabold text-on-surface leading-tight mb-6 font-plus-jakarta">
                  Découvrez vos{" "}
                  <span className="text-secondary">talents cachés</span> avec la
                  théorie des intelligences multiples
                </h1>
                <p className="text-lg text-on-surface-variant mb-10 max-w-lg">
                  Notre plateforme d'orientation scolaire personnalisée analyse
                  vos forces cognitives pour vous guider vers les filières et
                  métiers qui correspondent le mieux à votre profil unique.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    className="inline-flex justify-center items-center px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-container hover:-translate-y-0.5 transition-all"
                    href="/inscription"
                  >
                    Commencer le test
                  </Link>
                  <Link
                    className="inline-flex justify-center items-center px-8 py-4 bg-white border-2 border-surface-container-highest text-on-surface font-bold rounded-xl hover:bg-surface-container-low transition-all"
                    href="/a-propos"
                  >
                    En savoir plus
                  </Link>
                </div>
              </div>
              {/* Graphic/Illustration */}
              <div className="relative flex justify-center items-center">
                <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
                  <Image
                    alt="Théorie des Intelligences Multiples Diagram"
                    className="w-full h-auto object-contain z-10"
                    src="https://lh3.googleusercontent.com/aida/ADBb0uhQwxj5zCWgSmBPxnBdzb4q7WaQXYPkggTipAh3_qarv0m3zqiDTBYzZuO90wwSC6Pu2FxODYq8iRDq_grj4jOv6hBn7nSmT5ZKHgCKtZFEURVDn5_pNF95Fo60t0itUYYIy8mr9MzQbOYtMpU44JnuxkHzx20wrAiBug_2dY7U2JHFQ-Z6lJ2wqRxmlLBgZUL8nIjYDtx9n4wYmU23QZu43wTtvNbR03GRztN-dG-gkOrbPm9NYoljZ_Rj-fQ5xQziZjyplKI"
                    width={800}
                    height={800}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl font-extrabold text-on-surface mb-4 font-plus-jakarta">
                Fonctionnalités principales
              </h2>
              <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
                Découvrez comment notre plateforme peut vous aider à mieux
                comprendre vos talents et à faire des choix d'orientation
                éclairés.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-container-highest hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-3 font-plus-jakarta">
                  Tests d'intelligences multiples
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Évaluez vos différentes formes d'intelligence grâce à nos
                  tests interactifs basés sur la théorie de Gardner.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-container-highest hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center mb-6">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-3 font-plus-jakarta">
                  Profilage personnalisé
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Visualisez vos forces et vos talents sous forme de graphiques
                  détaillés et faciles à comprendre.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-container-highest hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-yellow-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-3 font-plus-jakarta">
                  Base de données éducative
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Accédez à un référentiel complet de filières, formations et
                  métiers correspondant à vos intelligences dominantes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-white/10 rounded-full"></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 font-plus-jakarta">
              Prêt à découvrir votre profil d'intelligence ?
            </h2>
            <p className="text-lg text-white/80 mb-10">
              Commencez dès maintenant votre parcours vers une orientation
              scolaire qui correspond vraiment à qui vous êtes.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                className="w-full sm:w-auto px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-surface-container-low transition-colors shadow-xl"
                href="/inscription"
              >
                S'inscrire et faire le test
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
