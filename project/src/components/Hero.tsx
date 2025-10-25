import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="acasa"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-radial-dark"
    >
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 z-10" />

      <div className="absolute inset-0 z-10 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
          Artă automotivă
        </h1>

        <p className="text-xl md:text-2xl text-neutral-300 mb-12 max-w-3xl mx-auto">
          Retrofit & personalizare auto de top, semnat ZOBY CUSTOMS.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('servicii')}
            className="group relative px-8 py-4 bg-silver-glow hover:shadow-silver-glow-lg text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex items-center space-x-2"
          >
            <span>Obține Estimare</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <button
            onClick={() => scrollToSection('galerie')}
            className="group relative px-8 py-4 bg-transparent border-2 border-silver hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum text-off-white-light font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex items-center space-x-2"
          >
            <span>Proiectele Noastre</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
