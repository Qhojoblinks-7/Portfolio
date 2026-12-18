import { ArrowUpRight, Check } from 'lucide-react';
import SpotlightCard from './SpotlightCard.jsx';
import { TechLogo } from './TechLogos.jsx';

export default function ProjectCard({ project, featured = false, onSelect }) {
  return (
    <SpotlightCard
      as="button"
      type="button"
      onClick={() => onSelect(project)}
      spotlightColor={`${project.accentColor}22`}
      borderGlowColor={`${project.accentColor}66`}
      className="h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
    >
      <article className="flex h-full flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div
                aria-hidden="true"
                className="mb-4 h-0.5 w-14 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${project.accentColor}, transparent)`,
                }}
              />
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400 tabular-nums">
                <span style={{ color: project.accentColor }}>{project.category}</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{project.role}</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{project.year}</span>
              </div>
            </div>

            <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-zinc-700 transition-colors duration-200 group-hover:text-zinc-400 tabular-nums">
              {project.index}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
            {project.title}
          </h3>

          <p className="mt-1.5 text-sm sm:text-base font-medium text-zinc-300">
            {project.tagline}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>

          {featured && (
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
              {project.features.slice(0, 2).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: project.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 font-mono text-xs text-zinc-400">
            {project.techStack.slice(0, featured ? 5 : 4).map((tech) => (
              <span key={tech} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <TechLogo name={tech} className="h-3.5 w-3.5 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
            {project.techStack.length > (featured ? 5 : 4) && (
              <span className="text-zinc-500">
                +{project.techStack.length - (featured ? 5 : 4)}
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-300 group-hover:text-[#00E5FF] transition-colors whitespace-nowrap shrink-0">
            <span>Inspect</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
    </SpotlightCard>
  );
}
