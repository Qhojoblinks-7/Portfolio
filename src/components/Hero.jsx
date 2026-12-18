import { useRef, useState } from 'react';
import { motion, useMotionValue } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Code2 } from 'lucide-react';
import { CHARACTER_ASSETS } from '../data/character.js';
import CharacterStage from './CharacterStage.jsx';

export default function Hero({ onScrollToWork, onScrollToContact }) {
  const [engagedAction, setEngagedAction] = useState(null);
  const [pulseKey, setPulseKey] = useState(0);
  const heroRef = useRef(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function engageAction(action) {
    setEngagedAction(action);
    setPulseKey((prev) => prev + 1);
  }

  const accentColor = engagedAction === 'contact' ? '#F59E0B' : '#00E5FF';
  const secondaryColor = engagedAction === 'contact' ? '#00E5FF' : '#6366F1';
  const heroOverridePose =
    engagedAction === 'work'
      ? CHARACTER_ASSETS.aboutPresent
      : engagedAction === 'contact'
        ? CHARACTER_ASSETS.contactInvite
        : null;

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pt-8 pb-8 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <p className="font-mono text-xs sm:text-sm tracking-wide text-zinc-400">
            Full-Stack Software Engineer{' '}
            <span aria-hidden="true" className="text-zinc-600 mx-1.5">
              ·
            </span>{' '}
            Accra, Ghana
          </p>

          <h1
            className="mt-5 font-extrabold tracking-tight text-zinc-100 leading-[1.06] text-balance"
            style={{ fontSize: 'clamp(2.35rem, 4.5vw, 4rem)' }}
          >
            Building{' '}
            <span className="bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#F59E0B] bg-clip-text text-transparent">
              resilient
            </span>{' '}
            web, mobile &amp; backend systems.
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-400">
            I&apos;m <span className="font-semibold text-zinc-200">Immanuel Q. Eshun</span> — a
            Full-Stack Software Engineer in Accra, Ghana crafting fast React &amp; Expo interfaces
            backed by clean Django &amp; PostgreSQL architecture.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onScrollToWork}
              onMouseEnter={() => engageAction('work')}
              onMouseLeave={() => setEngagedAction(null)}
              onFocus={() => engageAction('work')}
              onBlur={() => setEngagedAction(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6366F1] px-6 py-3 text-sm font-semibold text-[#050505] shadow-[0_0_28px_rgba(0,229,255,0.28)] hover:brightness-110 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <span>View Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onScrollToContact}
              onMouseEnter={() => engageAction('contact')}
              onMouseLeave={() => setEngagedAction(null)}
              onFocus={() => engageAction('contact')}
              onBlur={() => setEngagedAction(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#111111] px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-[#F59E0B]/60 hover:bg-[#161616] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <div className="lg:col-span-5 relative flex items-end justify-center min-h-[280px] sm:min-h-[360px] lg:min-h-[460px]">
          <CharacterStage
            scene="hero"
            src={CHARACTER_ASSETS.heroWave.src}
            fallbackSrc={CHARACTER_ASSETS.heroWave.fallbackSrc}
            alt={CHARACTER_ASSETS.heroWave.alt}
            overridePose={heroOverridePose}
            fallbackIcon={Code2}
            accentColor={accentColor}
            secondaryColor={secondaryColor}
            reactiveKey={pulseKey}
            isEngaged={Boolean(engagedAction)}
            pointerX={pointerX}
            pointerY={pointerY}
            fadeFrom="#050505"
            className="w-full max-w-[240px] sm:max-w-[330px] lg:max-w-[390px]"
            imgClassName="mx-auto h-auto max-h-[280px] sm:max-h-[390px] lg:max-h-[460px] w-auto object-contain"
          />
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-100 tabular-nums">
            06+
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Production web, mobile &amp; tooling systems shipped
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-100">
            React · Expo · Django
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Unified TypeScript-free JSX frontends &amp; PostgreSQL APIs
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-100 tabular-nums">
            GMT+0 · Accra
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Direct overlap with European &amp; US engineering teams
          </p>
        </div>
      </div>
    </section>
  );
}
