// Shared JSX for the generated touch icon and social preview images.
import { NOVA_STAR_PATH } from "@/components/NovaLogo";

export const NovaStar = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8b7bff" />
        <stop offset="1" stopColor="#3fd0ff" />
      </linearGradient>
    </defs>
    <path d={NOVA_STAR_PATH} fill="url(#g)" />
  </svg>
);
