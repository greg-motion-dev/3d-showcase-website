// Original mark for the fictional "Nova" brand: a four-point star + wordmark.
// The same path is used by the favicon (src/app/icon.svg) and the showcase mask.
export const NOVA_STAR_PATH =
  "M12 1.5C12.9 8.2 15.8 11.1 22.5 12C15.8 12.9 12.9 15.8 12 22.5C11.1 15.8 8.2 12.9 1.5 12C8.2 11.1 11.1 8.2 12 1.5Z";

interface NovaMarkProps {
  size?: number;
  className?: string;
}

export const NovaMark = ({ size = 20, className }: NovaMarkProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="nova-mark-gradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8b7bff" />
        <stop offset="100%" stopColor="#3fd0ff" />
      </linearGradient>
    </defs>
    <path d={NOVA_STAR_PATH} fill="url(#nova-mark-gradient)" />
  </svg>
);

const NovaLogo = ({ className }: { className?: string }) => (
  <span className={`nova-logo ${className ?? ""}`}>
    <NovaMark />
    <span>nova</span>
  </span>
);

export default NovaLogo;
