import React from "react";

interface RamaLogoProps {
  className?: string;
  color?: string; // Tailwind color or hex
  size?: number | string;
}

export const RamaLogo: React.FC<RamaLogoProps> = ({
  className = "",
  color = "currentColor",
  size = 48,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block ${className}`}
      aria-label="RAMA Logo"
    >
      {/* Quadrant 1: Top-Left (F / Stylized R) */}
      {/* Left stem */}
      <rect x="5" y="5" width="12" height="40" fill={color} />
      {/* Top bar */}
      <rect x="5" y="5" width="35" height="12" fill={color} />
      {/* Middle bar */}
      <rect x="5" y="19" width="28" height="11" fill={color} />

      {/* Quadrant 2: Top-Right (Blocky A) */}
      {/* Outer block shell */}
      <rect x="55" y="5" width="40" height="40" rx="2" fill="none" stroke={color} strokeWidth="12" />
      {/* Middle horizontal bar */}
      <rect x="55" y="19" width="40" height="10" fill={color} />

      {/* Quadrant 3: Bottom-Left (Blocky M) */}
      {/* Left pillar */}
      <rect x="5" y="55" width="12" height="40" fill={color} />
      {/* Center drop block */}
      <rect x="17" y="55" width="11" height="24" fill={color} />
      {/* Right pillar */}
      <rect x="28" y="55" width="12" height="40" fill={color} />

      {/* Quadrant 4: Bottom-Right (Blocky A) */}
      {/* Outer block shell */}
      <rect x="55" y="55" width="40" height="40" rx="2" fill="none" stroke={color} strokeWidth="12" />
      {/* Middle horizontal bar */}
      <rect x="55" y="69" width="40" height="10" fill={color} />
    </svg>
  );
};
