import { KICKOFF_CHECKLIST, ROADMAP_MONTHS } from '../data/proposalData';

export function RoadmapAndKickoff() {
  return (
    <div>
      {/* First 90 Days (Cool Alabaster Surface) */}
      <section
        id="roadmap"
        className="scroll-mt-16 bg-[#F7F7F8] text-[#0C0C0F] py-16 md:py-20 border-b border-zinc-200"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-[#E10615]">First 90 Days</p>
          <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-[#0C0C0F]">
            Launch, optimise, scale
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP_MONTHS.map((m) => (
              <div
                key={m.month}
                className="bg-white border border-zinc-200 rounded-xl p-7"
              >
                <p className="text-xs font-semibold tracking-wider uppercase text-[#E10615]">
                  {m.month}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#0C0C0F]">{m.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-700">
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

          <div className="mt-8 bg-[#0C0C0F] text-white rounded-xl p-5 md:p-6">
            <p className="text-sm text-zinc-200 leading-relaxed">
              <strong className="font-semibold text-white">Reported every month:</strong> reach ·
              video views · leads · cost per lead · share of verified doctors. A weekly snapshot
              goes out in between.
            </p>
          </div>
        </div>
      </section>

      {/* Next Steps (Deep Obsidian Surface, No Contact Form) */}
      <section id="next-steps" className="scroll-mt-16 bg-[#0C0C0F] text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-[#FF4D58]">Next Steps</p>
          <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-white">
            Four things to get us started
          </h2>

          <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
            {KICKOFF_CHECKLIST.map((step, idx) => (
              <div key={step} className="py-5 flex items-start gap-6">
                <span className="font-mono text-sm font-semibold text-[#FF4D58] tabular-nums shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-base text-zinc-200 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
