import { APPROACH_STEPS, COMPLIANCE_RULES } from '../data/proposalData';

export function ChallengeAndApproach() {
  return (
    <div>
      {/* Section 01: The Challenge & Our Approach */}
      <section id="strategy" className="scroll-mt-20 py-14 border-b border-zinc-200">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">01</span>
          <p className="text-xs font-semibold text-zinc-500">The Challenge &amp; Strategic Approach</p>
        </div>

        <h2 className="mt-3 font-editorial text-2xl md:text-3xl font-semibold leading-snug text-[#0C0C0F] [text-wrap:balance]">
          A prescription pill can’t be promoted in Meta ads in India. So we won’t advertise the
          pill. We’ll earn the doctor.
        </h2>

        <p className="mt-4 text-[15px] text-zinc-600 leading-relaxed max-w-3xl">
          Meta’s ad standards allow prescription-drug promotion only in the US, New Zealand and
          Canada. In India, the route to a cardiologist runs through clinical content worth
          watching, and a doctor who chooses to opt in.
        </p>

        <p className="mt-2 text-xs text-zinc-500">
          Source: Meta Advertising Standards, Prescription Drugs policy (transparency.meta.com)
        </p>

        <div className="mt-10 pt-8 border-t border-zinc-200">
          <h3 className="font-editorial text-xl font-semibold text-[#0C0C0F]">
            Educate first. Introduce the brand second.
          </h3>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.index}
                className="bg-[#F7F7F8] border border-zinc-200 rounded-xl p-6"
              >
                <span className="font-mono text-xl font-semibold text-[#E10615] tabular-nums">
                  {step.index}
                </span>
                <h4 className="mt-2.5 text-base font-semibold text-[#0C0C0F]">{step.title}</h4>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: Compliance Guardrails */}
      <section id="compliance" className="scroll-mt-20 py-14 border-b border-zinc-200">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">02</span>
          <p className="text-xs font-semibold text-zinc-500">Regulatory &amp; Platform Compliance</p>
        </div>

        <h2 className="mt-3 font-editorial text-2xl md:text-3xl font-semibold text-[#0C0C0F]">
          Built to stay inside the rules
        </h2>

        <div className="mt-6 border border-zinc-200 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F7F8] border-b border-zinc-200 text-xs font-semibold text-zinc-600">
                <th className="py-3 px-5 w-1/3">Control</th>
                <th className="py-3 px-5">Operational Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {COMPLIANCE_RULES.map((rule) => (
                <tr key={rule.title} className="bg-white">
                  <td className="py-3.5 px-5 font-semibold text-[#0C0C0F] align-top">
                    {rule.title}
                  </td>
                  <td className="py-3.5 px-5 text-zinc-600 leading-relaxed">{rule.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-zinc-500">
          Sources: Uniform Code for Pharmaceutical Marketing Practices 2024 (Dept. of
          Pharmaceuticals); Meta Advertising Standards
        </p>
      </section>
    </div>
  );
}
