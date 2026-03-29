import React from 'react';

export type SkinType = 'pramuka' | 'stickman' | 'kartun';

interface FlagCharacterProps {
  leftAngle: number;
  rightAngle: number;
  className?: string;
  skin?: SkinType;
}

const FlagCharacter: React.FC<FlagCharacterProps> = ({ leftAngle, rightAngle, className = '', skin = 'pramuka' }) => {
  // Pivot points for arms (separated shoulders)
  const rightPivotX = 58; // Character's right shoulder (left side of screen)
  const leftPivotX = 82;  // Character's left shoulder (right side of screen)
  const pivotY = 50;
  const armLength = 32;

  const renderFlag = (isLeft: boolean) => {
    // isLeft means the character's left arm (right side of screen)
    const stickColor = "#78350f";
    const xOffset = isLeft ? -32 : 2;
    return (
      <g transform={`translate(0, ${armLength + 2})`}>
        <rect x="-2" y="0" width="4" height="40" fill={stickColor} rx="2" /> {/* Tongkat */}
        <g transform={`translate(${xOffset}, 2)`}>
          <rect x="0" y="0" width="30" height="30" fill="#ef4444" /> {/* Merah */}
          <polygon points="0,0 30,0 0,30" fill="#eab308" /> {/* Kuning */}
          <rect x="0" y="0" width="30" height="30" fill="none" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      </g>
    );
  };

  const renderPramuka = () => {
    const skinColor = "#ffccaa";
    const shirtColor = "#c29a6b";
    const pantsColor = "#4a3018";

    return (
      <>
        {/* Kaki */}
        <line x1="66" y1="85" x2="66" y2="120" stroke={pantsColor} strokeWidth="6" strokeLinecap="round" />
        <line x1="74" y1="85" x2="74" y2="120" stroke={pantsColor} strokeWidth="6" strokeLinecap="round" />

        {/* Baju */}
        <rect x="58" y="48" width="24" height="38" rx="6" fill={shirtColor} />
        
        {/* Sabuk */}
        <rect x="58" y="82" width="24" height="4" fill="#1f2937" />
        <rect x="68" y="81" width="4" height="6" fill="#fbbf24" rx="1" />

        {/* Hasduk */}
        <polygon points="58,48 82,48 70,60" fill="#ffffff" />
        <polygon points="58,48 82,48 70,60" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinejoin="round" />

        {/* Kepala */}
        <circle cx="70" cy="34" r="10" fill={skinColor} />
        
        {/* Topi Baret */}
        <path d="M 58 30 Q 70 18 82 30 Q 82 35 70 32 Q 58 35 58 30 Z" fill={pantsColor} />

        {/* Lengan Kanan (Kiri Pengamat) */}
        <g className="transition-transform duration-300 ease-in-out" style={{ transformOrigin: `${rightPivotX}px ${pivotY}px`, transform: `rotate(${rightAngle}deg)` }}>
          <line x1={rightPivotX} y1={pivotY} x2={rightPivotX} y2={pivotY + armLength} stroke={shirtColor} strokeWidth="6" strokeLinecap="round" />
          <line x1={rightPivotX} y1={pivotY + armLength - 2} x2={rightPivotX} y2={pivotY + armLength + 6} stroke={skinColor} strokeWidth="5" strokeLinecap="round" />
          <g transform={`translate(${rightPivotX}, ${pivotY})`}>
            {renderFlag(false)}
          </g>
        </g>

        {/* Lengan Kiri (Kanan Pengamat) */}
        <g className="transition-transform duration-300 ease-in-out" style={{ transformOrigin: `${leftPivotX}px ${pivotY}px`, transform: `rotate(${leftAngle}deg)` }}>
          <line x1={leftPivotX} y1={pivotY} x2={leftPivotX} y2={pivotY + armLength} stroke={shirtColor} strokeWidth="6" strokeLinecap="round" />
          <line x1={leftPivotX} y1={pivotY + armLength - 2} x2={leftPivotX} y2={pivotY + armLength + 6} stroke={skinColor} strokeWidth="5" strokeLinecap="round" />
          <g transform={`translate(${leftPivotX}, ${pivotY})`}>
            {renderFlag(true)}
          </g>
        </g>
      </>
    );
  };

  const renderStickman = () => {
    const strokeColor = "#1f2937";
    return (
      <>
        {/* Kaki */}
        <line x1="70" y1="85" x2="60" y2="120" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
        <line x1="70" y1="85" x2="80" y2="120" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />

        {/* Badan */}
        <line x1="70" y1="45" x2="70" y2="85" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
        
        {/* Bahu */}
        <line x1={rightPivotX} y1={pivotY} x2={leftPivotX} y2={pivotY} stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />

        {/* Kepala */}
        <circle cx="70" cy="32" r="12" fill="none" stroke={strokeColor} strokeWidth="4" />

        {/* Lengan Kanan */}
        <g className="transition-transform duration-300 ease-in-out" style={{ transformOrigin: `${rightPivotX}px ${pivotY}px`, transform: `rotate(${rightAngle}deg)` }}>
          <line x1={rightPivotX} y1={pivotY} x2={rightPivotX} y2={pivotY + armLength + 4} stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
          <g transform={`translate(${rightPivotX}, ${pivotY})`}>
            {renderFlag(false)}
          </g>
        </g>

        {/* Lengan Kiri */}
        <g className="transition-transform duration-300 ease-in-out" style={{ transformOrigin: `${leftPivotX}px ${pivotY}px`, transform: `rotate(${leftAngle}deg)` }}>
          <line x1={leftPivotX} y1={pivotY} x2={leftPivotX} y2={pivotY + armLength + 4} stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
          <g transform={`translate(${leftPivotX}, ${pivotY})`}>
            {renderFlag(true)}
          </g>
        </g>
      </>
    );
  };

  const renderKartun = () => {
    const mainColor = "#3b82f6"; // Blue
    const accentColor = "#93c5fd";
    const darkColor = "#1e3a8a";

    return (
      <>
        {/* Roda/Kaki */}
        <rect x="60" y="85" width="20" height="15" rx="4" fill={darkColor} />
        <circle cx="65" cy="105" r="6" fill="#475569" />
        <circle cx="75" cy="105" r="6" fill="#475569" />

        {/* Badan */}
        <rect x="55" y="45" width="30" height="45" rx="8" fill={mainColor} />
        <rect x="60" y="55" width="20" height="25" rx="4" fill={accentColor} />
        
        {/* Kepala */}
        <rect x="58" y="20" width="24" height="20" rx="6" fill={mainColor} />
        {/* Mata */}
        <circle cx="64" cy="28" r="3" fill="#fbbf24" />
        <circle cx="76" cy="28" r="3" fill="#fbbf24" />
        {/* Antena */}
        <line x1="70" y1="20" x2="70" y2="10" stroke={darkColor} strokeWidth="3" strokeLinecap="round" />
        <circle cx="70" cy="8" r="3" fill="#ef4444" />

        {/* Lengan Kanan */}
        <g className="transition-transform duration-300 ease-in-out" style={{ transformOrigin: `${rightPivotX}px ${pivotY}px`, transform: `rotate(${rightAngle}deg)` }}>
          <rect x={rightPivotX - 4} y={pivotY - 4} width="8" height={armLength + 8} rx="4" fill={darkColor} />
          <g transform={`translate(${rightPivotX}, ${pivotY})`}>
            {renderFlag(false)}
          </g>
        </g>

        {/* Lengan Kiri */}
        <g className="transition-transform duration-300 ease-in-out" style={{ transformOrigin: `${leftPivotX}px ${pivotY}px`, transform: `rotate(${leftAngle}deg)` }}>
          <rect x={leftPivotX - 4} y={pivotY - 4} width="8" height={armLength + 8} rx="4" fill={darkColor} />
          <g transform={`translate(${leftPivotX}, ${pivotY})`}>
            {renderFlag(true)}
          </g>
        </g>
      </>
    );
  };

  return (
    <svg viewBox="-10 -30 160 160" className={`w-full h-full ${className}`}>
      {skin === 'pramuka' && renderPramuka()}
      {skin === 'stickman' && renderStickman()}
      {skin === 'kartun' && renderKartun()}
    </svg>
  );
};

export default FlagCharacter;
