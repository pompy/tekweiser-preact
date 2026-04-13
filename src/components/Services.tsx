// components/Services.tsx

interface ServiceItem {
  title: string;
  subtitle: string;
  desc: string;
  img: string;
  link: string;
  reverse?: boolean;
  extraPoints: string[];
}

export default function Services() {
  const serviceList: ServiceItem[] = [
    {
      title: "Tailor-Made Applications",
      subtitle: "Enterprise Software",
      desc: "Custom web software built for your enterprise. A combination of web and mobile for wider reach and seamless cross-platform synchronization.",
      img: "/images/applications.png",
      link: "/services#applications",
      extraPoints: ["Real-time Data Sync", "Scalable Microservices", "Legacy System Migration"]
    },
    {
      title: "Web Design & SEO",
      subtitle: "Visual Architecture",
      desc: "The face of your company. We build high-impact, zero-hydration websites that prioritize essential information for your customers and performance for search engines.",
      img: "/images/webdesign.png",
      link: "/services#design",
      reverse: true,
      extraPoints: ["Sub-second Load Times", "Brutalist Design Aesthetic", "Technical SEO Audits"]
    },
    {
      title: "Mobile Apps",
      subtitle: "Native Innovation",
      desc: "Computer software designed to run on mobile devices. We develop rapid prototypes that evolve into high-fidelity, production-ready realities.",
      img: "/images/mobileapps.png",
      link: "/services#mobile",
      extraPoints: ["iOS & Android Parity", "Offline-First Logic", "Intuitive UX/UI Architecture"]
    },
    {
      title: "AI Agent Orchestration",
      subtitle: "The 2026 Frontier",
      desc: "Autonomous systems that reason and execute. We build multi-agent workflows using CrewAI to automate complex business processes without human friction.",
      img: "/images/applications.png", // Reuse or add a robot/AI icon image
      link: "/technology#ai",
      reverse: true,
      extraPoints: ["CrewAI Integration", "Autonomous Support Agents", "LLM Fine-tuning"]
    }
  ];

  return (
    <section class="bg-white py-32 overflow-hidden border-y border-black/5">
      <div class="container mx-auto px-6">
        <div class="space-y-40 md:space-y-56">
          {serviceList.map((s) => (
            <div class={`flex flex-col ${s.reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-16 lg:gap-32`}>
              
              {/* Visual Column */}
              <div class="flex-1 w-full group">
                <div class="relative bg-slate-50 p-12 border border-black/5 overflow-hidden">
                  <img 
                    src={s.img} 
                    alt={s.title} 
                    class="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Content Column */}
              <div class="flex-1 text-left">
                <div class="flex items-center gap-4 mb-6">
                  <div class="w-12 h-0.5 bg-pink-600"></div>
                  <span class="text-blue-600 font-black text-[10px] tracking-[0.4em] uppercase">{s.subtitle}</span>
                </div>
                
                <h2 class="text-4xl md:text-6xl font-black mb-8 uppercase leading-none tracking-tighter">
                  {s.title}
                </h2>
                
                <p class="text-slate-500 leading-relaxed text-xl md:text-2xl mb-10">
                  {s.desc}
                </p>

                {/* Extra Value Points - The "Pro" touch */}
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  {s.extraPoints.map(point => (
                    <li class="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-black/60">
                      <span class="w-1.5 h-1.5 bg-pink-600 rounded-full"></span>
                      {point}
                    </li>
                  ))}
                </ul>
                
                <div class="flex flex-wrap gap-4">
                  <a 
                    href={s.link} 
                    class="inline-block bg-black text-white px-10 py-5 text-xs font-black uppercase tracking-[0.2em] border border-black hover:bg-transparent hover:text-black transition-all"
                  >
                    Explore More
                  </a>
                  <a 
                    href="/contact" 
                    class="inline-block px-10 py-5 text-xs font-black uppercase tracking-[0.2em] border border-black/10 hover:border-black transition-all"
                  >
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}