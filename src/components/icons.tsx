// Original, minimal line icons for the fictional Nova brand.
import type { FeatureIcon as FeatureIconName } from "@/constants";
import { NOVA_STAR_PATH } from "./NovaLogo";

interface IconProps {
  size?: number;
  className?: string;
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const featurePaths: Record<FeatureIconName, React.ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3.5 7.5 12 13l8.5-5.5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <circle cx="9" cy="10" r="1.75" />
      <path d="m4 17.5 5-4.5 3.5 3 3-2.5 4.5 4" />
    </>
  ),
  summary: (
    <>
      <path d="M5 6h14M5 10h14M5 14h9M5 18h6" />
      <path d="M18.5 14.5v5M16 17h5" />
    </>
  ),
  share: (
    <>
      <circle cx="12" cy="12" r="1.75" />
      <path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
    </>
  ),
  pen: (
    <>
      <path d="M15.5 4.5 19.5 8.5 9 19H5v-4L15.5 4.5Z" />
      <path d="M13.5 6.5l4 4" />
    </>
  ),
};

export const FeatureIcon = ({
  name,
  size = 52,
  className,
}: IconProps & { name: FeatureIconName }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    {...stroke}
  >
    {featurePaths[name]}
  </svg>
);

export const LaptopIcon = ({ size = 96, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    {...stroke}
    stroke="#fff"
  >
    <rect x="4.5" y="5" width="15" height="10.5" rx="1.25" />
    <path d="M2.5 18.5h19" />
  </svg>
);

export const SunIcon = ({ size = 96, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    {...stroke}
    stroke="#ffa53d"
    strokeWidth={1.75}
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </svg>
);

export const BatteryIcon = ({ size = 96, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="battery-gradient" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#35a98a" />
        <stop offset="100%" stopColor="#6dd400" />
      </linearGradient>
    </defs>
    <rect
      x="2.5"
      y="7"
      width="17"
      height="10"
      rx="2.5"
      fill="none"
      stroke="url(#battery-gradient)"
      strokeWidth="1.5"
    />
    <rect x="4.5" y="9" width="13" height="6" rx="1" fill="url(#battery-gradient)" />
    <path d="M21 10.5v3" stroke="#6dd400" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const SparkleIcon = ({ size = 96, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="sparkle-gradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3fd0ff" />
        <stop offset="50%" stopColor="#8b7bff" />
        <stop offset="100%" stopColor="#ff6fb1" />
      </linearGradient>
    </defs>
    <path d={NOVA_STAR_PATH} fill="url(#sparkle-gradient)" />
  </svg>
);
