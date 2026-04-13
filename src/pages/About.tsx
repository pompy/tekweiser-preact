export function About() {
  return (
    <main class="bg-white">
      {/* 1. Page Header Section */}
      <section class="py-24 md:py-32 border-b border-black/5 bg-slate-50">
        <div class="container mx-auto px-6">
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
            Our <span class="text-pink-600">Story</span> & <br />
            <span class="text-transparent" style="-webkit-text-stroke: 2px black;">Mission</span>
          </h1>
          <p class="text-xl md:text-2xl text-gray-500 max-w-3xl leading-relaxed uppercase tracking-widest">
            We are a team of creators, engineers, and dreamers dedicated to building 
            digital architecture that stands the test of time.
          </p>
        </div>
      </section>
	  
	  
	      {/* 2. The Core Philosophy Section */}
      <section class="py-24">
        <div class="container mx-auto px-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 class="text-4xl font-black uppercase mb-8">Elevating Your Digital Vision Since 2008</h2>
			  
              <p class="text-slate-600 text-xl leading-relaxed mb-6">
			  
			 With over 15 years of industry experience, we don’t just build software—we craft solutions rooted in deep expertise. Since our inception in July 2008, we’ve navigated the evolving tech landscape by learning from every project and industry shift, ensuring our clients receive the best of modern innovation.
   </p>

<h2  class="text-4xl font-black uppercase mb-8">Where Design Meets Data</h2>
              <p class="text-slate-600 text-xl leading-relaxed mb-6">
               Tekweiser was born at the intersection of aesthetic design and technical precision. Our mission is simple: to remove technical friction. We believe that software shouldn't just function; it should feel like magic for the end-user.
              </p>
			  
			  
			  
			  <h2  class="text-4xl font-black uppercase mb-8">Our Philosophy</h2>
              <p class="text-slate-600 text-xl leading-relaxed mb-6">
              We take the complexity out of technology so you can focus on what you do best. Let’s turn your vision into a seamless digital reality.
              </p>
			  
			  <h2  class="text-4xl font-black uppercase mb-8">Our Strategic Approach</h2>
              <p class="text-slate-600 text-xl leading-relaxed">
            Whether we are developing a tailor-made web application or a global-scale mobile platform, our methodology remains consistent:
              </p>
            </div>
            <div class="relative">
              {/* Placeholder for an office or team image */}
              <div class="aspect-square bg-pink-100 border border-black/5 flex items-center justify-center">
                 <i class="fas fa-microchip text-9xl text-pink-300"></i>
              </div>
              <div class="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 hidden md:block">
                <p class="font-black text-4xl tracking-tighter uppercase">Est. 2008</p>
              </div>
            </div>
          </div>
        </div>
      </section>
	  
	  
	        {/* 3. The Values (Grid) */}
      <section class="py-24 bg-slate-950 text-white">
        <div class="container mx-auto px-6">
          <h3 class="text-xs font-black tracking-[0.4em] uppercase text-blue-500 mb-12">Our Methodology</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
            <ValueCard 
              num="01" 
              title="Deep Research" 
              desc="We dive into your industry to understand the 'why' before we build the 'what.'" 
            />
            <ValueCard 
              num="02" 
              title="Optimized Budgeting" 
              desc="We ensure high-impact results without unnecessary overhead." 
            />
            <ValueCard 
              num="03" 
              title="Lightning-Fast Turnaround" 
              desc="We prioritize momentum, delivering robust solutions with speed and accuracy." 
            />     
          </div>
        </div>
      </section>


	    {/* 4. CTA Section */}
      <section class="py-32 text-center">
        <div class="container mx-auto px-6">
          <h2 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12">
            Ready to build <br/> the <span class="text-pink-600">future?</span>
          </h2>
          <a href="/contact" class="inline-block bg-black text-white px-12 py-6 text-xs font-black uppercase tracking-widest border border-black hover:bg-transparent hover:text-black transition-all">
            Get In Touch
          </a>
        </div>
      </section>
	  </main>
  );
}

// Helper component for the values section
function ValueCard({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div class="border-t border-white/10 pt-8">
      <span class="text-pink-600 font-mono text-sm block mb-4 tracking-widest">{num} —</span>
      <h4 class="text-3xl font-black uppercase mb-4 tracking-tighter">{title}</h4>
      <p class="text-gray-400 leading-relaxed uppercase text-sm tracking-wider">
        {desc}
      </p>
    </div>
  );
}