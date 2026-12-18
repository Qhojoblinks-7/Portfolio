import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll } from 'motion/react';
import { FolderGit2 } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects.js';
import { CHARACTER_ASSETS } from '../data/character.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import CharacterStage from './CharacterStage.jsx';

function getSpanClass(index, total) {
  if (total === 1) return 'md:col-span-12';
  if (total === 2 || total === 4) return 'md:col-span-6';
  if (total === 3) return index === 0 ? 'md:col-span-12' : 'md:col-span-6';
  // Asymmetric editorial bento cadence for 5+ projects
  const pattern = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-6',
    'md:col-span-6',
  ];
  return pattern[index % pattern.length];
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [pulseKey, setPulseKey] = useState(0);
  const [filterCutActive, setFilterCutActive] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const filterTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (filterTimerRef.current) clearTimeout(filterTimerRef.current);
    };
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start end', 'end start'],
  });

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function handleSelectFilter(category) {
    setActiveFilter(category);
    setPulseKey((prev) => prev + 1);
    setFilterCutActive(true);
    if (filterTimerRef.current) clearTimeout(filterTimerRef.current);
    filterTimerRef.current = setTimeout(() => setFilterCutActive(false), 720);
  }

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  const stageAccent = hoveredProject ? hoveredProject.accentColor : '#00E5FF';

  return (
    <section
      id="work"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14"
    >
      {/* Split Showcase Header with Large Clipped Character Stage */}
      <div
        ref={headerRef}
        className="relative mb-10 grid grid-cols-1 md:grid-cols-12 items-end gap-8 border-b border-white/10"
      >
        <div className="md:col-span-7 pb-8">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs tracking-wide text-[#00E5FF]">
              02 · Selected Systems &amp; Case Studies
            </p>
            <div className="md:hidden shrink-0 rounded-xl border border-white/10 bg-[#111111] p-1">
              <img
                src={CHARACTER_ASSETS.projectsLook.src}
                alt={CHARACTER_ASSETS.projectsLook.alt}
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-lg object-cover object-top"
              />
            </div>
          </div>

          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100 text-balance">
            Production platforms shipped end-to-end.
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-400">
            Explore full-stack commerce engines, WebRTC crew intercoms, academic audit portals, and
            open-source tooling. Select any card to inspect its architecture.
          </p>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-6 inline-flex w-fit items-center gap-1 rounded-xl border border-white/10 bg-[#111111] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(category)}
                  className={`relative min-h-[38px] rounded-lg px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                    isActive ? 'text-[#050505]' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00E5FF] to-[#6366F1]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scene 3: Large Projects Inspector anchored & clipped along header baseline */}
        <div className="hidden md:flex md:col-span-5 relative h-[280px] lg:h-[310px] items-end justify-center overflow-hidden">
          <div className="relative -bottom-14 lg:-bottom-16 w-full flex justify-center">
            <CharacterStage
              scene="projects"
              src={CHARACTER_ASSETS.projectsLook.src}
              fallbackSrc={CHARACTER_ASSETS.projectsLook.fallbackSrc}
              alt={CHARACTER_ASSETS.projectsLook.alt}
              overridePose={filterCutActive ? CHARACTER_ASSETS.aboutPresent : null}
              fallbackIcon={FolderGit2}
              accentColor={stageAccent}
              secondaryColor="#6366F1"
              reactiveKey={pulseKey}
              isEngaged={Boolean(hoveredProject) || filterCutActive}
              pointerX={pointerX}
              pointerY={pointerY}
              scrollYProgress={scrollYProgress}
              showBottomFade={false}
              showReticles={false}
              className="w-64 lg:w-72"
              imgClassName="h-[340px] lg:h-[380px] w-auto object-contain"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {filteredProjects.map((project, idx) => {
          const spanClass = getSpanClass(idx, filteredProjects.length);
          const isFeatured = spanClass.includes('col-span-7') || spanClass.includes('col-span-12');
          return (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`h-full ${spanClass}`}
            >
              <ProjectCard
                project={project}
                featured={isFeatured}
                onSelect={setSelectedProject}
              />
            </motion.div>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
