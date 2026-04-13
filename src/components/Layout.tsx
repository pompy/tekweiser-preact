import { useEffect } from 'preact/hooks';
import { Header } from './Header';

export function Layout({ children }: { children: any }) {
  // This updates the <head> section from within the component
  useEffect(() => {
    document.title = "TEKWEISER";
    
    // Adding Google Fonts dynamically if not in index.html
    if (!document.getElementById('google-fonts')) {
      const link = document.createElement('link');
      link.id = 'google-fonts';
      link.rel = 'stylesheet';
      link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600;700;800&family=JetBrains+Mono&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div class="min-h-screen flex flex-col font-sans">
      {/* Header is always visible */}
      <Header />

      {/* Main content area where Home or About will appear */}
      <main class="flex-grow">
        {children}
      </main>

      {/* Common Footer */}
      <footer class="bg-gray-900 text-white p-10">
        <div class="container mx-auto">
          <p>© 2026 TEKWEISER. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}