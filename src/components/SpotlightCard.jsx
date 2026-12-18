import { motion, useMotionTemplate, useMotionValue } from 'motion/react';

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(0, 229, 255, 0.14)',
  borderGlowColor = 'rgba(0, 229, 255, 0.35)',
  opaque = false,
  onClick,
  as = 'div',
  ...rest
}) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-400);
    mouseY.set(-400);
  }

  const surfaceSpotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${borderGlowColor}, transparent 75%)`;

  const Component = as === 'button' ? motion.button : motion.div;
  const surfaceClass = opaque ? 'bg-[#111111]' : 'bg-[#111111]/90 backdrop-blur-md';

  return (
    <Component
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 ${surfaceClass} transition-colors duration-200 hover:border-white/20 ${className}`}
      {...rest}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: borderSpotlight,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ background: surfaceSpotlight }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
