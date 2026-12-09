import { useState } from 'react';
import { COST_BREAKDOWN_ROWS } from '../data/proposalData';
import {
  calculateProposalTotals,
  DEFAULT_PRICING,
  formatINR,
  formatINRRange,
  getBaselineInvestmentRange,
} from '../utils/pricing';
import { ArrowRight } from 'lucide-react';

export function FunnelAndInvestmentSection() {
  const [leadGenBudget, setLeadGenBudget] = useState<number>(40000);
  const [awarenessDaily, setAwarenessDaily] = useState<number>(350);

  const baseline = getBaselineInvestmentRange();
  const scenario = calculateProposalTotals({
    leadGenMonthly: leadGenBudget,
    awarenessDaily,
  });

  const applyPreset = (leadGen: number, daily: number) => {
    setLeadGenBudget(leadGen);
    setAwarenessDaily(daily);
  };

  return (
    <div id="investment" className="scroll-mt-16">
      {/* Meta Ads: Two Campaigns, One Funnel (Obsidian Surface) */}
      <section className="bg-[#0C0C0F] text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-[#FF4D58]">
            Meta Ads
          </p>
          <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Two campaigns, one funnel
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-11 gap-6 items-stretch">
            {/* Stage 1 */}
            <div className="lg:col-span-5 bg-[#141418] border border-white/10 rounded-xl p-7">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#FF4D58]">
                Stage 1 · Awareness
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">Brand awareness campaign</h3>
              <p className="mt-3 font-editorial text-3xl md:text-4xl font-semibold text-white tabular-nums">
                ₹300–400 a day
              </p>
              <p className="mt-1 text-sm text-zinc-400 tabular-nums">
                ₹9,000–12,000 over 30 days
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                <li>• Objective: brand visibility, reach and awareness across India</li>
                <li>• Promotes the best-performing unbranded videos</li>
                <li>• Builds the audience we retarget in stage 2</li>
              </ul>
            </div>

            {/* Connector */}
            <div className="lg:col-span-1 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#18181D] border border-white/15 flex items-center justify-center text-[#E10615]">
                <ArrowRight className="w-5 h-5 rotate-90 lg:rotate-0" aria-hidden="true" />
              </div>
            </div>

            {/* Stage 2 */}
            <div className="lg:col-span-5 bg-[#141418] border border-white/10 rounded-xl p-7">
              <p className="text-xs font-semibold text-[#FF4D58]">
                Stage 2 · Lead Generation
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">Lead generation campaign</h3>
              <p className="mt-3 font-editorial text-2xl xl:text-[30px] font-semibold text-white tabular-nums whitespace-nowrap">
                ₹35,000–45,000 / month
              </p>
              <p className="mt-1 text-sm text-zinc-400 tabular-nums">
                Estimated cost per lead: ₹75–150
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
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
        </div>
      </section>

      {/* Estimated Campaign Budget & Updated Investment Breakdown (White Surface) */}
      <section className="bg-white text-[#0C0C0F] py-16 md:py-20 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold text-[#E10615]">
            Estimated Campaign Budget and Results
          </p>
          <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-[#0C0C0F] [text-wrap:balance]">
            What each part costs and what to expect
          </h2>

          {/* Cost Table */}
          <div className="mt-8 overflow-x-auto border border-zinc-200 rounded-xl">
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
                    <td className="py-4 px-5 text-zinc-700">{row.delivers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
            Disclaimer: All figures are approximate estimates for planning purposes. Actual results
            may vary depending on audience response, competition, creatives, targeting and campaign
            performance. Leads and CPL are not guaranteed.
          </p>

          {/* One Monthly Figure, No Surprises + Interactive Scenario Explorer */}
          <div className="mt-14 bg-[#0C0C0F] text-white rounded-2xl p-7 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Baseline Summary */}
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-[#FF4D58]">
                  Monthly Investment
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-semibold text-white">
                  One monthly figure, no surprises
                </h3>

                <div className="mt-6 bg-[#E10615] rounded-xl p-6">
                  <p className="text-xs font-semibold tracking-wider uppercase text-white/85">
                    Total Per Month
                  </p>
                  <p className="mt-1.5 font-editorial text-4xl md:text-5xl font-semibold text-white tabular-nums">
                    {formatINRRange(baseline.totalMin, baseline.totalMax)}
                  </p>
                  <p className="mt-2 text-sm text-white/90">Ad budget plus agency fees</p>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#141418] border border-white/10 rounded-xl p-5">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#FF4D58]">
                      Ad Budget
                    </p>
                    <p className="mt-1.5 font-editorial text-2xl font-semibold text-white tabular-nums">
                      {formatINRRange(baseline.adBudgetMin, baseline.adBudgetMax)}
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      ₹35,000–45,000 lead generation plus ₹9,000–12,000 awareness
                    </p>
                  </div>
                  <div className="bg-[#141418] border border-white/10 rounded-xl p-5">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#FF4D58]">
                      Agency Fees
                    </p>
                    <p className="mt-1.5 font-editorial text-2xl font-semibold text-white tabular-nums">
                      {formatINR(baseline.agencyFees)}
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      ₹45,000 for 20 videos (₹2,250 a video) plus ₹35,000 ad management
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Interactive Scenario Planner */}
              <div className="lg:col-span-6 bg-[#141418] border border-white/10 rounded-xl p-6 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      Monthly Spend Scenario Planner
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Adjust ad spend within the proposed range to preview monthly totals
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyPreset(35000, 300)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        leadGenBudget === 35000 && awarenessDaily === 300
                          ? 'bg-[#E10615] text-white'
                          : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                      }`}
                    >
                      Starter
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset(40000, 350)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        leadGenBudget === 40000 && awarenessDaily === 350
                          ? 'bg-[#E10615] text-white'
                          : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                      }`}
                    >
                      Balanced
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset(45000, 400)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        leadGenBudget === 45000 && awarenessDaily === 400
                          ? 'bg-[#E10615] text-white'
                          : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                      }`}
                    >
                      Scale
                    </button>
                  </div>
                </div>

                {/* Sliders */}
                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <label htmlFor="leadgen-slider" className="text-zinc-200 font-medium">
                        Lead generation ad budget / month
                      </label>
                      <span className="font-mono font-semibold text-white tabular-nums">
                        {formatINR(scenario.leadGenMonthly)}
                      </span>
                    </div>
                    <input
                      id="leadgen-slider"
                      type="range"
                      min={DEFAULT_PRICING.leadGenMin}
                      max={DEFAULT_PRICING.leadGenMax}
                      step={1000}
                      value={leadGenBudget}
                      onChange={(e) => setLeadGenBudget(Number(e.target.value))}
                      className="mt-2 w-full accent-[#E10615] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-zinc-400 font-mono tabular-nums mt-1">
                      <span>₹35,000</span>
                      <span>₹45,000</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <label htmlFor="awareness-slider" className="text-zinc-200 font-medium">
                        Brand awareness spend / day
                      </label>
                      <span className="font-mono font-semibold text-white tabular-nums">
                        {formatINR(awarenessDaily)}/day ({formatINR(scenario.awarenessMonthly)}/30d)
                      </span>
                    </div>
                    <input
                      id="awareness-slider"
                      type="range"
                      min={DEFAULT_PRICING.awarenessDailyMin}
                      max={DEFAULT_PRICING.awarenessDailyMax}
                      step={10}
                      value={awarenessDaily}
                      onChange={(e) => setAwarenessDaily(Number(e.target.value))}
                      className="mt-2 w-full accent-[#E10615] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-zinc-400 font-mono tabular-nums mt-1">
                      <span>₹300/day</span>
                      <span>₹400/day</span>
                    </div>
                  </div>
                </div>

                {/* Live Calculated Readout */}
                <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-sm">
                  <div className="flex justify-between text-zinc-300">
                    <span>Selected Meta ad budget</span>
                    <span className="font-mono tabular-nums text-white">
                      {formatINR(scenario.totalAdBudget)}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Video production, editing &amp; posting (20 videos)</span>
                    <span className="font-mono tabular-nums text-white">
                      {formatINR(scenario.videoProductionFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Meta ad management fee</span>
                    <span className="font-mono tabular-nums text-white">
                      {formatINR(scenario.adManagementFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-white/10 text-base font-semibold text-white">
                    <span>Estimated total monthly outlay</span>
                    <span
                      data-testid="scenario-total-outlay"
                      className="font-mono tabular-nums text-[#FF4D58]"
                    >
                      {formatINR(scenario.totalMonthlyInvestment)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400 pt-1">
                    <span>Projected doctor leads at ₹75–150 CPL</span>
                    <span
                      data-testid="scenario-lead-estimate"
                      className="font-mono tabular-nums text-zinc-200"
                    >
                      {scenario.estimatedLeadsMin}–{scenario.estimatedLeadsMax} leads / month
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
