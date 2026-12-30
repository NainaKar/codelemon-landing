import React from "react";

interface CodelemonLogoProps {
  className?: string;
}

export function CodelemonLogo({ className = "" }: CodelemonLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[1.15rem] font-extrabold tracking-[0.04em] ${className}`}
    >
      <span className="bg-gradient-to-r from-[#cddc00] via-[#84cc16] to-[#16a34a] bg-clip-text text-transparent">
        CODELEMON
      </span>
    </span>
  );
}
