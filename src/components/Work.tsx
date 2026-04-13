export default function Work() {
  const projects = [
    { img: "work1.jpg", stat: "+140%", label: "Growth", title: "Vortex Fintech App", desc: "Complete digital transformation." },
    { img: "work2.jpg", stat: "12ms", label: "Latency", title: "Nexus Cloud Engine", desc: "Infrastructure optimization." },
    { img: "work3.jpg", stat: "2.4M", label: "Users", title: "Apeiron Marketplace", desc: "User acquisition strategy." },
  ];

  return (
    <section class="border-y border-black/5 bg-blue-600 text-white py-32">
      <div class="container mx-auto px-6">
        <div class="mb-16">
          <h2 class="text-5xl font-black tracking-tighter uppercase leading-none">
            <br/><span class="text-pink-600">Some Work</span>
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          {projects.map(p => (
            <div class="group cursor-pointer">
              <div class="relative overflow-hidden rounded-3xl bg-gray-100 aspect-[4/3] mb-6">
                <img src={`/images/${p.img}`} class="w-full h-full object-cover" />
              </div>
              <div class="flex items-baseline gap-2 mb-2">
                <span class="text-4xl font-black tracking-tighter text-black">{p.stat}</span>
                <span class="text-sm font-bold text-blue-600 uppercase tracking-widest">{p.label}</span>
              </div>
              <h3 class="text-xl font-black uppercase tracking-tight mb-2 group-hover:text-pink-600 transition-colors">
                {p.title}
              </h3>
              <p class="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}