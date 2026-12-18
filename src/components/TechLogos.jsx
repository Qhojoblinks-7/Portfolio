function normalizeLogoName(name) {
  const lower = name.toLowerCase();
  if (lower.includes('react native') || lower.includes('expo')) return 'React Native (Expo)';
  if (lower.includes('react')) return 'React.js';
  if (lower.includes('javascript')) return 'JavaScript (ES6+/JSX)';
  if (lower.includes('tailwind')) return 'Tailwind CSS v4';
  if (lower.includes('shadcn')) return 'shadcn/ui';
  if (lower.includes('zustand')) return 'Zustand';
  if (lower.includes('tanstack query')) return 'TanStack Query';
  if (lower.includes('tanstack router')) return 'TanStack Router';
  if (lower.includes('python')) return 'Python';
  if (lower.includes('django')) return 'Django & DRF';
  if (lower.includes('postgis')) return 'PostGIS';
  if (lower.includes('postgres')) return 'PostgreSQL';
  if (lower.includes('supabase')) return 'Supabase';
  if (lower.includes('firebase')) return 'Firebase';
  if (lower.includes('docker')) return 'Docker';
  return name;
}

export function TechLogo({ name, className = 'h-5 w-5 shrink-0' }) {
  const key = normalizeLogoName(name);
  switch (key) {
    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.1"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.1"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'React Native (Expo)':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.2 4.2 19.3c-.4.8.5 1.6 1.2 1.1l6.1-4.8a.8.8 0 0 1 1 0l6.1 4.8c.7.5 1.6-.3 1.2-1.1L12 3.2Z"
            stroke="#E4E4E7"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.8" r="1.4" fill="#00E5FF" />
        </svg>
      );

    case 'JavaScript (ES6+/JSX)':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <path
            d="M10.8 11.2v5.3c0 1.3-.7 2-1.9 2-.7 0-1.3-.3-1.7-.8m6.6-5.2c0-.9.8-1.4 1.9-1.4 1 0 1.7.4 2.1 1.1m-4 4.1c.4.8 1.2 1.2 2.2 1.2 1.2 0 2-.6 2-1.5 0-.9-.6-1.3-1.9-1.7l-.7-.2c-1-.3-1.6-.7-1.6-1.5"
            stroke="#111111"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Tailwind CSS v4':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'shadcn/ui':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" stroke="#52525B" strokeWidth="1.3" />
          <path
            d="M17.2 10.8 10.8 17.2M15.8 6.8 6.8 15.8"
            stroke="#FAFAFA"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Zustand':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7.2" cy="7.5" r="2.2" fill="#D97706" />
          <circle cx="16.8" cy="7.5" r="2.2" fill="#D97706" />
          <circle cx="12" cy="13.2" r="6.2" fill="#F59E0B" />
          <circle cx="9.8" cy="12.2" r="0.8" fill="#18181B" />
          <circle cx="14.2" cy="12.2" r="0.8" fill="#18181B" />
          <ellipse cx="12" cy="14.8" rx="2" ry="1.4" fill="#FEF3C7" />
          <circle cx="12" cy="14.3" r="0.65" fill="#18181B" />
        </svg>
      );

    case 'TanStack Query':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#FF4154" strokeWidth="1.7" />
          <path
            d="M7.5 14.5c1.5-2.6 4.1-4.5 7.7-5M8.5 17c2-1.8 4.4-2.8 7.5-3"
            stroke="#F59E0B"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="15.8" cy="8.8" r="1.4" fill="#FF4154" />
        </svg>
      );

    case 'TanStack Router':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="6" cy="12" r="2.2" fill="#10B981" />
          <circle cx="18" cy="6.5" r="2.2" fill="#00E5FF" />
          <circle cx="18" cy="17.5" r="2.2" fill="#6366F1" />
          <path
            d="M8.2 12h3.1c1.4 0 2.1-1 2.7-2.4l1.1-2.1M11.3 12c1.4 0 2.1 1 2.7 2.4l1.1 2.1"
            stroke="#A1A1AA"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 3C8.8 3 9 4.3 9 4.3V6h3v.8H7.2S5 6.6 5 9.8c0 3.2 1.9 3.1 1.9 3.1h1.1v-1.6s-.1-1.9 1.9-1.9h3.2s1.8 0 1.8-1.7V4.8S15.2 3 11.9 3Zm-1.7 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c3.1 0 2.9-1.3 2.9-1.3V18h-3v-.8h4.8s2.2.2 2.2-3c0-3.2-1.9-3.1-1.9-3.1H16v1.6s.1 1.9-1.9 1.9h-3.2s-1.8 0-1.8 1.7v2.9S8.8 21 12.1 21Zm1.7-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'Django & DRF':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#092E20" stroke="#10B981" strokeWidth="1.2" />
          <path
            d="M10.5 6.8v7.6c0 1.8-.9 2.6-2.3 2.6-.7 0-1.2-.2-1.6-.4m3.9-4.5a2.3 2.3 0 0 0-1.9-.9c-1.3 0-2.2 1-2.2 2.5s.9 2.4 2.2 2.4c.8 0 1.4-.3 1.9-.9m3.6-8.4v.8m0 2.1v5.6c0 1.8-.8 2.7-2.2 2.9"
            stroke="#34D399"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.2 6.8c-1.4-1.5-3.6-2.1-5.2-1.7-1.7-.4-3.8.2-5.2 1.7-1.6 1.7-1.7 4.7-.7 6.8.7 1.5 1.8 2.5 3.1 2.7l.4 2.9c.1.7.8 1.2 1.5 1 .6-.1 1-.7 1-1.3v-2.6h.8c1.6 0 3.1-.7 4.1-2 1.4-1.9 1.6-5.7.2-7.5Z"
            stroke="#60A5FA"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="9.6" cy="9.7" r="0.9" fill="#60A5FA" />
          <circle cx="14.4" cy="9.7" r="0.9" fill="#60A5FA" />
        </svg>
      );

    case 'PostGIS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="4" ry="8.5" stroke="#38BDF8" strokeWidth="1.2" />
          <path d="M4 12h16" stroke="#38BDF8" strokeWidth="1.2" />
          <path
            d="M15.8 7.5a2.7 2.7 0 0 1 2.7 2.7c0 2-2.7 4.6-2.7 4.6s-2.7-2.6-2.7-4.6a2.7 2.7 0 0 1 2.7-2.7Z"
            fill="#00E5FF"
            stroke="#050505"
            strokeWidth="1"
          />
        </svg>
      );

    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.3 20.6c-.5.6-1.5.3-1.5-.5v-6.6h6.4c1.2 0 1.8 1.4 1.1 2.3l-6 4.8ZM10.7 3.4c.5-.6 1.5-.3 1.5.5v6.6H5.8c-1.2 0-1.8-1.4-1.1-2.3l6-4.8Z"
            fill="#3ECF8E"
          />
        </svg>
      );

    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 17.3 8.1 3.7c.1-.7 1-.9 1.4-.3l2.6 4.7-6.6 9.2Z" fill="#FFA000" />
          <path d="M5.5 17.3 14.3 9l2.4 4.4-11.2 3.9Z" fill="#F57C00" />
          <path d="m16.7 7.6 1.8 9.7-6.5 3.6-6.5-3.6 11.2-9.7Z" fill="#FFCA28" />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 11.5h2.2V9.3H7v2.2Zm2.8 0H12V9.3H9.8v2.2Zm2.8 0h2.2V9.3h-2.2v2.2Zm-2.8-2.8H12V6.5H9.8v2.2Zm2.8 0h2.2V6.5h-2.2v2.2Z"
            fill="#2496ED"
          />
          <path
            d="M21 12.6c-.7-.5-1.9-.6-2.8-.3-.2-1-.9-1.9-1.8-2.4l-.4-.2-.2.4c-.4.9-.5 2-.1 3-.4.2-.9.4-1.6.4H3.6c-.2 2.4.7 4.7 2.4 6.1 1.6 1.3 3.9 1.9 6.3 1.9 5.1 0 8.8-2.4 10.3-6.8.5 0 1.4 0 1.9-1 .1-.1.3-.5.4-.7l-.9-.4Z"
            fill="#2496ED"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="#00E5FF" strokeWidth="1.5" />
        </svg>
      );
  }
}
