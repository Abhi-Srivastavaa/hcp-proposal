import { APPROACH_STEPS, COMPLIANCE_RULES } from '../data/proposalData';

export function ChallengeAndApproach() {
  return (
    <div id="strategy" className="scroll-mt-16">
      {/* Section 1: The Challenge (Crimson Accent Surface) */}
      <section className="bg-[#E10615] text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-white/90">
            The Challenge
          </p>
          <h2 className="mt-3 font-editorial text-3xl md:text-5xl font-semibold leading-[1.12] max-w-4xl [text-wrap:balance]">
            A prescription pill can’t be promoted in Meta ads in India. So we won’t advertise the
            pill. We’ll earn the doctor.
          </h2>
          <p className="mt-6 text-base md:text-lg text-white/95 leading-relaxed max-w-3xl">
            Meta’s ad standards allow prescription-drug promotion only in the US, New Zealand and
            Canada. In India, the route to a cardiologist runs through clinical content worth
            watching, and a doctor who chooses to opt in.
          </p>
          <p className="mt-8 text-xs text-white/80">
            Source: Meta Advertising Standards, Prescription Drugs policy (transparency.meta.com)
          </p>
        </div>
      </section>

      {/* Section 2: Our Approach (Clean White Surface) */}
      <section className="bg-white text-[#0C0C0F] py-16 md:py-20 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-[#E10615]">
            Our Approach
          </p>
          <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-[#0C0C0F] [text-wrap:balance]">
            Educate first. Introduce the brand second.
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.index}
                className="bg-[#F7F7F8] border border-zinc-200 rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-2xl font-semibold text-[#E10615] tabular-nums">
                    {step.index}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#0C0C0F]">{step.title}</h3>
                  <p className="mt-2.5 text-sm md:text-[15px] text-zinc-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Compliance Guardrails (Deep Obsidian Surface) */}
      <section className="bg-[#0C0C0F] text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-[#FF4D58]">
            Compliance
          </p>
          <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Built to stay inside the rules
          </h2>

          <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
            {COMPLIANCE_RULES.map((rule) => (
              <div
                key={rule.title}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <h3 className="md:col-span-4 text-base font-semibold text-white">
                  {rule.title}
                </h3>
                <p className="md:col-span-8 text-sm md:text-[15px] text-zinc-300 leading-relaxed">
                  {rule.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs text-zinc-400">
            Sources: Uniform Code for Pharmaceutical Marketing Practices 2024 (Dept. of
            Pharmaceuticals); Meta Advertising Standards
          </p>
        </div>
      </section>
    </div>
  );
}
