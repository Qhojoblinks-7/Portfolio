import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

export const SCENE_PRESETS = {
  hero: {
    accent: '#00E5FF',
    secondary: '#6366F1',
    entryInitial: { opacity: 0, y: 54, scaleX: 0.9, scaleY: 1.08 },
    entryAnimate: {
      opacity: [0, 1, 1, 1],
      y: [54, -12, 4, 0],
      scaleX: [0.9, 1.05, 0.98, 1],
      scaleY: [1.08, 0.94, 1.02, 1],
    },
    entryTransition: { duration: 0.72, times: [0, 0.55, 0.8, 1], ease: [0.16, 1, 0.3, 1] },
    idleAnimate: {
      y: [0, -10, -2, -8, 0],
      rotate: [-1, 1.5, 0.2, 1.1, -1],
      scaleX: [1, 0.992, 1.008, 0.995, 1],
      scaleY: [1, 1.008, 0.992, 1.005, 1],
    },
    idleTransition: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
    engagedAnimate: { scale: 1.04, y: -6 },
  },
  about: {
    accent: '#00E5FF',
    secondary: '#6366F1',
    entryInitial: { opacity: 0, x: 48, scale: 0.95 },
    entryInView: { opacity: 1, x: 0, scale: 1 },
    entryTransition: { duration: 0.62, delay: 0.18, ease: [0.16, 1, 0.3, 1] },
    idleAnimate: {
      y: [0, -5, -1, -4, 0],
      rotate: [0, 0.9, -0.4, 0.6, 0],
    },
    idleTransition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
    engagedAnimate: { scale: 1.03, x: -3 },
  },
  projects: {
    accent: '#00E5FF',
    secondary: '#6366F1',
    entryInitial: { opacity: 0, y: 14 },
    entryInView: { opacity: 1, y: 0 },
    entryTransition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    idleAnimate: {
      y: [0, -4, 0],
      rotate: [0, 0.8, 0],
    },
    idleTransition: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
    engagedAnimate: { scale: 1.04, y: -3 },
  },
  stack: {
    accent: '#F59E0B',
    secondary: '#00E5FF',
    entryInitial: { opacity: 0, y: 24 },
    entryInView: { opacity: 1, y: 0 },
    entryTransition: { type: 'spring', stiffness: 190, damping: 22 },
    idleAnimate: {
      y: [0, -3, 0],
      rotate: [-0.4, 0.5, -0.4],
    },
    idleTransition: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
    engagedAnimate: { scale: 1.025, y: -2 },
  },
  contact: {
    accent: '#00E5FF',
    secondary: '#F59E0B',
    entryInitial: { opacity: 0, y: -32, scaleY: 1.06, scaleX: 0.95 },
    entryInView: {
      opacity: [0, 1, 1, 1],
      y: [-32, 4, -2, 0],
      scaleY: [1.06, 0.95, 1.01, 1],
      scaleX: [0.95, 1.04, 0.99, 1],
    },
    entryTransition: { duration: 0.65, times: [0, 0.55, 0.82, 1], ease: [0.16, 1, 0.3, 1] },
    idleAnimate: {
      y: [0, -4, 0],
      rotate: [0, 0.7, 0],
    },
    idleTransition: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' },
    engagedAnimate: { y: -5, scale: 1.03 },
  },
};

export default function CharacterStage({
  scene = 'hero',
  src,
  fallbackSrc,
  alt,
  overridePose = null,
  fallbackIcon: FallbackIcon,
  accentColor,
  secondaryColor,
  reactiveKey = 0,
  isEngaged = false,
  pointerX,
  pointerY,
  scrollYProgress,
  className = '',
  imgClassName = '',
  fadeFrom = '#050505',
  showBottomFade = true,
  showReticles = true,
}) {
  const preset = SCENE_PRESETS[scene] || SCENE_PRESETS.hero;
  const activeAccent = accentColor || preset.accent;
  const activeSecondary = secondaryColor || preset.secondary;

  const activePose = overridePose || { src, fallbackSrc, alt };
  const [failedUrls, setFailedUrls] = useState({});
  const [isHovered, setIsHovered] = useState(false);
  const [actionCount, setActionCount] = useState(0);

  useEffect(() => {
    setActionCount((prev) => prev + 1);
  }, [reactiveKey, activePose.src]);

  // Global scroll velocity for live "video inertia" lean & squash
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 180, damping: 28 });
  const velocityTilt = useTransform(smoothVelocity, [-1800, 0, 1800], [-3.5, 0, 3.5]);
  const velocityLagY = useTransform(smoothVelocity, [-1800, 0, 1800], [10, 0, -10]);

  const localX = useMotionValue(0);
  const localY = useMotionValue(0);

  const activeX = pointerX || localX;
  const activeY = pointerY || localY;

  const smoothX = useSpring(activeX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(activeY, { stiffness: 160, damping: 20 });

  // Max ±8px / ±3deg pointer tilt & parallax
  const charParallaxX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const charParallaxY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const backGlowX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const backGlowY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const frontAccentsX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const frontAccentsY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  // Projects scrub: x (-24px to +12px), rotate (-3deg to +2deg)
  const fallbackScroll = useMotionValue(0.5);
  const activeScroll = scrollYProgress || fallbackScroll;
  const projectsScrubX = useTransform(activeScroll, [0, 1], [-24, 12]);
  const projectsScrubRotate = useTransform(activeScroll, [0, 1], [-3, 2]);
  const ringScrollRotate = useTransform(activeScroll, [0, 1], [-22, 34]);

  function handleLocalMove(event) {
    if (pointerX && pointerY) return;
    const rect = event.currentTarget.getBoundingClientRect();
    localX.set((event.clientX - rect.left) / rect.width - 0.5);
    localY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLocalLeave() {
    if (pointerX && pointerY) return;
    localX.set(0);
    localY.set(0);
  }

  function getResolvedSrc(pose) {
    if (!failedUrls[pose.src]) return pose.src;
    if (pose.fallbackSrc && !failedUrls[pose.fallbackSrc]) return pose.fallbackSrc;
    return null;
  }

  function markFailed(url) {
    setFailedUrls((prev) => ({ ...prev, [url]: true }));
  }

  const resolvedSrc = getResolvedSrc(activePose);
  const engaged = isEngaged || isHovered;
  const isProjects = scene === 'projects';
  const isStack = scene === 'stack';
  const isHero = scene === 'hero';

  return (
    <div
      onPointerMove={handleLocalMove}
      onPointerLeave={() => {
        handleLocalLeave();
        setIsHovered(false);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: 950 }}
      className={`relative flex items-center justify-center ${className}`}
    >
      {/* Back Layer: Rim-Light Radial Glow, Light Sweep & Orbital Motion Graphics */}
      <motion.div
        aria-hidden="true"
        style={{ x: backGlowX, y: backGlowY }}
        animate={
          isStack
            ? { opacity: [0.52, 0.88, 0.52], scale: engaged ? 1.07 : 1 }
            : { opacity: engaged ? 0.98 : 0.74, scale: engaged ? 1.1 : 1 }
        }
        transition={
          isStack
            ? { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
        }
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="h-[86%] w-[86%] rounded-full blur-3xl transition-colors duration-300"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${activeAccent}4D, ${activeSecondary}33 48%, transparent 74%)`,
          }}
        />

        {/* Dynamic Video-Style Light Sweep */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: engaged ? 8 : 16,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute h-[78%] w-[78%] rounded-full opacity-35 blur-2xl"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, ${activeAccent}66 55deg, transparent 130deg, ${activeSecondary}55 230deg, transparent 360deg)`,
          }}
        />

        {!isStack && (
          <motion.svg
            viewBox="0 0 320 320"
            fill="none"
            style={{ rotate: ringScrollRotate }}
            animate={{
              rotate: actionCount * 36,
              scale: engaged ? 1.06 : 1,
            }}
            transition={{ type: 'spring', stiffness: 125, damping: 16 }}
            className="absolute h-[86%] w-[86%] max-h-[360px] max-w-[360px] opacity-80"
          >
            <circle
              cx="160"
              cy="160"
              r="142"
              stroke={activeAccent}
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle
              cx="160"
              cy="160"
              r="116"
              stroke={activeSecondary}
              strokeOpacity="0.24"
              strokeWidth="1"
              strokeDasharray="44 18 8 18"
            />
            <path
              d="M160 12 A148 148 0 0 1 286 84"
              stroke={activeAccent}
              strokeOpacity="0.72"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="286" cy="84" r="3.5" fill={activeAccent} />
          </motion.svg>
        )}
      </motion.div>

      {/* Mid Layer: Video Momentum + Scene Entry + Scroll Scrub + Pose-to-Pose Morph */}
      <motion.div
        initial={preset.entryInitial}
        animate={isHero ? preset.entryAnimate : undefined}
        whileInView={!isHero ? preset.entryInView : undefined}
        viewport={!isHero ? { once: true, amount: 0.01 } : undefined}
        transition={preset.entryTransition}
        style={{
          x: isProjects ? projectsScrubX : charParallaxX,
          y: isProjects ? 0 : charParallaxY,
          rotate: isProjects ? projectsScrubRotate : 0,
          rotateX: isProjects || isStack ? 0 : tiltX,
          rotateY: isProjects || isStack ? 0 : tiltY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 flex w-full items-end justify-center"
      >
        {/* Scroll Velocity Inertia Wrapper */}
        <motion.div
          style={{
            y: isStack ? 0 : velocityLagY,
            rotate: isProjects || isStack ? 0 : velocityTilt,
          }}
          className="relative flex w-full justify-center"
        >
          <motion.div
            animate={engaged ? preset.engagedAnimate : { scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="relative flex w-full justify-center"
          >
            {/* Action Squash & Stretch Beat on Pose Switch or UI Trigger */}
            <motion.div
              key={actionCount}
              initial={actionCount > 1 ? { scaleX: 1.05, scaleY: 0.94, y: 5 } : false}
              animate={{ scaleX: 1, scaleY: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 17 }}
              className="relative flex w-full justify-center"
            >
              <motion.div
                animate={preset.idleAnimate}
                transition={preset.idleTransition}
                className="relative flex justify-center"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {resolvedSrc ? (
                    <motion.img
                      key={resolvedSrc}
                      src={resolvedSrc}
                      alt={activePose.alt}
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(resolvedSrc)}
                      initial={{ opacity: 0, scale: 0.96, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.03, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={`select-none ${imgClassName}`}
                      style={{
                        filter: `drop-shadow(0 22px 38px ${activeAccent}38)`,
                      }}
                    />
                  ) : (
                    <div className="flex h-44 w-40 items-center justify-center rounded-2xl border border-white/10 bg-[#111111]">
                      {FallbackIcon && (
                        <FallbackIcon
                          className="h-9 w-9"
                          style={{ color: activeAccent }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  )}
                </AnimatePresence>

                {showBottomFade && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                    style={{
                      background: `linear-gradient(to top, ${fadeFrom} 5%, ${fadeFrom}99 45%, transparent 100%)`,
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Front Layer: Precision Vector Corner Brackets + Depth Light Motes */}
      {showReticles && !isProjects && !isStack && (
        <motion.div
          aria-hidden="true"
          style={{ x: frontAccentsX, y: frontAccentsY }}
          animate={{
            scale: engaged ? 1.04 : 1,
            opacity: engaged ? 1 : 0.65,
          }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-4 z-20"
        >
          <svg viewBox="0 0 280 280" fill="none" className="h-full w-full">
            <path
              d="M12 36 V12 H36"
              stroke={activeAccent}
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M268 36 V12 H244"
              stroke={activeSecondary}
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M12 244 V268 H36"
              stroke={activeSecondary}
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M268 244 V268 H244"
              stroke={activeAccent}
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <motion.circle
              cx="248"
              cy="68"
              r="2.4"
              fill={activeAccent}
              animate={{ y: [0, -8, 0], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="32"
              cy="202"
              r="2"
              fill={activeSecondary}
              animate={{ y: [0, 7, 0], opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>
      )}
    </div>
  );
}
