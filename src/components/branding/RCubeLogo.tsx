import React from "react";

interface RCubeLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  variant?: "light" | "dark";
}

export const RCubeLogo: React.FC<RCubeLogoProps> = ({
  className = "",
  size = "md",
  showText = true,
  variant = "light",
}) => {
  const sizeMap = {
    sm: { box: 30, text: "text-sm", sub: "text-[9px]" },
    md: { box: 38, text: "text-base", sub: "text-[10px]" },
    lg: { box: 50, text: "text-xl", sub: "text-xs" },
    xl: { box: 64, text: "text-3xl", sub: "text-sm" },
  };

  const current = sizeMap[size];
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Precision Architectural R³ Geometric Monogram */}
      <div 
        className={`relative flex items-center justify-center shrink-0 rounded-sm overflow-hidden shadow-sm transition-colors duration-200 ${
          isLight
            ? "border border-[#181B19]/20 bg-[#183D30]"
            : "border border-white/25 bg-[#19211D]"
        }`}
        style={{ width: current.box, height: current.box }}
      >
        {/* Architectural 4-corner calibration ticks */}
        <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#D47C5C]" />
        <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#D47C5C]" />
        <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-[#D47C5C]" />
        <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#D47C5C]" />

        {/* Central Monogram */}
        <div className="relative z-10 flex items-baseline font-mono font-black tracking-tighter leading-none text-white">
          <span style={{ fontSize: current.box * 0.52 }}>R</span>
          <span 
            className="text-[#D47C5C] font-bold ml-0.5" 
            style={{ fontSize: current.box * 0.32, transform: "translateY(-35%)" }}
          >
            3
          </span>
        </div>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col tracking-tight">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`font-mono font-black tracking-tight ${isLight ? "text-[#181B19]" : "text-white"} ${current.text}`}>
              R³
            </span>
            <span className={`${isLight ? "text-[#181B19]/35" : "text-white/30"} font-light text-xs`}>/</span>
            <span className={`font-sans font-bold tracking-wider text-xs uppercase ${isLight ? "text-[#181B19]" : "text-white"}`}>
              R CUBE
            </span>
          </div>
          <span className={`font-mono text-[#D47C5C] tracking-wider uppercase font-semibold mt-1 leading-none ${current.sub}`}>
            INDUSTRIAL MATERIAL EXCHANGE
          </span>
        </div>
      )}
    </div>
  );
};
