import { Printer } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="top" className="bg-[#0C0C0F] text-white">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-20 md:pb-16">
        <div className="flex items-center justify-between gap-4 mb-10">
          <p className="text-xs font-semibold text-[#FF4D58]">
            Marketing Proposal · Facebook and Instagram
          </p>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-zinc-200 border border-white/15 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Save PDF</span>
          </button>
        </div>

        <div className="max-w-3xl">
          <h1 className="font-editorial text-[clamp(2.4rem,4.4vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
            Earning a cardiologist’s attention
          </h1>
          <p className="mt-5 text-base md:text-lg text-zinc-300 leading-relaxed max-w-2xl">
            A video-first programme: 20 videos a month, lead-generation ads and an always-on
            awareness campaign, built for cardiologists and physicians across India.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#strategy"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#E10615] hover:bg-[#B80511] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Explore the Strategy
            </a>
            <a
              href="#videos"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-zinc-200 border border-white/20 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Explore 20-Video Programme
            </a>
          </div>
        </div>

        {/* Crisp Crimson ECG Waveform Motif */}
        <div className="mt-12 mb-10" aria-hidden="true">
          <svg
            viewBox="0 0 1200 110"
            className="w-full h-16 md:h-20 overflow-visible"
            fill="none"
          >
            <path
              d="M0 64 H155 L170 54 L184 64 H230 L248 16 L266 92 L284 64 H336 C352 46 372 46 388 64 H510 L525 54 L539 64 H585 L603 16 L621 92 L639 64 H691 C707 46 727 46 743 64 H865 L880 54 L894 64 H940 L958 16 L976 92 L994 64 H1046 C1062 46 1082 46 1098 64 H1200"
              stroke="rgba(225, 6, 21, 0.22)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0 64 H155 L170 54 L184 64 H230 L248 16 L266 92 L284 64 H336 C352 46 372 46 388 64 H510 L525 54 L539 64 H585 L603 16 L621 92 L639 64 H691 C707 46 727 46 743 64 H865 L880 54 L894 64 H940 L958 16 L976 92 L994 64 H1046 C1062 46 1082 46 1098 64 H1200"
              stroke="#E10615"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ecg-trace"
            />
          </svg>
        </div>

        {/* Full-Width 3-Column Executive Summary Strip (No Budget Figures) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
          <div className="p-4 bg-[#141418] border border-white/10 rounded-lg">
            <p className="text-xs text-zinc-400">Monthly Video Output</p>
            <p className="mt-1 font-mono text-xl xl:text-[22px] font-semibold text-white tabular-nums tracking-tight whitespace-nowrap">
              20 videos
            </p>
            <p className="mt-1 text-xs text-zinc-400">Across 6 clinical series · Facebook &amp; Instagram</p>
          </div>
          <div className="p-4 bg-[#141418] border border-white/10 rounded-lg">
            <p className="text-xs text-zinc-400">Meta Funnel Architecture</p>
            <p className="mt-1 font-mono text-xl xl:text-[22px] font-semibold text-white tabular-nums tracking-tight whitespace-nowrap">
              2 campaigns
            </p>
            <p className="mt-1 text-xs text-zinc-400">Always-on awareness + NMC lead form</p>
          </div>
          <div className="p-4 bg-[#141418] border border-white/10 rounded-lg">
            <p className="text-xs text-zinc-400">Estimated Verified Leads</p>
            <p className="mt-1 font-mono text-xl xl:text-[22px] font-semibold text-white tabular-nums tracking-tight whitespace-nowrap">
              250–600 / mo
            </p>
            <p className="mt-1 text-xs text-zinc-400">Pan-India cardiologists &amp; physicians</p>
          </div>
        </div>
      </div>
    </section>
  );
}
