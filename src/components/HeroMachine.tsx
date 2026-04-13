import { useEffect } from "preact/hooks";

export default function HeroMachine() {
  useEffect(() => {
    const hero = document.getElementById('hero-machine');
    const brightColors = ['bg-blue-500', 'bg-emerald-400', 'bg-violet-500', 'bg-amber-400', 'bg-rose-500', 'bg-cyan-400', 'bg-lime-400', 'bg-fuchsia-500'];
    let lastScrollPos = 0;

    const onScroll = () => {
      const current = window.scrollY;
      if (Math.abs(current - lastScrollPos) > 50) {
        hero?.classList.remove('bg-white', ...brightColors);
        const randomColor = brightColors[Math.floor(Math.random() * brightColors.length)];
        hero?.classList.add(randomColor);
        lastScrollPos = current;
      }
      if (current < 10) {
        hero?.classList.remove(...brightColors);
        hero?.classList.add('bg-white');
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div id="hero-machine" class="relative overflow-hidden bg-white transition-colors duration-700">
      <div class="absolute inset-0 opacity-[0.15] pointer-events-none">
        <div class="grid grid-cols-12 md:grid-cols-20 grid-rows-10 gap-0.5 w-full h-full p-1">
          <div class="col-start-2 row-start-3 bg-red-600 aspect-square animate-machine-x rounded-sm"></div>
          <div class="col-start-10 row-start-5 bg-blue-600 aspect-square animate-machine-x rounded-sm"></div>
          <div class="col-start-5 row-start-1 bg-emerald-500 aspect-square animate-machine-y rounded-sm"></div>
          <div class="col-start-8 row-start-8 bg-purple-600 aspect-square animate-machine-y rounded-sm"></div>
        </div>
      </div>
      <div class="relative z-10 py-32 md:py-48 text-center px-6">
        <div class="container mx-auto max-w-5xl">
          <h1 class="text-6xl md:text-8xl font-black mb-8 leading-[0.85] tracking-tighter uppercase">
            Bringing Your <span class="text-transparent" style="-webkit-text-stroke: 2px black;">Ideas</span> <br />Into Reality
          </h1>
          <p class="text-lg md:text-xl font-medium mb-12 max-w-2xl leading-relaxed uppercase tracking-widest mx-auto text-gray-800">
            Tailor-made apps, websites, web applications and more
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button class="group relative bg-black text-white px-12 py-6 text-xs font-black uppercase tracking-widest transition-all hover:pr-16">
              Explore More <span class="absolute right-6 opacity-0 group-hover:opacity-100 transition-all">→</span>
            </button>
            <button class="px-12 py-6 text-xs font-black uppercase tracking-widest border-2 border-black hover:bg-black hover:text-white transition-colors">Our Work</button>
          </div>
        </div>
      </div>
    </div>
  );
}