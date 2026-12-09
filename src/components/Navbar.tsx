import { useEffect, useState } from 'react';

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-editorial text-lg font-semibold tracking-tight text-[#0C0C0F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10615]"
        >
          Cardiology HCP Proposal
        </a>

        <nav
          aria-label="Proposal sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#strategy"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Strategy
          </a>
          <a
            href="#compliance"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Compliance
          </a>
          <a
            href="#targeting"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Targeting
          </a>
          <a
            href="#videos"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Programme
          </a>
          <a
            href="#investment"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Commercials
          </a>
        </nav>
      </div>
      <div className="h-[2px] w-full bg-zinc-100" aria-hidden="true">
        <div
          className="h-full bg-[#E10615] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
