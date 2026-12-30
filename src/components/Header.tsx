import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#journey', id: 'journey', label: 'Timeline' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#certificates', id: 'certificates', label: 'Certificates' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#growth', id: 'growth', label: 'Growth' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const offset = window.scrollY + 180;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= offset) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7FAFE]/92 backdrop-blur-md border-b border-[#CBD8EC]/90">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg md:text-xl font-bold tracking-tight text-[#0F244A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2 rounded-sm"
        >
          Radhika Aggarwal
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3E5270]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#1E40AF] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2 rounded-sm ${
                  isActive
                    ? 'text-[#0F1F3D] after:w-full'
                    : 'hover:text-[#0F1F3D] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1E40AF] hover:bg-[#0F244A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F244A] hover:bg-[#DCE6F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#1E40AF] via-[#3B82F6] to-[#1D4ED8] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F7FAFE] border-b border-[#CBD8EC] px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-medium text-[#0F244A] border-b border-[#CBD8EC]/70 last:border-b-0 hover:text-[#1E40AF] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#1E40AF] hover:bg-[#0F244A] rounded-lg transition-colors"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
