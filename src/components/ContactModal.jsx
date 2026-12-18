import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, Mail, Send, X } from 'lucide-react';

const PROJECT_TYPES = [
  'Full-Stack Web App',
  'Mobile App (Expo)',
  'Django & PostgreSQL API',
  'Consulting & Architecture',
];

export default function ContactModal({
  isOpen,
  onClose,
  recipientEmail,
  onMessagePrepared,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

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
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copiedDraft) return undefined;
    const timer = setTimeout(() => setCopiedDraft(false), 2400);
    return () => clearTimeout(timer);
  }, [copiedDraft]);

  function buildSubject() {
    return `[Portfolio Inquiry] ${topic} — ${name.trim() || 'New Message'}`;
  }

  function buildBody() {
    return [
      `Hi Immanuel,`,
      '',
      message.trim(),
      '',
      `---`,
      `From: ${name.trim()}`,
      `Reply-to: ${email.trim()}`,
      `Topic: ${topic}`,
    ].join('\n');
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      return true;
    } catch {
      return false;
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const formatted = `To: ${recipientEmail}\nSubject: ${buildSubject()}\n\n${buildBody()}`;
    await copyText(formatted);
    setCopiedDraft(true);
    setSubmitted(true);
    if (onMessagePrepared) {
      onMessagePrepared();
    }
  }

  async function handleCopyDraft() {
    const formatted = `To: ${recipientEmail}\nSubject: ${buildSubject()}\n\n${buildBody()}`;
    await copyText(formatted);
    setCopiedDraft(true);
  }

  function handleResetForm() {
    setSubmitted(false);
    setError('');
  }

  const encodedSubject = encodeURIComponent(buildSubject());
  const encodedBody = encodeURIComponent(buildBody());
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    recipientEmail
  )}&su=${encodedSubject}&body=${encodedBody}`;
  const mailtoUrl = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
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
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#111111] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-xs text-[#00E5FF]">
                  Direct Message <span aria-hidden="true">·</span> {recipientEmail}
                </p>
                <h2
                  id="contact-modal-title"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-100"
                >
                  Send a Message
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#161616] text-zinc-300 hover:border-white/25 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Kwame Mensah"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#00E5FF]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#00E5FF]/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-xs text-zinc-400"
                  >
                    Project Focus
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-[#00E5FF]/60 focus:outline-none"
                  >
                    {PROJECT_TYPES.map((item) => (
                      <option key={item} value={item} className="bg-[#111111]">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your timeline, stack, or what you'd like to build..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#00E5FF]/60 focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] rounded-xl border border-white/10 bg-[#161616] px-4 py-2.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 p-4">
                  <div className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">
                        Your message is ready &amp; copied to clipboard
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                        Choose how you&apos;d like to send it to {recipientEmail}:
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Open in Gmail</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#161616] px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:border-[#00E5FF]/50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                    <span>Open Mail App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#161616] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
                  >
                    Edit message
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
