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
    <section
      id="targeting"
      className="scroll-mt-16 bg-[#F7F7F8] text-[#0C0C0F] py-16 md:py-20 border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs font-semibold text-[#E10615]">
          Audience &amp; Top-of-Funnel Targeting
        </p>
        <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-[#0C0C0F] [text-wrap:balance]">
          Who we reach, and how
        </h2>

        {/* Who + 4 Layers of Signal */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 bg-white border border-zinc-200 rounded-xl p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[#0C0C0F]">Who</h3>
              <p className="mt-1 text-sm text-zinc-600">Pan-India, from day one.</p>

              <ul className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {TARGET_SPECIALTIES.map((specialty) => (
                  <li
                    key={specialty}
                    className="py-3 text-sm font-medium text-[#0C0C0F]"
                  >
                    {specialty}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 text-xs text-zinc-500 leading-relaxed">
              Meta offers no single “cardiologist” filter we would rely on, so we layer signals and
              shift budget toward the cities that deliver verified leads at the lowest cost.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-xl p-7">
            <h3 className="text-lg font-semibold text-[#0C0C0F]">How: four layers of signal</h3>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {AUDIENCE_SIGNALS.map((signal) => (
                <div key={signal.index} className="pt-4 border-t border-zinc-200">
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#E10615]">
                    {signal.index} · {signal.title}
                  </p>
                  <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                    {signal.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Five Interest Clusters Matrix (from Top-of-Funnel Targeting PDF) */}
        <div className="mt-12 bg-white border border-zinc-200 rounded-xl p-7 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <p className="text-xs font-semibold text-[#E10615]">
                Top-of-Funnel Interest Architecture
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#0C0C0F]">
                Five interest clusters, and why each earns its place
              </h3>
            </div>
            <p className="text-xs text-zinc-500">
              Select a cluster to inspect the Meta Ads testing rationale
            </p>
          </div>

          {/* Interactive Cluster Selector Tabs */}
          <div
            role="tablist"
            aria-label="Interest clusters"
            className="mt-5 flex flex-wrap gap-2"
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
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0C0C0F] text-white'
                      : 'bg-[#F7F7F8] text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {cluster.code} · {cluster.name}
                </button>
              );
            })}
          </div>

          {/* Active Cluster Spotlight */}
          <div className="mt-5 p-5 bg-[#F7F7F8] border border-zinc-200 rounded-lg grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div className="md:col-span-4">
              <p className="text-xs font-medium text-zinc-500">Interests to test</p>
              <p className="mt-1 text-sm font-semibold text-[#0C0C0F]">
                {activeCluster.interestsToTest}
              </p>
            </div>
            <div className="md:col-span-4">
              <p className="text-xs font-medium text-zinc-500">India size</p>
              <p className="mt-1 text-sm text-zinc-800">{activeCluster.indiaSize}</p>
            </div>
            <div className="md:col-span-4">
              <p className="text-xs font-medium text-zinc-500">Why this works</p>
              <p className="mt-1 text-sm text-zinc-700 leading-relaxed">
                {activeCluster.rationale}
              </p>
            </div>
          </div>

          {/* Complete Reference Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 text-xs font-semibold text-zinc-500">
                  <th className="py-3 pr-4">Cluster</th>
                  <th className="py-3 px-4">Interests to test</th>
                  <th className="py-3 px-4">India size</th>
                  <th className="py-3 pl-4">Why this works</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm">
                {TOP_OF_FUNNEL_CLUSTERS.map((cluster) => {
                  const isActive = cluster.code === activeCluster.code;
                  return (
                    <tr
                      key={cluster.code}
                      className={isActive ? 'bg-[#E10615]/[0.04]' : 'bg-white'}
                    >
                      <td className="py-3.5 pr-4 font-semibold text-[#0C0C0F] whitespace-nowrap">
                        {cluster.code} · {cluster.name}
                      </td>
                      <td className="py-3.5 px-4 text-zinc-800">{cluster.interestsToTest}</td>
                      <td className="py-3.5 px-4 text-zinc-600">{cluster.indiaSize}</td>
                      <td className="py-3.5 pl-4 text-zinc-600">{cluster.rationale}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-xs text-zinc-500 leading-relaxed">
            Targeting note: Meta’s estimated audience sizes are dynamic and must be validated in Ads
            Manager at campaign kickoff. Interest availability, audience overlap and targeting
            restrictions may change. Market-size figures should not be confused with addressable
            Meta audiences.
          </p>
        </div>
      </div>
    </section>
  );
}
