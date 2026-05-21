import React from "react";

interface WeAreSignatureProps {
  className?: string;
  color?: string;
}

export const WeAreSignature: React.FC<WeAreSignatureProps> = ({
  className = "",
  color = "#E5B80B", // Bright gold-yellow
}) => {
  return (
    <svg
      viewBox="0 0 160 55"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-11 md:h-13 inline-block select-none transform -rotate-3 hover:scale-105 active:scale-95 transition-transform duration-300 ${className}`}
      aria-label="We Are"
    >
      <path
        d="M12 28 C 12 10, 22 6, 26 12 C 30 20, 22 42, 18 45 C 14 47, 10 42, 14 30 C 18 18, 32 15, 36 24 C 40 32, 34 40, 32 42 C 30 44, 28 42, 30 35 C 32 28, 42 22, 48 30 C 52 35, 48 42, 45 44 C 42 46, 40 44, 42 38"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="path-draw"
      />
      <path
        d="M62 30 C 65 22, 72 20, 75 25 C 78 30, 74 38, 70 41 C 66 44, 62 42, 64 35 C 66 28, 74 22, 80 22 C 86 22, 84 28, 80 32 C 76 36, 70 38, 72 41 C 74 44, 78 44, 82 41"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="path-draw"
      />
      <path
        d="M92 28 C 95 21, 101 18, 104 22 C 107 26, 105 32, 101 35 C 97 38, 93 37, 95 31 C 97 25, 105 18, 112 18 C 118 18, 122 22, 118 30 C 114 38, 104 42, 105 44 C 106 46, 110 45, 114 41"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="path-draw"
      />
    </svg>
  );
};
