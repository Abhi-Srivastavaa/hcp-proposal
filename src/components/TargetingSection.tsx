import { useState } from 'react';
import {
  AUDIENCE_SIGNALS,
  TARGET_SPECIALTIES,
  TOP_OF_FUNNEL_CLUSTERS,
} from '../data/proposalData';

export function TargetingSection() {
  const [selectedClusterCode, setSelectedClusterCode] = useState<string>('A');
  const activeCluster =
    TOP_OF_FUNNEL_CLUSTERS.find((c) => c.code === selectedClusterCode) ??
    TOP_OF_FUNNEL_CLUSTERS[0];

  return (
    <section id="targeting" className="scroll-mt-20 py-14 border-b border-zinc-200">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">03</span>
        <p className="text-xs font-semibold text-zinc-500">
          Audience &amp; Top-of-Funnel Targeting
        </p>
      </div>

      <h2 className="mt-3 font-editorial text-2xl md:text-3xl font-semibold text-[#0C0C0F]">
        Who we reach, and how
      </h2>

      {/* Who + 4 Layers of Signal */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-4 bg-[#F7F7F8] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#0C0C0F]">Target Specialties</h3>
            <p className="mt-1 text-xs text-zinc-500">Pan-India, from day one.</p>

            <ul className="mt-4 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {TARGET_SPECIALTIES.map((specialty) => (
                <li key={specialty} className="py-2.5 text-sm font-medium text-[#0C0C0F]">
                  {specialty}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-xs text-zinc-500 leading-relaxed">
            Meta offers no single “cardiologist” filter we would rely on, so we layer signals and
            shift budget toward the cities that deliver verified leads at the lowest cost.
          </p>
        </div>

        <div className="md:col-span-8 bg-white border border-zinc-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-[#0C0C0F]">How: four layers of signal</h3>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {AUDIENCE_SIGNALS.map((signal) => (
              <div key={signal.index} className="pt-3.5 border-t border-zinc-200">
                <p className="text-xs font-semibold text-[#E10615]">
                  {signal.index} · {signal.title}
                </p>
                <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                  {signal.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Five Interest Clusters Matrix */}
      <div className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#0C0C0F]">
              Top-of-funnel targeting: five interest clusters
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Select a cluster to highlight its testing rationale in the table below
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Interest clusters"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {TOP_OF_FUNNEL_CLUSTERS.map((cluster) => {
            const isSelected = cluster.code === activeCluster.code;
            return (
              <button
                key={cluster.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedClusterCode(cluster.code)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0C0C0F] text-white border-[#0C0C0F]'
                    : 'bg-[#F7F7F8] text-zinc-700 border-zinc-200 hover:bg-zinc-200/70'
                }`}
              >
                {cluster.code} · {cluster.name}
              </button>
            );
          })}
        </div>

        <div className="mt-4 border border-zinc-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F7F8] border-b border-zinc-200 text-xs font-semibold text-zinc-600">
                <th className="py-3 px-4">Cluster</th>
                <th className="py-3 px-4">Interests to test</th>
                <th className="py-3 px-4">India size</th>
                <th className="py-3 px-4">Why this works</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {TOP_OF_FUNNEL_CLUSTERS.map((cluster) => {
                const isActive = cluster.code === activeCluster.code;
                return (
                  <tr
                    key={cluster.code}
                    className={isActive ? 'bg-[#E10615]/[0.05]' : 'bg-white'}
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#0C0C0F] whitespace-nowrap align-top">
                      {cluster.code} · {cluster.name}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-800 align-top">
                      {cluster.interestsToTest}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-600 align-top">{cluster.indiaSize}</td>
                    <td className="py-3.5 px-4 text-zinc-600 align-top leading-relaxed">
                      {cluster.rationale}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
          Targeting note: Meta’s estimated audience sizes are dynamic and must be validated in Ads
          Manager at campaign kickoff. Interest availability, audience overlap and targeting
          restrictions may change. Market-size figures should not be confused with addressable Meta
          audiences.
        </p>
      </div>
    </section>
  );
}
