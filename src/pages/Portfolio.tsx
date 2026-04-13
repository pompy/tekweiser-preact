// routes/portfolio.tsx

export  function Portfolio() {
  const projects = [
    {
      title: "Vortex Fintech App",
      category: "Mobile Development",
      stat: "+140% Growth",
      img: "/images/work1.jpg",
      desc: "A complete digital overhaul for a Series A fintech startup, focusing on automated scaling and user retention."
    },
    {
      title: "Nexus Cloud Engine",
      category: "Infrastructure",
      stat: "12ms Latency",
      img: "/images/work2.jpg",
      desc: "Optimizing backend architecture for high-frequency trading platforms requiring sub-millisecond precision."
    },
    {
      title: "Apeiron Marketplace",
      category: "Web Application",
      stat: "2.4M Users",
      img: "/images/work3.jpg",
      desc: "Global platform deployment with a focus on user acquisition strategy and seamless multi-currency transactions."
    },
    {
      title: "Titan CRM",
      category: "SaaS",
      stat: "Zero Friction",
      img: "/images/work1.jpg", // Reuse or add work4.jpg
      desc: "A custom-built enterprise CRM designed to manage complex B2B sales cycles with AI-driven insights."
    }
  ];

  return (
    <main class="bg-white">
      {/* Page Header */}
      <section class="py-24 border-b border-black/5 bg-slate-50">
        <div class="container mx-auto px-6">
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
            Selected <span class="text-pink-600">Work</span>
          </h1>
          <p class="text-xl md:text-2xl text-gray-500 max-w-2xl leading-relaxed uppercase tracking-widest">
            A showcase of software that feels like magic. High-end strategy meets pixel-perfect execution.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section class="py-24">
        <div class="container mx-auto px-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            {projects.map((project) => (
              <div class="group cursor-pointer">
                {/* Image Container */}
                <div class="relative overflow-hidden rounded-3xl bg-gray-100 aspect-[16/10] mb-8 border border-black/5">
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
                  />
                  <div class="absolute top-6 left-6">
                    <span class="bg-white text-black text-[10px] font-black px-4 py-2 uppercase tracking-widest border border-black/10">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div class="flex items-baseline gap-4 mb-4">
                  <span class="text-4xl lg:text-5xl font-black tracking-tighter text-black">
                    {project.stat}
                  </span>
                  <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Impact
                  </span>
                </div>
                
                <h3 class="text-3xl font-black uppercase tracking-tight mb-4 group-hover:text-pink-600 transition-colors">
                  {project.title}
                </h3>
                
                <p class="text-gray-500 text-lg leading-relaxed max-w-xl">
                  {project.desc}
                </p>

                <div class="mt-8 flex items-center gap-2 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                  View Case Study <span class="text-pink-600">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section class="bg-blue-600 py-32 text-white">
        <div class="container mx-auto px-6 text-center">
          <h2 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
            Have a project <br/> in <span class="text-pink-300 italic">mind?</span>
          </h2>
          <p class="text-blue-100 text-xl mb-12 uppercase tracking-widest font-medium">
            Let's build something extraordinary together.
          </p>
          <a href="/contact" class="inline-block bg-white text-black px-12 py-6 text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
            Start a Conversation
          </a>
        </div>
      </section>
    </main>
  );
}