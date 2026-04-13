// routes/technology.tsx
import Capabilities from "../components/Capabilities.tsx";
export  function Technology() {
  const techStacks = [
    { name: "MERN / MEVN", desc: "Full-stack JavaScript with MongoDB, Express, React/Vue, and Node.js for modern, real-time apps.", icon: "fa-js" },
    { name: "LAMP Stack", desc: "The classic, reliable foundation using Linux, Apache, MySQL, and PHP for robust web solutions.", icon: "fa-php" },
    { name: "JAMstack", desc: "Modern web architecture for fast, secure, and easily scalable sites using static generators.", icon: "fa-bolt" },
    { name: ".NET STACK", desc: "Enterprise-grade applications built on the powerful Microsoft ecosystem.", icon: "fa-windows" },
    { name: "Django / Flask", desc: "Python-based frameworks for data-heavy applications and rapid AI integration.", icon: "fa-python" }
  ];

  return (
    <main class="bg-white">
      {/* 1. Page Header */}
      <section class="py-24 md:py-32 border-b border-black/5 bg-slate-50">
        <div class="container mx-auto px-6">
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
            The <span class="text-pink-600">Stack</span> <br />
            Behind the <span class="text-transparent" style="-webkit-text-stroke: 2px black;">Magic</span>
          </h1>
          <p class="text-xl md:text-2xl text-gray-500 max-w-3xl leading-relaxed uppercase tracking-widest">
            We don't just write code; we architect systems. From legacy migrations to cutting-edge AI agents.
          </p>
        </div>
      </section>

      {/* 2. AI & Future Tech (Special Feature) */}
      <section class="py-24 bg-blue-600 text-white overflow-hidden">
        <div class="container mx-auto px-6">
          <div class="flex flex-col md:flex-row items-center gap-16">
            <div class="md:w-1/2">
              <span class="text-xs font-black tracking-[0.4em] text-pink-300 uppercase mb-4 block">New Frontier</span>
              <h2 class="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
                AI Agents & <br/> Autonomous Systems
              </h2>
              <p class="text-blue-100 text-xl leading-relaxed mb-8">
                We specialize in building autonomous AI agents using frameworks like <strong>CrewAI</strong>. 
                Whether it's custom runtimes or LLM-driven process automation, we bring the 2026 AI landscape to your enterprise.
              </p>
              <div class="flex gap-4">
                <span class="px-4 py-2 border border-white/20 text-xs font-bold uppercase tracking-widest">CrewAI</span>
                <span class="px-4 py-2 border border-white/20 text-xs font-bold uppercase tracking-widest">LLM Ops</span>
                <span class="px-4 py-2 border border-white/20 text-xs font-bold uppercase tracking-widest">Autonomous Workflow</span>
              </div>
            </div>
            <div class="md:w-1/2 relative">
              <div class="p-12 border-2 border-white/10 rounded-full animate-pulse">
                <div class="p-12 border-2 border-white/20 rounded-full">
                  <i class="fas fa-brain text-8xl text-pink-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

<Capabilities />

      {/* 3. Core Capabilities Grid */}
      <section class="py-24">
        <div class="container mx-auto px-6">
          <h3 class="text-center text-xs font-black tracking-[0.5em] uppercase text-gray-400 mb-20">Our Technical Ecosystem</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {techStacks.map(stack => (
              <div class="p-8 border border-black/5 hover:border-pink-600 transition-all duration-500 group">
                <div class="mb-6 text-2xl group-hover:scale-110 transition-transform duration-500">
                  <i class={`fab ${stack.icon} text-gray-300 group-hover:text-pink-600`}></i>
                </div>
                <h4 class="text-2xl font-black uppercase mb-4">{stack.name}</h4>
                <p class="text-gray-500 leading-relaxed uppercase text-sm tracking-wider">
                  {stack.desc}
                </p>
              </div>
            ))}
            
            {/* Custom Fresh/Deno highlight */}
            <div class="p-8 border border-black/5 hover:border-pink-600 transition-all duration-500 group">
              <div class="mb-6"><i class="fas fa-rocket text-pink-600"></i></div>
              <h4 class="text-2xl font-black uppercase mb-4">Fresh & Deno</h4>
              <p class="text-gray-400 leading-relaxed uppercase text-sm tracking-wider">
                We use the latest JIT compilation engines to deliver websites with zero build steps and perfect SEO.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Bottom "Ready" Banner */}
      <div class="bg-pink-100 py-20 border-y border-black/5">
        <div class="container mx-auto px-6 text-center">
            <h2 class="text-3xl font-black uppercase tracking-tighter">
                Want to know if we support your specific requirement?
            </h2>
            <br />
            <a href="/contact" class="text-xs font-black uppercase tracking-widest border-b-2 border-black pb-1 hover:text-pink-600 hover:border-pink-600 transition-all">
                Download Full Tech Sheet <i class="fas fa-download ml-2"></i>
            </a>
        </div>
      </div>
    </main>
  );
}