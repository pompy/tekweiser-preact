// islands/Header.tsx
import { useState } from "preact/hooks";

export  function Header() {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        id="mobileOverlay" 
        class={`${isOpen ? "flex" : "hidden"} fixed inset-0 bg-white z-[9999] flex-col items-center justify-center gap-8 text-2xl font-bold uppercase`}
      >
        <button onClick={toggleMenu} class="absolute top-10 right-10 text-4xl">&times;</button>
        
        <a href="/" onClick={toggleMenu}>HOME</a>
        <a href="/about-us" onClick={toggleMenu}>ABOUT</a>
        <a href="/services" onClick={toggleMenu}>SERVICES</a>
        <a href="/technology" onClick={toggleMenu}>TECHNOLOGY</a>
        <a href="/portfolio" onClick={toggleMenu}>PORTFOLIO</a>
        <a href="/blog" onClick={toggleMenu}>BLOG</a>
        <a href="/contact" onClick={toggleMenu}>CONTACT</a>
      </div>

      <nav class="bg-pink-100 text-black py-6 border-b border-black/5 relative z-40">
        <div class="container mx-auto flex justify-between items-center px-6">
          <div class="w-24 md:w-32 lg:w-40">
            <a href="/"><img src="/images/logo.png" alt="Logo" /></a>
          </div>
          
          {/* Desktop Menu - Hardcoded */}
          <div class="hidden md:flex gap-8 text-[12px] font-black uppercase tracking-[0.2em] opacity-80">
            <a href="/" class="hover:text-pink-600 transition">HOME</a>
            <a href="/about-us" class="hover:text-pink-600 transition">ABOUT</a>
            <a href="/services" class="hover:text-pink-600 transition">SERVICES</a>
            <a href="/technology" class="hover:text-pink-600 transition">TECHNOLOGY</a>
            <a href="/portfolio" class="hover:text-pink-600 transition">PORTFOLIO</a>
            <a href="/blog" class="hover:text-pink-600 transition">BLOG</a>
            <a href="/contact" class="hover:text-pink-600 transition">CONTACT</a>
          </div>

          {/* Hamburger Trigger */}
          <button 
            onClick={toggleMenu} 
            class="md:hidden flex flex-col gap-1.5 p-2 bg-black/5"
            aria-label="Toggle Menu"
          >
            <div class="w-5 h-0.5 bg-black"></div>
            <div class="w-5 h-0.5 bg-black"></div>
          </button>
        </div>
      </nav>
    </>
  );
}