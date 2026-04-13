// routes/blog.tsx

export  function Blog() {
  const posts = [
    {
      id: 1,
      title: "The Shift to Autonomous AI Agents in 2026",
      category: "AI & FUTURE",
      date: "APR 10, 2026",
      excerpt: "Analyzing the shift from standard LLMs to autonomous agents in the modern SaaS landscape and how frameworks like CrewAI are leading the charge.",
      img: "/images/work1.jpg"
    },
    {
      id: 2,
      title: "Scaling Node.js Infrastructure for Enterprise",
      category: "ENGINEERING",
      date: "MAR 28, 2026",
      excerpt: "A deep dive into clustering, load balancing, and memory management for high-traffic enterprise applications.",
      img: "/images/work2.jpg"
    },
    {
      id: 3,
      title: "Why Zero-Trust Security is No Longer Optional",
      category: "SECURITY",
      date: "MAR 15, 2026",
      excerpt: "Our internal checklist for ensuring zero-trust security on every new deployment in an increasingly complex threat environment.",
      img: "/images/work3.jpg"
    },
    {
      id: 4,
      title: "The Death of Hydration: Why Fresh & Qwik Win",
      category: "WEB TECH",
      date: "FEB 22, 2026",
      excerpt: "Exploring the technical advantages of resumability and zero-hydration frameworks for SEO-heavy websites.",
      img: "/images/work1.jpg"
    }
  ];

  const featured = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <main class="bg-white">
      {/* 1. Page Header */}
      <section class="py-24 border-b border-black/5 bg-slate-50">
        <div class="container mx-auto px-6">
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
            Knowledge <br /><span class="text-pink-600">Resources</span>
          </h1>
          <p class="text-xl md:text-2xl text-gray-500 max-w-2xl leading-relaxed uppercase tracking-widest">
            Expert insights, technical documentation, and growth frameworks for modern engineering teams.
          </p>
        </div>
      </section>

      {/* 2. Featured Post */}
      <section class="py-20 border-b border-black/5">
        <div class="container mx-auto px-6">
          <div class="flex flex-col lg:flex-row gap-12 items-center">
            <div class="lg:w-3/5 overflow-hidden rounded-3xl aspect-video bg-gray-100">
              <img src={featured.img} class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
            <div class="lg:w-2/5">
              <span class="text-blue-600 font-black text-xs tracking-[0.4em] mb-4 block">{featured.category}</span>
              <h2 class="text-4xl font-black uppercase tracking-tighter mb-6 leading-tight hover:text-pink-600 cursor-pointer transition-colors">
                {featured.title}
              </h2>
              <p class="text-gray-500 text-lg mb-8 leading-relaxed italic">
                "{featured.excerpt}"
              </p>
              <div class="flex items-center justify-between pt-6 border-t border-black/5">
                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{featured.date}</span>
                <a href={`/blog/${featured.id}`} class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-all">
                  <i class="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Regular Posts Grid */}
      <section class="py-24">
        <div class="container mx-auto px-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
            {regularPosts.map(post => (
              <div class="group flex flex-col">
                <div class="relative overflow-hidden rounded-2xl aspect-[4/3] mb-8 bg-gray-50 border border-black/5">
                  <img src={post.img} class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <span class="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-3">{post.category}</span>
                <h3 class="text-2xl font-black uppercase tracking-tighter leading-tight mb-4 group-hover:text-pink-600 transition-colors">
                  {post.title}
                </h3>
                <p class="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                  {post.excerpt}
                </p>
                <div class="pt-6 border-t border-black/5 flex items-center justify-between">
                  <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">{post.date}</span>
                  <a href={`/blog/${post.id}`} class="text-[10px] font-black uppercase tracking-widest border-b border-black pb-1 hover:text-blue-600 hover:border-blue-600 transition-all">
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Newsletter / Subscription Banner */}
      <section class="py-24 bg-pink-100 border-y border-black/5">
        <div class="container mx-auto px-6 text-center">
          <h2 class="text-3xl font-black uppercase tracking-tighter mb-8">Get Technical Insights Delivered</h2>
          <div class="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="YOUR@EMAIL.COM" 
              class="flex-1 px-6 py-4 bg-white border border-black/10 focus:outline-none focus:border-black uppercase text-xs font-bold tracking-widest"
            />
            <button class="bg-black text-white px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-blue-600 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}