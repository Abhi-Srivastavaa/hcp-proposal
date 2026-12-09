export function Footer() {
  return (
    <footer className="bg-[#F7F7F8] text-zinc-600 border-t border-zinc-200 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-xs text-zinc-500">
          Cardiology HCP Video &amp; Meta Marketing Proposal · Confidential
        </p>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#strategy" className="hover:text-[#0C0C0F] transition-colors">
            Strategy
          </a>
          <a href="#targeting" className="hover:text-[#0C0C0F] transition-colors">
            Targeting
          </a>
          <a href="#videos" className="hover:text-[#0C0C0F] transition-colors">
            Programme
          </a>
          <a href="#investment" className="hover:text-[#0C0C0F] transition-colors">
            Commercials
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print font-medium text-[#0C0C0F] underline underline-offset-4 decoration-[#E10615] cursor-pointer"
          >
            Print / Save PDF
          </button>
        </div>
      </div>
    </footer>
  );
}
