
import HeroMachine from "../components/HeroMachine.tsx";
import Work from "../components/Work.tsx";

export function Home() {
  return (
  <>
      <HeroMachine />

      {/* Why Us Section */}
      <section class="bg-slate-50 text-slate-900 py-32 border-y border-black/5">
        <div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard icon="fa-running" title="Quick" span="Turnaround" text='We understand it very well that "time is money". We deliver at the speed of your business.' />
          <FeatureCard icon="fa-brain" title="In-depth" span="Research" text="Every assignment requires thorough analysis. We dive deep so you can soar high." />
          <FeatureCard icon="fa-file-invoice-dollar" title="Optimized" span="Budgeting" text="Premium results at accessible price points. High-end strategy, zero waste." />
        </div>
      </section>

      {/* Service Blocks */}
      <ServiceBlock title="Tailor-Made Applications" img="/images/applications.png" text="Custom web software built for your enterprise. A combination of web and mobile for wider reach." />
      <ServiceBlock title="Web Design" img="/images/webdesign.png" text="The face of your company. Essential information for your customers." reverse />
      <ServiceBlock title="Mobile Apps" img="/images/mobileapps.png" text="Computer software designed to run on mobile devices. We develop prototypes and full realities." />

      {/* Magic Software Section */}
      <section class="py-20 bg-white">
        <div class="container mx-auto px-6 flex flex-col md:flex-row gap-12 items-center">
          <div class="md:w-3/5">
            <h2 class="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none mb-6"> We build <span class="text-pink-600">software</span> that feels like <span class="italic">magic.</span></h2>
            <p class="text-gray-500 leading-relaxed text-2xl">Based in the intersection of design and data, we help brands scale by removing technical friction.</p>
          </div>
          <div class="md:w-2/5 w-full">
            <ul class="space-y-4 border-l-2 border-black/5 pl-8 font-bold uppercase tracking-tight text-sm">
              <li class="flex items-center gap-3"><span class="w-2 h-2 bg-blue-600 rounded-full"></span> 24/7 Priority Support </li>
              <li class="flex items-center gap-3"><span class="w-2 h-2 bg-blue-600 rounded-full"></span> Latest Architecture </li>
              <li class="flex items-center gap-3"><span class="w-2 h-2 bg-blue-600 rounded-full"></span> Agile Sprint Cycles </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <div class="bg-pink-300 py-16 border-y border-black/5">
        <div class="container mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale font-black text-2xl tracking-tighter">
          <span>LAMP</span><span>MERN</span><span>JAMstack</span><span>.NET</span><span>Django</span>
        </div>
      </div>
	  
	  <Work/>

      {/* Testimonials */}
      <section class="bg-slate-950 py-24">
        <div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Review text="Happy to see our quick prototype. Recommended." role="Designer" />
          <Review text="Proactive and understood requirements very well." role="Head of Product" />
          <Review text="Professional, responsive, and quick. Satisfied." role="CEO" />
        </div>
      </section>

    </>
  );
}




// Sub-components for cleaner code
const FeatureCard = (p: any) => (
  <div class="group p-8 bg-white border border-transparent hover:border-black/10 rounded-3xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
    <i class={`fas ${p.icon} text-2xl`}></i>
    <h3 class="text-3xl font-black uppercase leading-none mb-4">{p.title}<br/><span class="text-pink-600">{p.span}</span></h3>
    <p class="text-gray-500 text-lg">{p.text}</p>
    <div class="mt-6 w-12 h-1 bg-black/10 group-hover:w-full group-hover:bg-blue-600 transition-all duration-700"></div>
  </div>
);

const ServiceBlock = (p: any) => (
  <div class={`${p.reverse ? 'bg-slate-50' : 'bg-white'} py-20`}>
    <div class={`container mx-auto px-6 flex flex-col ${p.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
      <div class="flex-1 w-full"><img src={p.img} /></div>
      <div class="flex-1 text-left">
        <h2 class="text-4xl font-black mb-6 uppercase leading-none">{p.title}</h2>
        <p class="text-slate-500 text-2xl leading-relaxed">{p.text}</p>
        <button class="mt-8 bg-black text-white px-10 py-5 text-xs font-black uppercase tracking-widest border border-black hover:bg-transparent hover:text-black transition" >Explore More</button>
      </div>
    </div>
  </div>
);


const Review = (p: any) => (
  <div class="group p-8 bg-white rounded-3xl transition-all hover:-translate-y-2">
    <div class="flex justify-between mb-6">
      <div class="text-yellow-400 flex gap-1"><i class="fas fa-star" /> <i class="fas fa-star" /> <i class="fas fa-star" /> <i class="fas fa-star" /> <i class="fas fa-star" /></div>
      <span class="bg-black text-white text-xs font-black px-3 py-1 rounded-full">5/5</span>
    </div>
    <p class="text-gray-800 text-lg italic mb-8">"{p.text}"</p>
    <div class="flex items-center gap-4 border-t pt-6 text-black">
      <div class="w-10 h-10 bg-black/5 rounded-full flex items-center justify-center font-black">C</div>
      <div><h4 class="font-black text-sm uppercase">Customer</h4><p class="text-blue-600 text-xs font-bold uppercase">{p.role}</p></div>
    </div>
  </div>
);
