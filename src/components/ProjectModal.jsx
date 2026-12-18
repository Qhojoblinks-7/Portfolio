import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ExternalLink, Github, X } from 'lucide-react';
import { TechLogo } from './TechLogos.jsx';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111111] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400 tabular-nums">
                  <span className="text-[#00E5FF]">{project.index}</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span>{project.role}</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span>{project.year}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm sm:text-base font-medium text-zinc-300">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#161616] text-zinc-300 hover:border-white/25 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-mono text-xs font-semibold text-zinc-400">
                  Overview
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {project.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.architecture}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="font-mono text-xs font-semibold text-zinc-400">
                  Key Features
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="font-mono text-xs font-semibold text-zinc-400">
                  Tech Stack
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-xs sm:text-sm text-zinc-200">
                  {project.techStack.map((item) => (
                    <span key={item} className="inline-flex items-center gap-2 whitespace-nowrap">
                      <TechLogo name={item} className="h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#161616] px-5 py-2.5 text-sm font-semibold text-zinc-100 hover:border-[#00E5FF]/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  <Github className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
