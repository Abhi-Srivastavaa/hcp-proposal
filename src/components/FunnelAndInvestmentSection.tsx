import { COST_BREAKDOWN_ROWS } from '../data/proposalData';
import {
  calculateProposalTotals,
  formatINR,
  formatINRRange,
  getBaselineInvestmentRange,
} from '../utils/pricing';

export function FunnelAndInvestmentSection() {
  const baseline = getBaselineInvestmentRange();
  const tiers = [
    {
      name: 'Conservative',
      ...calculateProposalTotals({ leadGenMonthly: 35000, awarenessDaily: 300 }),
    },
    {
      name: 'Balanced',
      ...calculateProposalTotals({ leadGenMonthly: 40000, awarenessDaily: 350 }),
    },
    {
      name: 'Scale',
      ...calculateProposalTotals({ leadGenMonthly: 45000, awarenessDaily: 400 }),
    },
  ];

  return (
    <section id="investment" className="scroll-mt-20 py-14 border-b border-zinc-200">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">07</span>
        <p className="text-xs font-semibold text-zinc-500">
          Meta Ads Architecture &amp; Commercial Schedule
        </p>
      </div>

      <h2 className="mt-3 font-editorial text-2xl md:text-3xl font-semibold text-[#0C0C0F]">
        Two campaigns, one funnel
      </h2>

      {/* Stage 1 & Stage 2 Campaign Specifications */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#F7F7F8] border border-zinc-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-[#E10615]">Stage 1 · Awareness</p>
          <h3 className="mt-1.5 text-base font-semibold text-[#0C0C0F]">
            Brand awareness campaign
          </h3>
          <p className="mt-3 font-editorial text-2xl font-semibold text-[#0C0C0F] tabular-nums">
            ₹300–400 a day
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 tabular-nums">
            ₹9,000–12,000 over 30 days
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            <li>• Objective: brand visibility, reach and awareness across India</li>
            <li>• Promotes the best-performing unbranded videos</li>
            <li>• Builds the audience we retarget in stage 2</li>
          </ul>
        </div>

        <div className="bg-[#F7F7F8] border border-zinc-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-[#E10615]">Stage 2 · Lead Generation</p>
          <h3 className="mt-1.5 text-base font-semibold text-[#0C0C0F]">
            Lead generation campaign
          </h3>
          <p className="mt-3 font-editorial text-2xl font-semibold text-[#0C0C0F] tabular-nums">
            ₹35,000–45,000 / month
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 tabular-nums">
            Estimated cost per lead: ₹75–150
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            <li>
              • Instant form: name, specialty, city, phone and NMC registration number
            </li>
            <li>
              • Offers: a CME seat, a clinical summary or a call from the medical team
            </li>
            <li>• Pan-India audience targeting through Meta Ads</li>
          </ul>
        </div>
      </div>

      {/* Itemized Commercial Schedule Table */}
      <div className="mt-12">
        <h3 className="font-editorial text-xl md:text-2xl font-semibold text-[#0C0C0F]">
          What each part costs and what to expect
        </h3>

        <div className="mt-5 border border-zinc-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F7F8] border-b border-zinc-200 text-xs font-semibold text-zinc-600">
                <th className="py-3.5 px-5">Item</th>
                <th className="py-3.5 px-5">Monthly figure</th>
                <th className="py-3.5 px-5">What it delivers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {COST_BREAKDOWN_ROWS.map((row) => (
                <tr
                  key={row.item}
                  className={row.highlighted ? 'bg-[#E10615]/[0.04]' : 'bg-white'}
                >
                  <td className="py-4 px-5 font-semibold text-[#0C0C0F]">{row.item}</td>
                  <td className="py-4 px-5 font-mono font-semibold text-[#0C0C0F] tabular-nums">
                    {row.monthlyFigure}
                  </td>
                  <td className="py-4 px-5 text-zinc-600">{row.delivers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-zinc-500 leading-relaxed">
          Disclaimer: All figures are approximate estimates for planning purposes. Actual results
          may vary depending on audience response, competition, creatives, targeting and campaign
          performance. Leads and CPL are not guaranteed.
        </p>
      </div>

      {/* Executive Monthly Investment Summary */}
      <div className="mt-10 bg-[#0C0C0F] text-white rounded-2xl p-7 md:p-8">
        <p className="text-xs font-semibold text-[#FF4D58]">Monthly Investment Summary</p>
        <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-white">
          One monthly figure, no surprises
        </h3>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 bg-[#E10615] rounded-xl p-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-white/90">Total Per Month</p>
            <p className="mt-1.5 font-editorial text-3xl xl:text-4xl font-semibold text-white tabular-nums whitespace-nowrap">
              {formatINRRange(baseline.totalMin, baseline.totalMax)}
            </p>
            <p className="mt-2 text-sm text-white/90">Ad budget plus agency fees</p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#141418] border border-white/10 rounded-xl p-5">
              <p className="text-xs font-semibold text-[#FF4D58]">Ad Budget (Paid to Meta)</p>
              <p className="mt-1.5 font-editorial text-2xl font-semibold text-white tabular-nums">
                {formatINRRange(baseline.adBudgetMin, baseline.adBudgetMax)}
              </p>
              <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                ₹35,000–45,000 lead generation plus ₹9,000–12,000 awareness
              </p>
            </div>
            <div className="bg-[#141418] border border-white/10 rounded-xl p-5">
              <p className="text-xs font-semibold text-[#FF4D58]">Agency Fees</p>
              <p className="mt-1.5 font-editorial text-2xl font-semibold text-white tabular-nums">
                {formatINR(baseline.agencyFees)}
              </p>
              <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                ₹45,000 for 20 videos (₹2,250 a video) plus ₹35,000 ad management
              </p>
            </div>
          </div>
        </div>

        {/* Clean Budget Allocation Scenarios Table */}
        <div className="mt-6 pt-6 border-t border-white/10 overflow-x-auto">
          <p className="text-xs font-semibold text-zinc-400 mb-3">
            Indicative Monthly Spend Scenarios
          </p>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400">
                <th className="py-2 pr-4 font-medium">Scenario</th>
                <th className="py-2 px-4 font-medium">Lead Gen Budget</th>
                <th className="py-2 px-4 font-medium">Awareness (30d)</th>
                <th className="py-2 px-4 font-medium">Agency Fees</th>
                <th className="py-2 px-4 font-medium">Total Monthly Outlay</th>
                <th className="py-2 pl-4 font-medium">Projected Leads (₹75–150 CPL)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-zinc-200 font-mono tabular-nums">
              {tiers.map((t) => (
                <tr key={t.name}>
                  <td className="py-2.5 pr-4 font-sans font-semibold text-white">{t.name}</td>
                  <td className="py-2.5 px-4">{formatINR(t.leadGenMonthly)}</td>
                  <td className="py-2.5 px-4">{formatINR(t.awarenessMonthly)}</td>
                  <td className="py-2.5 px-4">{formatINR(t.totalAgencyFees)}</td>
                  <td className="py-2.5 px-4 font-semibold text-[#FF4D58]">
                    {formatINR(t.totalMonthlyInvestment)}
                  </td>
                  <td className="py-2.5 pl-4">
                    {t.estimatedLeadsMin}–{t.estimatedLeadsMax} leads
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
