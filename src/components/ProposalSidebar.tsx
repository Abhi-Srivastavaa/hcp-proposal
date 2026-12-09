export interface ProposalTocItem {
  id: string;
  num: string;
  label: string;
}

const TOC_ITEMS: ProposalTocItem[] = [
  { id: 'strategy', num: '01', label: 'Challenge & Approach' },
  { id: 'compliance', num: '02', label: 'Compliance Rules' },
  { id: 'targeting', num: '03', label: 'Audience & Targeting' },
  { id: 'videos', num: '04', label: 'Video Programme' },
  { id: 'storyboard', num: '05', label: 'Sample Episode' },
  { id: 'production', num: '06', label: 'Production & Workflow' },
  { id: 'investment', num: '07', label: 'Funnel & Commercials' },
  { id: 'roadmap', num: '08', label: '90-Day Roadmap' },
  { id: 'next-steps', num: '09', label: 'Next Steps' },
];

export function ProposalSidebar() {
  return (
    <aside aria-label="Document index" className="hidden lg:block lg:col-span-3">
      <div className="sticky top-24 pt-12 pb-8">
        <p className="text-xs font-semibold text-zinc-500 pb-3 border-b border-zinc-200">
          Proposal Contents
        </p>
        <ol className="mt-3 space-y-1">
          {TOC_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="group flex items-baseline gap-3 py-1.5 text-sm text-zinc-600 hover:text-[#0C0C0F] transition-colors"
              >
                <span className="font-mono text-xs font-semibold text-[#E10615] tabular-nums">
                  {item.num}
                </span>
                <span className="group-hover:underline underline-offset-4 decoration-[#E10615]">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
