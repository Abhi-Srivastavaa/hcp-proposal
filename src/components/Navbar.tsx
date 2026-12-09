export function Navbar() {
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
            href="#targeting"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Targeting
          </a>
          <a
            href="#videos"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Videos
          </a>
          <a
            href="#investment"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Investment
          </a>
          <a
            href="#roadmap"
            className="hover:text-[#0C0C0F] hover:underline underline-offset-4 decoration-[#E10615] transition-colors whitespace-nowrap shrink-0"
          >
            Roadmap
          </a>
        </nav>
      </div>
    </header>
  );
}
