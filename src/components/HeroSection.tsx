import { Printer } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="top" className="bg-white text-[#0C0C0F] border-b border-zinc-200">
      <div className="pt-12 pb-12 md:pt-16 md:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-200">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span className="font-semibold text-[#E10615]">Marketing Proposal</span>
            <span aria-hidden="true">·</span>
            <span>Facebook &amp; Instagram</span>
            <span aria-hidden="true">·</span>
            <span>Cardiology &amp; Physician Engagement (India)</span>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-zinc-700 bg-[#F7F7F8] border border-zinc-200 rounded-lg hover:bg-zinc-200/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#E10615]" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>

        <div className="mt-10 max-w-3xl">
          <h1 className="font-editorial text-[clamp(2.4rem,4.2vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-[#0C0C0F] [text-wrap:balance]">
            Earning a cardiologist’s attention
          </h1>
          <p className="mt-5 text-base md:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            A video-first programme: 20 clinical videos a month, lead-generation ads and an
            always-on awareness campaign, built for cardiologists and physicians across India.
          </p>
        </div>

        {/* Crisp Crimson ECG Waveform Divider */}
        <div className="mt-10 mb-10" aria-hidden="true">
          <svg
            viewBox="0 0 1200 90"
            className="w-full h-12 md:h-14 overflow-visible"
            fill="none"
          >
            <path
              d="M0 52 H155 L170 42 L184 52 H230 L248 12 L266 78 L284 52 H336 C352 36 372 36 388 52 H510 L525 42 L539 52 H585 L603 12 L621 78 L639 52 H691 C707 36 727 36 743 52 H865 L880 42 L894 52 H940 L958 12 L976 78 L994 52 H1046 C1062 36 1082 36 1098 52 H1200"
              stroke="rgba(225, 6, 21, 0.16)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0 52 H155 L170 42 L184 52 H230 L248 12 L266 78 L284 52 H336 C352 36 372 36 388 52 H510 L525 42 L539 52 H585 L603 12 L621 78 L639 52 H691 C707 36 727 36 743 52 H865 L880 42 L894 52 H940 L958 12 L976 78 L994 52 H1046 C1062 36 1082 36 1098 52 H1200"
              stroke="#E10615"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ecg-trace"
            />
          </svg>
        </div>

        {/* Proposal Document Summary Matrix (No Budget Figures) */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-zinc-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 bg-[#F7F7F8]">
          <div className="p-5">
            <dt className="text-xs font-medium text-zinc-500">Target Audience</dt>
            <dd className="mt-1.5 text-sm font-semibold text-[#0C0C0F]">
              Cardiologists, Consulting Physicians &amp; GPs
            </dd>
            <dd className="mt-1 text-xs text-zinc-500">Pan-India, from day one</dd>
          </div>
          <div className="p-5">
            <dt className="text-xs font-medium text-zinc-500">Content Output</dt>
            <dd className="mt-1.5 font-mono text-lg font-semibold text-[#0C0C0F] tabular-nums">
              20 videos / month
            </dd>
            <dd className="mt-1 text-xs text-zinc-500">6 structured clinical series</dd>
          </div>
          <div className="p-5">
            <dt className="text-xs font-medium text-zinc-500">Campaign Structure</dt>
            <dd className="mt-1.5 font-mono text-lg font-semibold text-[#0C0C0F] tabular-nums">
              2 Meta campaigns
            </dd>
            <dd className="mt-1 text-xs text-zinc-500">Awareness + NMC lead form</dd>
          </div>
          <div className="p-5">
            <dt className="text-xs font-medium text-zinc-500">Compliance Standard</dt>
            <dd className="mt-1.5 text-sm font-semibold text-[#0C0C0F]">
              UCPMP 2024 &amp; Meta Policy
            </dd>
            <dd className="mt-1 text-xs text-zinc-500">Unbranded public education</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
