import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'motion/react';
import { Check, Copy, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import SpotlightCard from './SpotlightCard.jsx';
import CharacterStage from './CharacterStage.jsx';
import ContactModal from './ContactModal.jsx';
import { CHARACTER_ASSETS } from '../data/character.js';

const CONTACT_EMAIL = 'immanueleshun15@gmail.com';

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/Qhojoblinks-7',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: Linkedin,
  },
  {
    label: 'X',
    href: 'https://x.com',
    icon: Twitter,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [toastLabel, setToastLabel] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEngaged, setIsEngaged] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  const footerRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2600);
    return () => clearTimeout(timer);
  }, [copied]);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
    setIsEngaged(false);
  }

  function triggerEngage(engaged) {
    setIsEngaged(engaged);
    if (engaged) {
      setPulseKey((prev) => prev + 1);
    }
  }

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_EMAIL;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setToastLabel(`Copied ${CONTACT_EMAIL}`);
      setCopied(true);
      setPulseKey((prev) => prev + 1);
    } catch {
      setToastLabel(`Copied ${CONTACT_EMAIL}`);
      setCopied(true);
      setPulseKey((prev) => prev + 1);
    }
  }

  function handleOpenMessageModal() {
    setIsModalOpen(true);
    setPulseKey((prev) => prev + 1);
  }

  function handleMessagePrepared() {
    setToastLabel('Message copied to clipboard');
    setCopied(true);
    setPulseKey((prev) => prev + 1);
  }

  return (
    <footer
      id="contact"
      ref={footerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-20 pb-14 sm:pt-28"
    >
      <div className="relative pt-24 sm:pt-32">
        {/* Scene 5: Contact / Footer Handoff */}
        <div className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 sm:left-auto sm:right-10 sm:translate-x-0">
          <CharacterStage
            scene="contact"
            src={CHARACTER_ASSETS.contactInvite.src}
            fallbackSrc={CHARACTER_ASSETS.contactInvite.fallbackSrc}
            alt={CHARACTER_ASSETS.contactInvite.alt}
            overridePose={copied ? CHARACTER_ASSETS.heroWave : null}
            fallbackIcon={Mail}
            accentColor="#00E5FF"
            secondaryColor={copied ? '#F59E0B' : '#6366F1'}
            reactiveKey={pulseKey}
            isEngaged={isEngaged || copied || isModalOpen}
            pointerX={pointerX}
            pointerY={pointerY}
            showBottomFade={false}
            className="w-40 sm:w-52 md:w-56"
            imgClassName="mx-auto h-[230px] sm:h-[290px] max-h-[138px] sm:max-h-[175px] w-auto object-cover object-top"
          />
        </div>

        <SpotlightCard
          spotlightColor="rgba(0, 229, 255, 0.14)"
          borderGlowColor="rgba(0, 229, 255, 0.4)"
          className="relative z-10"
        >
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wide text-[#F59E0B]">
                03 · Let&apos;s Collaborate
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100 text-balance">
                Let&apos;s build something resilient together.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
                Available for full-stack product engineering, React &amp; Expo builds, and backend
                architecture consulting. Reach out directly by email or connect on GitHub.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => triggerEngage(true)}
                onMouseLeave={() => triggerEngage(false)}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#050505] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-xs sm:text-sm">{CONTACT_EMAIL}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleOpenMessageModal}
                onMouseEnter={() => triggerEngage(true)}
                onMouseLeave={() => triggerEngage(false)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#161616] px-5 py-3 text-sm font-semibold text-zinc-100 hover:border-[#00E5FF]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <Mail className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-4">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => triggerEngage(true)}
                      onMouseLeave={() => triggerEngage(false)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-zinc-400 hover:bg-white/5 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>

              <p className="font-mono text-xs text-zinc-500">
                Accra, Ghana <span aria-hidden="true">·</span> GMT+0
              </p>
            </div>
          </div>
        </SpotlightCard>
      </div>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500">
        <p>
          &copy; {new Date().getFullYear()} Immanuel Q. Eshun. Engineered with React, Tailwind CSS v4 &amp; Motion.
        </p>
        <p className="font-mono text-zinc-500">
          Pure JavaScript &amp; JSX
        </p>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        recipientEmail={CONTACT_EMAIL}
        onMessagePrepared={handleMessagePrepared}
      />

      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#00E5FF]/35 bg-[#111111]/95 px-4 py-3 text-sm font-medium text-zinc-100 shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            <Check className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
            <span>{toastLabel || `Copied ${CONTACT_EMAIL}`}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
