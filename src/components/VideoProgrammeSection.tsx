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
    <div id="videos" className="scroll-mt-16">
      {/* 20 Videos a Month Across Six Series (Deep Obsidian Surface) */}
      <section className="bg-[#0C0C0F] text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FF4D58]">
                The Video Programme
              </p>
              <h2 className="mt-2 font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                20 videos a month across six series
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              About five videos a week, each posted to Facebook and Instagram
            </p>
          </div>

          {/* 6-Series Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VIDEO_SERIES.map((series) => {
              const isSelected = series.id === selectedSeries.id;
              return (
                <button
                  key={series.id}
                  type="button"
                  onClick={() => setSelectedSeriesId(series.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-6 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#18181D] border-[#E10615]'
                      : 'bg-[#141418] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-3xl font-semibold text-[#E10615] tabular-nums">
                      {series.monthlyCount}
                    </span>
                    <span className="text-xs text-zinc-400">{series.category}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-white">{series.title}</h3>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{series.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Active Series Concept Spotlight */}
          <div className="mt-8 bg-[#141418] border border-white/10 rounded-xl p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#FF4D58]">
                Selected Series · {selectedSeries.monthlyCount} a month · {selectedSeries.duration}
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-white">
                {selectedSeries.title}
              </h3>
              <p className="mt-3 text-sm md:text-base text-zinc-300 leading-relaxed">
                {selectedSeries.formatDetail}
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-zinc-400">
                Example Episodes
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
                {selectedSeries.exampleEpisodes.map((ep) => (
                  <li key={ep} className="flex items-start gap-2.5">
                    <span className="text-[#E10615] font-mono text-xs mt-1" aria-hidden="true">
                      •
                    </span>
                    <span>{ep}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-zinc-400">
                Episode topics are illustrative and will be finalised with the client’s medical team.
              </p>
            </div>
          </div>

          {/* Interactive Sample Episode Storyboard ("The adherence check", in 45 seconds) */}
          <div className="mt-14 pt-12 border-t border-white/10">
            <p className="text-xs font-semibold text-[#FF4D58]">
              Sample Episode · 60-Second Cardiology
            </p>
            <h3 className="mt-2 font-editorial text-2xl md:text-3xl font-semibold text-white">
              “The adherence check”, in 45 seconds
            </h3>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left: Beat Timeline Selector */}
              <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
                {SAMPLE_EPISODE_BEATS.map((beat, idx) => {
                  const isActive = idx === activeBeatIndex;
                  return (
                    <button
                      key={beat.id}
                      type="button"
                      onClick={() => setActiveBeatIndex(idx)}
                      aria-pressed={isActive}
                      className={`w-full text-left py-4 px-4 transition-colors grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline cursor-pointer ${
                        isActive ? 'bg-[#18181D]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span className="sm:col-span-2 font-mono text-sm font-semibold text-[#FF4D58] tabular-nums">
                        {beat.timeRange}
                      </span>
                      <span className="sm:col-span-4 text-sm text-zinc-200">
                        {beat.visualDirection}
                      </span>
                      <span className="sm:col-span-6 text-sm text-zinc-300">
                        {beat.audioOrHook}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: 9:16 Vertical Reel Preview */}
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="w-full max-w-[300px] bg-[#141418] border border-white/15 rounded-2xl p-5 flex flex-col justify-between min-h-[380px]">
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400 pb-3 border-b border-white/10">
                      <span className="font-mono text-[#FF4D58] tabular-nums">
                        {activeBeat.timeRange}
                      </span>
                      <span>1080×1920 Reel</span>
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-xs text-zinc-400">
                      <Play className="w-3.5 h-3.5 text-[#E10615]" aria-hidden="true" />
                      <span>{activeBeat.screenLabel}</span>
                    </div>

                    <p className="mt-4 text-xs text-zinc-400">Visual frame</p>
                    <p className="mt-1 text-sm font-medium text-white leading-relaxed">
                      {activeBeat.visualDirection}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Burned-in caption / VO
                    </p>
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
                            i === activeBeatIndex ? 'bg-[#E10615]' : 'bg-white/15 hover:bg-white/30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production, Editing & Four-Week Monthly Workflow (White Surface) */}
      <section className="bg-white text-[#0C0C0F] py-16 md:py-20 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Production and Editing */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#E10615]">
                Production and Editing
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0C0C0F]">
                How we make and edit the videos
              </h2>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PRODUCTION_STEPS.map((step) => (
                  <div
                    key={step.phase}
                    className="p-5 bg-[#F7F7F8] border border-zinc-200 rounded-xl"
                  >
                    <h3 className="text-base font-semibold text-[#0C0C0F]">{step.phase}</h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs text-zinc-500">
                Specs: 1080×1920 Reels · 1080×1350 feed · 30–90 seconds · MP4, captions burned in
              </p>
            </div>

            {/* Monthly Workflow */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#E10615]">
                Monthly Workflow
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0C0C0F]">
                From topic to post in four weeks
              </h2>

              <div className="mt-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {WORKFLOW_WEEKS.map((w) => (
                  <div
                    key={`${w.timing}-${w.stage}`}
                    className="py-4 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-3 font-mono text-xs font-semibold uppercase text-[#E10615]">
                      {w.timing}
                    </span>
                    <span className="col-span-3 text-sm font-semibold text-[#0C0C0F]">
                      {w.stage}
                    </span>
                    <span className="col-span-6 text-sm text-zinc-600">{w.detail}</span>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs text-zinc-500 leading-relaxed">
                After month one the cycle overlaps: next month’s scripts are in review while this
                month’s videos publish.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
