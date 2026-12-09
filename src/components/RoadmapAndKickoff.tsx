import { KICKOFF_CHECKLIST, ROADMAP_MONTHS } from '../data/proposalData';

export function RoadmapAndKickoff() {
  return (
    <div>
      {/* Section 08: First 90 Days */}
      <section id="roadmap" className="scroll-mt-20 py-14 border-b border-zinc-200">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">08</span>
          <p className="text-xs font-semibold text-zinc-500">First 90 Days &amp; Reporting</p>
        </div>

        <h2 className="mt-3 font-editorial text-2xl md:text-3xl font-semibold text-[#0C0C0F]">
          Launch, optimise, scale
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ROADMAP_MONTHS.map((m) => (
            <div key={m.month} className="bg-[#F7F7F8] border border-zinc-200 rounded-xl p-6">
              <p className="text-xs font-semibold text-[#E10615]">{m.month}</p>
              <h3 className="mt-1.5 text-lg font-semibold text-[#0C0C0F]">{m.title}</h3>
              <ul className="mt-3.5 space-y-2 text-sm text-zinc-600">
                {m.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-[#E10615] font-mono text-xs mt-1" aria-hidden="true">
                      •
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-white border border-zinc-200 rounded-xl p-5">
          <p className="text-sm text-zinc-700 leading-relaxed">
            <strong className="font-semibold text-[#0C0C0F]">Reported every month:</strong> reach ·
            video views · leads · cost per lead · share of verified doctors. A weekly snapshot goes
            out in between.
          </p>
        </div>
      </section>

      {/* Section 09: Next Steps */}
      <section id="next-steps" className="scroll-mt-20 py-14">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">09</span>
          <p className="text-xs font-semibold text-zinc-500">Next Steps</p>
        </div>

        <h2 className="mt-3 font-editorial text-2xl md:text-3xl font-semibold text-[#0C0C0F]">
          Four things to get us started
        </h2>

        <div className="mt-8 border border-zinc-200 rounded-xl divide-y divide-zinc-200 overflow-hidden">
          {KICKOFF_CHECKLIST.map((step, idx) => (
            <div key={step} className="p-5 bg-white flex items-start gap-5">
              <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums shrink-0 mt-0.5">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-[15px] text-zinc-700 leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
