import React from "react";

interface RCubeLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
}

export const RCubeLogo: React.FC<RCubeLogoProps> = ({
  className = "",
  size = "md",
  showText = true,
}) => {
  const sizeMap = {
    sm: { box: 30, text: "text-sm", sub: "text-[9px]" },
    md: { box: 38, text: "text-base", sub: "text-[10px]" },
    lg: { box: 50, text: "text-xl", sub: "text-xs" },
    xl: { box: 64, text: "text-3xl", sub: "text-sm" },
  };

  const current = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Precision Architectural R³ Geometric Monogram */}
      <div 
        className="relative flex items-center justify-center shrink-0 border border-white/25 bg-obsidian-900 rounded-sm overflow-hidden shadow-sm"
        style={{ width: current.box, height: current.box }}
      >
        {/* Architectural 4-corner calibration ticks */}
        <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-copper-400" />
        <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-copper-400" />
        <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-copper-400" />
        <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-copper-400" />

        {/* Central Monogram */}
        <div className="relative z-10 flex items-baseline font-mono font-black tracking-tighter leading-none text-white">
          <span style={{ fontSize: current.box * 0.52 }}>R</span>
          <span 
            className="text-copper-400 font-bold ml-0.5" 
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
            <span className={`font-mono font-black tracking-tight text-white ${current.text}`}>
              R³
            </span>
            <span className="text-white/30 font-light text-xs">/</span>
            <span className="font-sans font-bold text-white tracking-wider text-xs uppercase">
              R CUBE
            </span>
          </div>
          <span className={`font-mono text-copper-400/90 tracking-wider uppercase font-medium mt-1 leading-none ${current.sub}`}>
            INDUSTRIAL MATERIAL EXCHANGE
          </span>
        </div>
      )}
    </div>
  );
};
