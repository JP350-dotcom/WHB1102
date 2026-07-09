import React from 'react';

interface OfficialSealProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function OfficialSeal({ size = 'md', className = '' }: OfficialSealProps) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div 
      id="wh-official-seal"
      className={`rounded-full border-2 border-[#c5a059] flex items-center justify-center bg-[#001a3d] shadow-md relative overflow-hidden select-none shrink-0 ${sizeClasses[size]} ${className}`}
    >
      {/* Outer concentric gold ring */}
      <div className="absolute inset-0.5 rounded-full border border-[#c5a059]/40 flex items-center justify-center">
        {/* Inner concentric ring */}
        <div className="absolute inset-2 rounded-full border border-[#c5a059]/60 flex items-center justify-center">
          {/* Inner dark center */}
          <div className="absolute inset-1.5 rounded-full bg-[#001026] flex items-center justify-center">
            
            {/* Elegant Neoclassical Portico SVG Logo */}
            <svg 
              viewBox="0 0 100 100" 
              className="w-[70%] h-[70%] text-[#c5a059]" 
              fill="currentColor"
            >
              {/* Stars in a circular pattern on top/around */}
              <g className="opacity-70">
                <circle cx="50" cy="50" r="41" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
                {/* 7 tiny stars around the upper border */}
                <path d="M 50 14 l 0.5 1 l 1 -0.3 l -0.7 0.8 l 0.5 1 l -0.8 -0.6 l -0.8 0.6 l 0.5 -1 l -0.7 -0.8 l 1 0.3 z" />
                <path d="M 50 14 l 0.5 1 l 1 -0.3 l -0.7 0.8 l 0.5 1 l -0.8 -0.6 l -0.8 0.6 l 0.5 -1 l -0.7 -0.8 l 1 0.3 z" transform="rotate(-20 50 50)" />
                <path d="M 50 14 l 0.5 1 l 1 -0.3 l -0.7 0.8 l 0.5 1 l -0.8 -0.6 l -0.8 0.6 l 0.5 -1 l -0.7 -0.8 l 1 0.3 z" transform="rotate(-40 50 50)" />
                <path d="M 50 14 l 0.5 1 l 1 -0.3 l -0.7 0.8 l 0.5 1 l -0.8 -0.6 l -0.8 0.6 l 0.5 -1 l -0.7 -0.8 l 1 0.3 z" transform="rotate(-60 50 50)" />
                <path d="M 50 14 l 0.5 1 l 1 -0.3 l -0.7 0.8 l 0.5 1 l -0.8 -0.6 l -0.8 0.6 l 0.5 -1 l -0.7 -0.8 l 1 0.3 z" transform="rotate(20 50 50)" />
                <path d="M 50 14 l 0.5 1 l 1 -0.3 l -0.7 0.8 l 0.5 1 l -0.8 -0.6 l -0.8 0.6 l 0.5 -1 l -0.7 -0.8 l 1 0.3 z" transform="rotate(40 50 50)" />
                <path d="M 50 14 l 0.5 1 l 1 -0.3 l -0.7 0.8 l 0.5 1 l -0.8 -0.6 l -0.8 0.6 l 0.5 -1 l -0.7 -0.8 l 1 0.3 z" transform="rotate(60 50 50)" />
              </g>

              {/* White House Icon Facade */}
              {/* Flag on top */}
              <line x1="50" y1="26" x2="50" y2="38" stroke="currentColor" strokeWidth="1" />
              <polygon points="50,26 56,29 50,32" fill="#c5a059" />

              {/* Triangular Pediment */}
              <polygon points="25,46 50,37 75,46" />
              
              {/* Architrave / Frieze under pediment */}
              <rect x="27" y="46" width="46" height="3" />
              
              {/* Columns / Pillars */}
              <rect x="29" y="51" width="2.5" height="19" />
              <rect x="37" y="51" width="2.5" height="19" />
              <rect x="45" y="51" width="2.5" height="19" />
              <rect x="52" y="51" width="2.5" height="19" />
              <rect x="60" y="51" width="2.5" height="19" />
              <rect x="68" y="51" width="2.5" height="19" />
              
              {/* Horizontal trim behind columns */}
              <rect x="27" y="49" width="46" height="2" fill="white" className="opacity-40" />

              {/* Base / Stairs */}
              <rect x="24" y="70" width="52" height="3" />
              <rect x="20" y="73" width="60" height="4" />

              {/* Elegant central door arch */}
              <path d="M 47 70 A 3 3 0 0 1 53 70" fill="none" stroke="currentColor" strokeWidth="0.75" />
            </svg>

          </div>
        </div>
      </div>
    </div>
  );
}
