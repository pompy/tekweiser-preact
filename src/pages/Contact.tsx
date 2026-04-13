// routes/contact.tsx

import ContactForm from "../components/ContactForm.tsx";
export  function Contact() {
  return (
    <main class="bg-white">
      {/* 1. Page Header */}
      <section class="py-24 border-b border-black/5 bg-slate-50">
        <div class="container mx-auto px-6 text-center">
          <h1 class="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
            Start the <br /><span class="text-pink-600">Conversation</span>
          </h1>
          <p class="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed uppercase tracking-widest">
            Let’s build software that feels like magic. Reach out for consultations, 
            partnerships, or technical inquiries.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section class="py-24">
        <div class="container mx-auto px-6">
          <div class="flex flex-col lg:flex-row gap-20">
            
            {/* Left Side: Contact Info */}
            <div class="lg:w-1/3 space-y-12">
              <div>
                <h3 class="text-xs font-black tracking-[0.4em] text-blue-600 uppercase mb-6">Our Location</h3>
                <p class="text-2xl font-black uppercase leading-tight">
                  Tekweiser, C 632, <br/>Siddhivinayak Tower,Makarba,<br />
                  Ahmedabad,<br />
                  Gujarat, India.
                </p>
              </div>

              <div>
                <h3 class="text-xs font-black tracking-[0.4em] text-blue-600 uppercase mb-6">Direct Channels</h3>
                <p class="text-xl font-bold uppercase tracking-widest mb-2">info@tekweiser.com</p>
                <p class="text-xl font-bold uppercase tracking-widest">+91 9924425336</p>
              </div>

              <div>
                <h3 class="text-xs font-black tracking-[0.4em] text-blue-600 uppercase mb-6">Social Logic</h3>
                <div class="flex gap-6 text-2xl">
                  <a href="#" class="hover:text-pink-600 transition-colors"><i class="fab fa-linkedin-in"></i></a>
                  <a href="#" class="hover:text-pink-600 transition-colors"><i class="fab fa-github"></i></a>
                  <a href="#" class="hover:text-pink-600 transition-colors"><i class="fab fa-x-twitter"></i></a>
                </div>
              </div>

              {/* Status Indicator */}
              <div class="p-6 bg-pink-100 border border-pink-200">
                <div class="flex items-center gap-3">
                  <span class="w-3 h-3 bg-green-500 rounded-full animate-ping"></span>
                  <span class="text-[10px] font-black uppercase tracking-widest">Currently Accepting New Projects</span>
                </div>
              </div>
            </div>

            {/* Right Side: The Form */}
            <div class="lg:w-2/3">
			
			<ContactForm/>
			
            
            </div>

          </div>
        </div>
      </section>

      {/* 3. Map / Location Image */}
      <section class="h-[400px] w-full bg-gray-200 grayscale opacity-50 hover:opacity-100 transition-opacity duration-700" style="display:none">
        <div class="w-full h-full flex items-center justify-center text-gray-400 uppercase font-black tracking-widest">
            {/* You can embed an iframe map here or use an image of Ahmedabad */}
            [ Interactive Map Area ]
        </div>
      </section>
    </main>
  );
}