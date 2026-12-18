import { useEffect, useRef, useState } from 'react';
import { useMotionValue } from 'motion/react';
import { Clock, Layers, MapPin, Terminal } from 'lucide-react';
import SpotlightCard from './SpotlightCard.jsx';
import TechMarquee from './TechMarquee.jsx';
import CharacterStage from './CharacterStage.jsx';
import { CHARACTER_ASSETS } from '../data/character.js';

function getAccraTimeParts() {
  const now = new Date();
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Accra',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const date = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Accra',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);

  return { time, date };
}

const ARCHITECTURE_LAYERS = [
  {
    layer: '01. Models',
    detail: 'Normalized PostgreSQL & PostGIS schemas with explicit constraints and indexed relations.',
  },
  {
    layer: '02. Selectors',
    detail: 'Read-only query helpers isolating complex annotations, joins, and tenant filtering.',
  },
  {
    layer: '03. Services',
    detail: 'Atomic business transactions, webhook dispatches, and side-effect orchestration.',
  },
  {
    layer: '04. Serializers',
    detail: 'Strict DRF validation schemas shaping clean, predictable payloads for web and mobile.',
  },
  {
    layer: '05. Views & URLs',
    detail: 'Thin API endpoints and clean route bindings wired to modular pure-JSX React clients.',
  },
];

export default function BentoGrid() {
  const [clock, setClock] = useState(getAccraTimeParts);
  const [activeCard, setActiveCard] = useState(null);
  const [pulseKey, setPulseKey] = useState(0);

  const sectionRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setClock(getAccraTimeParts());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
    setActiveCard(null);
  }

  function engageCard(cardName) {
    setActiveCard(cardName);
    setPulseKey((prev) => prev + 1);
  }

  const aboutAccent = activeCard === 'clock' ? '#6366F1' : '#00E5FF';
  const aboutOverridePose =
    activeCard === 'clock' || activeCard === 'delivery'
      ? CHARACTER_ASSETS.projectsLook
      : null;

  return (
    <section
      id="about"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-4 pb-12 sm:pt-6 sm:pb-16"
    >
      <div className="mb-7 max-w-2xl">
        <p className="font-mono text-xs tracking-wide text-[#00E5FF]">
          01 · Engineering Profile &amp; Stack
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 text-balance">
          Modular frontend craft meets disciplined backend architecture.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <SpotlightCard
          className="md:col-span-7"
          spotlightColor="rgba(0, 229, 255, 0.14)"
          borderGlowColor="rgba(0, 229, 255, 0.4)"
          onMouseEnter={() => engageCard('intro')}
          onMouseLeave={() => setActiveCard(null)}
        >
          <div className="relative flex h-full flex-col justify-between p-6 sm:p-8 sm:pr-56 md:pr-60">
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-zinc-400">
                  About Immanuel
                </p>
                <div className="sm:hidden shrink-0 rounded-xl border border-white/10 bg-[#161616] p-1">
                  <img
                    src={CHARACTER_ASSETS.aboutPresent.src}
                    alt={CHARACTER_ASSETS.aboutPresent.alt}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-lg object-cover object-top"
                  />
                </div>
              </div>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-zinc-100">
                Systems built for clarity, speed, and real-world reliability.
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
                From last-mile courier dispatch PWAs and multi-tenant commerce engines to WebRTC
                crew intercoms, I design software that stays maintainable as requirements evolve.
                Every module has one clear responsibility—making features faster to ship and
                easier to audit.
              </p>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
              <span>Pure JS / JSX</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Django &amp; DRF</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>React Native Expo</span>
            </div>

            {/* Scene 2: Enlarged cutout clipped cleanly at the card bottom edge without affecting card height */}
            <div className="hidden sm:flex pointer-events-none absolute -bottom-16 -right-2 md:-bottom-20 md:right-0 w-60 md:w-72 items-end justify-center">
              <CharacterStage
                scene="about"
                src={CHARACTER_ASSETS.aboutPresent.src}
                fallbackSrc={CHARACTER_ASSETS.aboutPresent.fallbackSrc}
                alt={CHARACTER_ASSETS.aboutPresent.alt}
                overridePose={aboutOverridePose}
                fallbackIcon={Terminal}
                accentColor={aboutAccent}
                secondaryColor="#6366F1"
                reactiveKey={pulseKey}
                isEngaged={Boolean(activeCard && activeCard !== 'stack')}
                pointerX={pointerX}
                pointerY={pointerY}
                showBottomFade={false}
                className="w-full"
                imgClassName="mx-auto h-[340px] md:h-[390px] w-auto max-w-none object-contain"
              />
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard
          className="md:col-span-5"
          spotlightColor="rgba(99, 102, 241, 0.16)"
          borderGlowColor="rgba(99, 102, 241, 0.45)"
          onMouseEnter={() => engageCard('clock')}
          onMouseLeave={() => setActiveCard(null)}
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-zinc-400">
                  Location &amp; Local Time
                </p>
                <h3 className="mt-2 flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-100">
                  <MapPin className="h-4 w-4 text-[#00E5FF] shrink-0" aria-hidden="true" />
                  <span>Accra, Ghana</span>
                </h3>
              </div>
              <Clock className="h-5 w-5 text-zinc-500 shrink-0" aria-hidden="true" />
            </div>

            <div className="my-8 border-y border-white/10 py-6">
              <div className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-zinc-100 tabular-nums">
                {clock.time}
              </div>
              <div className="mt-2 flex items-center gap-2 font-mono text-xs text-zinc-400 tabular-nums">
                <span>GMT+0 (UTC)</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{clock.date}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 font-mono text-xs text-zinc-400 tabular-nums">
              <span>5.6037° N, 0.1870° W</span>
              <span className="text-[#00E5FF]">Remote Ready</span>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard
          className="md:col-span-7"
          spotlightColor="rgba(0, 229, 255, 0.12)"
          borderGlowColor="rgba(0, 229, 255, 0.35)"
          onMouseEnter={() => engageCard('philosophy')}
          onMouseLeave={() => setActiveCard(null)}
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-zinc-400">
                  Core Engineering Philosophy
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-100">
                  Modular Django/DRF &amp; pure JS/JSX separation
                </h3>
              </div>
              <Layers className="h-5 w-5 text-[#6366F1] shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-6 divide-y divide-white/10">
              {ARCHITECTURE_LAYERS.map((item) => (
                <div
                  key={item.layer}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="sm:col-span-4 font-mono text-xs font-semibold text-[#00E5FF] tabular-nums">
                    {item.layer}
                  </span>
                  <span className="sm:col-span-8 text-sm text-zinc-400 leading-relaxed">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard
          className="md:col-span-5"
          spotlightColor="rgba(245, 158, 11, 0.14)"
          borderGlowColor="rgba(245, 158, 11, 0.4)"
          onMouseEnter={() => engageCard('delivery')}
          onMouseLeave={() => setActiveCard(null)}
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs text-zinc-400">
                Delivery Discipline
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-100">
                Pure JS/JSX speed without ceremony
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                I write lean, readable ES6+ JavaScript and JSX paired with deterministic state
                stores—Zustand for client interactions and TanStack Query for server caching—so
                teams iterate rapidly without type-gymnastics bottlenecks.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
              <div>
                <p className="font-mono text-lg font-semibold text-zinc-100">
                  Web &amp; PWA
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  React 19 · Vite · Tailwind v4
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-zinc-100">
                  iOS &amp; Android
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Expo SDK · WebRTC · Maps
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Scene 4: Left-anchored cutout — head & folded arm rest above top border while shorts/legs are masked behind the opaque card */}
        <div className="md:col-span-12 relative sm:pt-[180px] md:pt-[216px] lg:pt-[244px]">
          <div className="hidden sm:flex pointer-events-none absolute left-0 md:left-2 lg:left-4 top-0 bottom-0 z-0 w-[310px] md:w-[370px] lg:w-[410px] overflow-hidden items-start justify-center">
            <div className="relative -mt-[16px] md:-mt-[20px] lg:-mt-[20px] w-full flex justify-center">
              <CharacterStage
                scene="stack"
                src={CHARACTER_ASSETS.stackLean.src}
                fallbackSrc={CHARACTER_ASSETS.stackLean.fallbackSrc}
                alt={CHARACTER_ASSETS.stackLean.alt}
                fallbackIcon={Layers}
                accentColor="#F59E0B"
                secondaryColor="#00E5FF"
                reactiveKey={pulseKey}
                isEngaged={activeCard === 'stack'}
                pointerX={pointerX}
                pointerY={pointerY}
                showBottomFade={false}
                showReticles={false}
                className="w-full"
                imgClassName="mx-auto h-[400px] md:h-[480px] lg:h-[540px] w-auto max-w-none object-contain"
              />
            </div>
          </div>

          <SpotlightCard
            id="stack"
            opaque
            className="relative z-10"
            spotlightColor="rgba(0, 229, 255, 0.1)"
            borderGlowColor="rgba(245, 158, 11, 0.4)"
            onMouseEnter={() => engageCard('stack')}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-zinc-400">
                    Production Toolkit
                  </p>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-zinc-100">
                    Technologies &amp; Infrastructure
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <div className="sm:hidden shrink-0 rounded-xl border border-white/10 bg-[#161616] p-1">
                    <img
                      src={CHARACTER_ASSETS.stackLean.src}
                      alt={CHARACTER_ASSETS.stackLean.alt}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-lg object-cover object-top"
                    />
                  </div>
                  <p className="font-mono text-xs text-zinc-500">
                    Hover to pause <span aria-hidden="true">·</span> 15 core tools
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <TechMarquee />
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
