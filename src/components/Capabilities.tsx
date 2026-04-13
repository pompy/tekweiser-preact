// components/CapabilitiesRow.tsx

interface CapabilityRowProps {
  index: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  icon: string;
  imagePath: string;
  reverse?: boolean;
  link?: string;
  accentColor: string;
}

export default function CapabilitiesRow() {
  const items: CapabilityRowProps[] = [
    {
      index: "01",
      title: "Frontend Engineering",
      subtitle: "The Graphical User Interface (GUI)",
      desc: "Architecting complex, responsive applications with zero-hydration and resumability. We build lightning-fast interfaces using React.js, Vue.js, and Fresh, ensuring top-tier SEO and user engagement.",
      tags: ["React.js", "Vue.js", "Fresh/Deno", "Tailwind CSS", "Three.js"],
      icon: "fa-laptop-code",
      imagePath: "/images/applications.png",
      accentColor: "text-blue-600",
    },
    {
      index: "02",
      title: "AI & Autonomous Agents",
      subtitle: "Machine Intelligence & Automation",
      desc: "Beyond simple LLMs. We engineer autonomous multi-agent systems using CrewAI and LangChain. We automate complex business workflows that reason, plan, and execute tasks independently.",
      tags: ["CrewAI", "LangChain", "LLM Ops", "OpenAI", "Vector DBs"],
      icon: "fa-robot",
      imagePath: "/images/mobileapps.png",
      reverse: true,
      accentColor: "text-pink-600",
    },
    {
      index: "03",
      title: "Backend & Cloud Native",
      subtitle: "Server-Side & Scalable Logic",
      desc: "Building the invisible backbone of the web. We specialize in high-concurrency APIs, microservices, and serverless architecture using Node.js, Go, and PHP 8.4+ (Laravel/Slim).",
      tags: ["Node.js", "Go", "Laravel", "PostgreSQL", "Redis"],
      icon: "fa-server",
      imagePath: "/images/webdesign.png",
      accentColor: "text-emerald-500",
    },
    {
      index: "04",
      title: "Cloud-Native & DevOps",
      subtitle: "Deployment & Infrastructure",
      desc: "Infrastructure as code (IaC) for zero-downtime scaling. We manage automated deployment pipelines, containerization, and cloud security to ensure your app is always live and secure.",
      tags: ["Docker", "Kubernetes", "AWS/Azure", "CI/CD", "Terraform"],
      icon: "fa-cloud",
      imagePath: "/images/applications.png", 
      reverse: true,
      accentColor: "text-purple-600",
    },
    {
      index: "05",
      title: "CMS & eCommerce",
      subtitle: "Digital Storefronts & Content",
      desc: "Empowering commerce with customized Headless CMS and eCommerce engines. From Shopify VIP setups to complex WooCommerce builds, we provide full control over your digital assets.",
      tags: ["Shopify", "Headless CMS", "WordPress", "Magento"],
      icon: "fa-shopping-cart",
      imagePath: "/images/webdesign.png",
      accentColor: "text-amber-500",
      link: "/services#cms"
    }
  ];

  return (
    <section class="bg-white py-20 overflow-hidden">
      <div class="container mx-auto px-6">
        <div class="mb-24">
          <h2 class="text-xs font-black tracking-[0.5em] uppercase text-gray-400 mb-4">Core Competencies</h2>
          <h3 class="text-5xl md:text-7xl font-black uppercase tracking-tighter">
            Architecting the <span class="text-pink-600">Future.</span>
          </h3>
        </div>

        <div class="space-y-32 md:space-y-48">
          {items.map((item) => (
            <div class={`flex flex-col ${item.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-24`}>
              
              {/* Image Column */}
              <div class="flex-1 w-full group">
                <div class="relative bg-slate-50 p-8 md:p-12 border border-black/5 overflow-hidden">
                  <div class="absolute top-0 left-0 p-6 text-7xl font-black text-black/[0.03] select-none uppercase tracking-tighter">
                    {item.index}
                  </div>
                  <img 
                    src={item.imagePath} 
                    alt={item.title} 
                    class="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Text Column */}
              <div class="flex-1">
                <div class="flex items-center gap-4 mb-6">
                  <div class={`w-12 h-[2px] bg-black group-hover:bg-pink-600 transition-colors`}></div>
                  <span class={`${item.accentColor} font-black text-xs tracking-[0.3em] uppercase`}>{item.subtitle}</span>
                </div>
                
                <h4 class="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-8">
                  {item.title}
                </h4>
                
                <p class="text-gray-500 text-xl leading-relaxed mb-10">
                  {item.desc}
                </p>

                <div class="flex flex-wrap gap-3 mb-12">
                  {item.tags.map(tag => (
                    <span class="px-4 py-2 bg-black text-white text-[9px] font-black uppercase tracking-widest border border-black hover:bg-white hover:text-black transition-all">
                      {tag}
                    </span>
                  ))}
                </div>

                {item.link ? (
                  <a href={item.link} class="group inline-flex items-center gap-4 text-xs font-black uppercase tracking-widest">
                    View Case Study 
                    <span class="w-10 h-10 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                      <i class="fas fa-arrow-right"></i>
                    </span>
                  </a>
                ) : (
                    <a href="/contact" class="text-xs font-black uppercase tracking-widest border-b-2 border-black pb-1 hover:text-pink-600 hover:border-pink-600 transition-all">
                        Inquire about {item.title}
                    </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}