import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function WhatsAppIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.49 10-10S17.55 2 12.03 2Zm0 18.23c-1.54 0-3.05-.42-4.37-1.2l-.31-.19-3.04.8.81-2.96-.2-.32a8.21 8.21 0 0 1-1.26-4.36c0-4.55 3.7-8.25 8.26-8.25 2.21 0 4.28.86 5.84 2.42a8.2 8.2 0 0 1 2.42 5.84c0 4.55-3.7 8.22-8.15 8.22Zm4.53-6.17c-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.25" cy="6.75" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CalendarIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="3.25" y="4.75" width="17.5" height="16" rx="2.5" />
      <path d="M8 2.75v4M16 2.75v4M3.25 9.75h17.5" />
      <path d="M9 14.25l2 2 4-4" />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 21.25s-6.75-5.7-6.75-11.25a6.75 6.75 0 1 1 13.5 0c0 5.55-6.75 11.25-6.75 11.25Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function ReviewStarIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="m12 3.25 2.62 5.31 5.86.85-4.24 4.13 1 5.84L12 16.62l-5.24 2.76 1-5.84-4.24-4.13 5.86-.85L12 3.25Z" />
    </svg>
  );
}

export function MoonIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M20.2 14.7A8.3 8.3 0 0 1 9.3 3.8a8.5 8.5 0 1 0 10.9 10.9Z" />
    </svg>
  );
}

export function SunIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="4.25" />
      <path d="M12 2.5v2.25M12 19.25v2.25M4.93 4.93l1.59 1.59M17.48 17.48l1.59 1.59M2.5 12h2.25M19.25 12h2.25M4.93 19.07l1.59-1.59M17.48 6.52l1.59-1.59" />
    </svg>
  );
}

export function MenuIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 7.5h16M4 12h16M4 16.5h11" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function PlusIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function SearchIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="11" cy="11" r="6.75" />
      <path d="m19.5 19.5-3.7-3.7" />
    </svg>
  );
}

export function SendIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4.5 12h14.5M13.5 6.5 19.5 12l-6 5.5" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}

/**
 * Authorial inline SVG combining a refined speech bubble with a delicate gaze / eyebrow stroke.
 * Used for the front-end assistant launcher and miniature chat header icon (no sparkles, no robot).
 */
export function AssistantGazeIcon({ className = 'w-6 h-6', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Speech bubble contour */}
      <path d="M6.5 23.5 4.75 27.25l4.4-1.15A11.4 11.4 0 1 0 6.5 23.5Z" />
      {/* Minimalist graceful eyebrow arch */}
      <path d="M10.5 13.4c2.1-2.2 5.4-2.85 9.2-1.85 1.05.28 1.9.72 2.55 1.25" />
      {/* Subtle closed-eye lash curve */}
      <path d="M11.6 17.1c1.75 1.65 4.25 2.05 6.75 1.05 1.15-.46 2.1-1.15 2.85-1.9" />
      {/* Delicate outer lash flicks */}
      <path d="M19.8 16.95l1.65.9M17.3 18.25l1.05 1.45" strokeWidth="1.35" />
    </svg>
  );
}

/**
 * Authorial minimalist gaze & arch botanical line-art for editorial service cards.
 */
export function ServiceLineArt({
  variant,
  className = 'w-24 h-24',
}: {
  variant: 'brows' | 'lashes' | 'micro' | 'waxing' | 'aesthetics' | 'courses';
  className?: string;
}) {
  switch (variant) {
    case 'brows':
      return (
        <svg
          viewBox="0 0 120 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M12 42c18-19 46-23 82-12 6 2 11 5 15 8" />
          <path d="M18 47c18-13 43-16 74-7" opacity="0.55" />
          <path d="M24 62c14 6 33 7 50 0" opacity="0.4" />
        </svg>
      );
    case 'lashes':
      return (
        <svg
          viewBox="0 0 120 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 44c18 14 48 15 74-2" />
          <path d="M36 53l-5 12M50 56l-2 13M64 55l4 13M78 50l9 10M88 43l12 7" />
        </svg>
      );
    case 'micro':
      return (
        <svg
          viewBox="0 0 120 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M14 44c16-14 41-17 72-8" />
          <path d="M28 56c10-6 22-6 32-2 10-4 22-4 32 2-10 9-22 12-32 10-10 2-22-1-32-10Z" opacity="0.7" />
        </svg>
      );
    case 'waxing':
      return (
        <svg
          viewBox="0 0 120 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M60 12c14 16 24 31 24 44a24 24 0 0 1-48 0c0-13 10-28 24-44Z" />
          <path d="M60 24c7 11 12 21 12 31a12 12 0 0 1-24 0" opacity="0.45" />
        </svg>
      );
    case 'aesthetics':
      return (
        <svg
          viewBox="0 0 120 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M34 68V34a26 26 0 0 1 52 0v34" />
          <path d="M44 68V36a16 16 0 0 1 32 0v32" opacity="0.5" />
          <line x1="22" y1="68" x2="98" y2="68" opacity="0.45" />
        </svg>
      );
    case 'courses':
      return (
        <svg
          viewBox="0 0 120 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="60" cy="40" r="26" opacity="0.45" />
          <path d="M36 42c10-12 28-14 48-6" />
          <path d="M44 52h32" opacity="0.7" />
        </svg>
      );
  }
}
