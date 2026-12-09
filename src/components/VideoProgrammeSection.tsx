import { useState } from 'react';
import {
  PRODUCTION_STEPS,
  SAMPLE_EPISODE_BEATS,
  VIDEO_SERIES,
  WORKFLOW_WEEKS,
} from '../data/proposalData';
import { Play } from 'lucide-react';

export function VideoProgrammeSection() {
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>(VIDEO_SERIES[0].id);
  const [activeBeatIndex, setActiveBeatIndex] = useState<number>(0);

  const selectedSeries =
    VIDEO_SERIES.find((s) => s.id === selectedSeriesId) ?? VIDEO_SERIES[0];
  const activeBeat = SAMPLE_EPISODE_BEATS[activeBeatIndex] ?? SAMPLE_EPISODE_BEATS[0];

  return (
    <div>
      {/* Section 04: The Video Programme */}
      <section id="videos" className="scroll-mt-20 py-14 border-b border-zinc-200">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">04</span>
          <p className="text-xs font-semibold text-zinc-500">The Video Programme</p>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-editorial text-2xl md:text-3xl font-semibold text-[#0C0C0F]">
            20 videos a month across six series
          </h2>
          <p className="text-xs text-zinc-500">
            About five videos a week, each posted to Facebook and Instagram
          </p>
        </div>

        {/* 6-Series Selector Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {VIDEO_SERIES.map((series) => {
            const isSelected = series.id === selectedSeries.id;
            return (
              <button
                key={series.id}
                type="button"
                onClick={() => setSelectedSeriesId(series.id)}
                aria-pressed={isSelected}
                className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#0C0C0F] text-white border-[#0C0C0F]'
                    : 'bg-[#F7F7F8] text-[#0C0C0F] border-zinc-200 hover:border-zinc-400'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono text-2xl font-semibold tabular-nums ${
                      isSelected ? 'text-[#FF4D58]' : 'text-[#E10615]'
                    }`}
                  >
                    {series.monthlyCount}
                  </span>
                  <span className={`text-xs ${isSelected ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {series.category}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold">{series.title}</h3>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    isSelected ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  {series.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Series Detail Sheet */}
        <div className="mt-6 bg-white border border-zinc-200 rounded-xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold text-[#E10615]">
              Series Brief · {selectedSeries.monthlyCount} episodes/month · {selectedSeries.duration}
            </p>
            <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#0C0C0F]">
              {selectedSeries.title}
            </h3>
            <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
              {selectedSeries.formatDetail}
            </p>
          </div>
          <div className="md:col-span-5 md:border-l md:border-zinc-200 md:pl-6">
            <p className="text-xs font-semibold text-zinc-500">Illustrative Episode Topics</p>
            <ul className="mt-2.5 space-y-2 text-sm text-zinc-800">
              {selectedSeries.exampleEpisodes.map((ep) => (
                <li key={ep} className="flex items-start gap-2">
                  <span className="text-[#E10615] font-mono text-xs mt-1" aria-hidden="true">
                    •
                  </span>
                  <span>{ep}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-zinc-500">
              Episode topics are illustrative and will be finalised with the client’s medical team.
            </p>
          </div>
        </div>
      </section>

      {/* Section 05: Sample Episode Treatment */}
      <section id="storyboard" className="scroll-mt-20 py-14 border-b border-zinc-200">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">05</span>
          <p className="text-xs font-semibold text-zinc-500">
            Sample Episode Treatment · 60-Second Cardiology
          </p>
        </div>

        <h2 className="mt-3 font-editorial text-2xl md:text-3xl font-semibold text-[#0C0C0F]">
          “The adherence check”, in 45 seconds
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 border border-zinc-200 rounded-xl overflow-hidden divide-y divide-zinc-200">
            {SAMPLE_EPISODE_BEATS.map((beat, idx) => {
              const isActive = idx === activeBeatIndex;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => setActiveBeatIndex(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left p-4 transition-colors grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline cursor-pointer ${
                    isActive ? 'bg-[#E10615]/[0.05]' : 'bg-white hover:bg-[#F7F7F8]'
                  }`}
                >
                  <span className="sm:col-span-2 font-mono text-xs font-semibold text-[#E10615] tabular-nums">
                    {beat.timeRange}
                  </span>
                  <span className="sm:col-span-4 text-sm font-medium text-[#0C0C0F]">
                    {beat.visualDirection}
                  </span>
                  <span className="sm:col-span-6 text-sm text-zinc-600">
                    {beat.audioOrHook}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#0C0C0F] text-white rounded-xl p-5 flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400 pb-3 border-b border-white/10">
                  <span className="font-mono text-[#FF4D58] tabular-nums">
                    {activeBeat.timeRange}
                  </span>
                  <span>1080×1920 Reel</span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-zinc-400">
                  <Play className="w-3.5 h-3.5 text-[#E10615]" aria-hidden="true" />
                  <span>{activeBeat.screenLabel}</span>
                </div>

                <p className="mt-4 text-xs text-zinc-400">Visual direction</p>
                <p className="mt-1 text-sm font-medium text-white leading-relaxed">
                  {activeBeat.visualDirection}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-[11px] text-zinc-400">Burned-in caption / voiceover</p>
                <p className="mt-1.5 text-sm font-semibold text-white leading-snug">
                  {activeBeat.audioOrHook}
                </p>
                <div className="mt-4 flex items-center gap-1.5">
                  {SAMPLE_EPISODE_BEATS.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      aria-label={`Jump to beat ${b.timeRange}`}
                      onClick={() => setActiveBeatIndex(i)}
                      className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                        i === activeBeatIndex ? 'bg-[#E10615]' : 'bg-white/20 hover:bg-white/35'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Production Standards & Four-Week Workflow */}
      <section id="production" className="scroll-mt-20 py-14 border-b border-zinc-200">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[#E10615] tabular-nums">06</span>
          <p className="text-xs font-semibold text-zinc-500">
            Production Standards &amp; Monthly Schedule
          </p>
        </div>

        <div className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#0C0C0F]">
              How we make and edit the videos
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRODUCTION_STEPS.map((step) => (
                <div
                  key={step.phase}
                  className="p-5 bg-[#F7F7F8] border border-zinc-200 rounded-xl"
                >
                  <h3 className="text-sm font-semibold text-[#0C0C0F]">{step.phase}</h3>
                  <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-zinc-500">
              Deliverable specs: 1080×1920 Reels · 1080×1350 feed · 30–90 seconds · MP4, captions
              burned in
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#0C0C0F]">
              From topic to post in four weeks
            </h2>

            <div className="mt-6 border border-zinc-200 rounded-xl divide-y divide-zinc-200 overflow-hidden">
              {WORKFLOW_WEEKS.map((w) => (
                <div
                  key={`${w.timing}-${w.stage}`}
                  className="p-4 bg-white grid grid-cols-12 gap-3 items-baseline"
                >
                  <span className="col-span-3 font-mono text-xs font-semibold text-[#E10615]">
                    {w.timing}
                  </span>
                  <span className="col-span-3 text-sm font-semibold text-[#0C0C0F]">
                    {w.stage}
                  </span>
                  <span className="col-span-6 text-sm text-zinc-600">{w.detail}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
              After month one the cycle overlaps: next month’s scripts are in review while this
              month’s videos publish.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
