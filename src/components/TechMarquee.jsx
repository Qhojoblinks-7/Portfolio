import { TECH_STACK } from '../data/projects.js';
import { TechLogo } from './TechLogos.jsx';

export default function TechMarquee() {
  const topRow = TECH_STACK.slice(0, 8);
  const bottomRow = TECH_STACK.slice(8);

  const rowOneItems = [...topRow, ...topRow];
  const rowTwoItems = [...bottomRow, ...bottomRow];

  return (
    <div className="space-y-4">
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-[#111111] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-[#111111] to-transparent"
        />

        <div className="animate-marquee flex w-max items-center gap-7 sm:gap-9">
          {rowOneItems.map((item, idx) => (
            <div
              key={`${item.name}-r1-${idx}`}
              className="flex items-center gap-7 sm:gap-9 shrink-0"
            >
              <div className="group/tech flex items-center gap-2.5 whitespace-nowrap">
                <TechLogo
                  name={item.name}
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover/tech:scale-110"
                />
                <span className="font-mono text-sm sm:text-base font-medium text-zinc-100">
                  {item.name}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {item.group}
                </span>
              </div>
              <span aria-hidden="true" className="h-3.5 w-px bg-white/15 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-wrapper relative w-full overflow-hidden border-t border-white/10 pt-4 pb-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-[#111111] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-[#111111] to-transparent"
        />

        <div
          className="animate-marquee flex w-max items-center gap-7 sm:gap-9"
          style={{ animationDirection: 'reverse', animationDuration: '30s' }}
        >
          {rowTwoItems.map((item, idx) => (
            <div
              key={`${item.name}-r2-${idx}`}
              className="flex items-center gap-7 sm:gap-9 shrink-0"
            >
              <div className="group/tech flex items-center gap-2.5 whitespace-nowrap">
                <TechLogo
                  name={item.name}
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover/tech:scale-110"
                />
                <span className="font-mono text-sm sm:text-base font-medium text-zinc-100">
                  {item.name}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {item.group}
                </span>
              </div>
              <span aria-hidden="true" className="h-3.5 w-px bg-white/15 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
