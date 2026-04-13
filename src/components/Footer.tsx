export default function Footer() {
  const footerLinks = ["Platform", "Index", "Contact"];

  return (
    <footer class="bg-slate-350 text-black py-20 border-t border-black/5">
      <div class="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
        <div>
          <h2 class="text-2xl font-black tracking-tighter uppercase mb-6">TEKWEISER</h2>
          <p class="text-[10px] font-black opacity-30 uppercase tracking-widest leading-loose">
            Automating the digital architecture of the next generation.
          </p>
        </div>
        
        {["Sitemap", "Resources", "Support"].map((section) => (
          <div>
            <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">{section}</h4>
            <ul class="space-y-4 text-[10px] font-black uppercase tracking-widest opacity-70">
              {footerLinks.map(link => (
                <li class="hover:text-blue-600 transition cursor-pointer">{link}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div class="container mx-auto px-6 pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between gap-4 opacity-30 text-[9px] font-black uppercase tracking-[0.4em]">
        <p>© 2026 Tekweiser</p>
      </div>
    </footer>
  );
}