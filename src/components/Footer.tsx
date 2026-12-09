export function Footer() {
  return (
    <footer className="bg-[#0C0C0F] text-zinc-400 border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="text-xs text-zinc-400">
          Cardiology HCP Video &amp; Meta Marketing Proposal
        </p>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#strategy" className="hover:text-white transition-colors">
            Strategy
          </a>
          <a href="#targeting" className="hover:text-white transition-colors">
            Targeting
          </a>
          <a href="#videos" className="hover:text-white transition-colors">
            Videos
          </a>
          <a href="#investment" className="hover:text-white transition-colors">
            Investment
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print text-zinc-300 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Print / Save PDF
          </button>
        </div>
      </div>
    </footer>
  );
}
