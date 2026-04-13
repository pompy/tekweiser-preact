// routes/services.tsx

import ServiceComponent from "../components/Services.tsx";

export  function Services() {
  return (
    <main class="bg-white">
      {/* 1. Hero / Header */}
      <section class="py-24 md:py-32 border-b border-black/5 bg-slate-50">
        <div class="container mx-auto px-6">
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
            Expert <span class="text-pink-600">Solutions</span> <br />
            For Modern <span class="text-transparent" style="-webkit-text-stroke: 2px black;">Scale</span>
          </h1>
          <p class="text-xl md:text-2xl text-gray-500 max-w-3xl leading-relaxed uppercase tracking-widest">
            We provide the technical backbone for your enterprise, from initial prototype to global deployment.
          </p>
        </div>
      </section>


<ServiceComponent/>
      

      {/* 3. The Process Section */}
      <section class="py-24 bg-black text-white">
        <div class="container mx-auto px-6 text-center">
          <h2 class="text-xs font-black tracking-[0.5em] uppercase text-gray-500 mb-16">The Tekweiser Workflow</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ProcessStep num="01" title="Discover" desc="Deep research and thorough analysis." />
            <ProcessStep num="02" title="Prototype" desc="Quick rough prototype development." />
            <ProcessStep num="03" title="Engineer" desc="Latest architecture & agile sprints." />
            <ProcessStep num="04" title="Deploy" desc="Launch at the speed of business." />
          </div>
        </div>
      </section>

      {/* 4. Bottom Banner */}
      <section class="py-32 bg-pink-300 text-black text-center">
        <div class="container mx-auto px-6">
          <h2 class="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">Ready to automate?</h2>
          <p class="text-lg font-bold uppercase tracking-widest mb-12 opacity-70">Experience software that feels like magic.</p>
          <a href="/contact" class="bg-black text-white px-12 py-6 text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
            Start Your Project
          </a>
        </div>
      </section>
    </main>
  );
}

function ProcessStep({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div class="group border border-white/10 p-10 hover:border-pink-600 transition-colors">
      <span class="text-pink-600 font-mono text-sm block mb-4 tracking-widest">{num}</span>
      <h3 class="text-2xl font-black uppercase mb-4">{title}</h3>
      <p class="text-gray-400 text-sm tracking-wide leading-relaxed">{desc}</p>
    </div>
  );
}