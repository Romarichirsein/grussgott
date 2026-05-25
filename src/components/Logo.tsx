import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  inverse?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showText = true, inverse = false }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Graphic Logo from Flyer representing the graduation caps */}
      <div className="relative flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl p-1 shadow-md border border-white/20">
        <svg
          viewBox="0 0 100 100"
          className="w-10 h-10 transform hover:scale-110 transition-transform duration-300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left Cap (Green/Teal) */}
          <path
            d="M20 38 L38 31 L56 38 L38 45 Z"
            fill="#0D9488"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <path d="M29 38.5 V46 C29 48 47 48 47 46 V38.5" fill="#0D9488" />
          <path d="M52 39 V48" stroke="#0D9488" strokeWidth="1.5" strokeLinecap="round" />
          
          {/* Center Cap (Blue) */}
          <path
            d="M32 26 L50 18 L68 26 L50 34 Z"
            fill="#1E3A8A"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <path d="M41 26.5 V35 C41 38.5 59 38.5 59 35 V26.5" fill="#1E3A8A" />
          <path d="M64 27 V38" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" />

          {/* Right Cap (Brown/Bronze) */}
          <path
            d="M44 42 L62 35 L80 42 L62 49 Z"
            fill="#B45309"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <path d="M53 42.5 V50 C53 53 71 53 71 50 V42.5" fill="#B45309" />
          <path d="M76 43 V53" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />

          {/* Open Book curve underneath caps */}
          <path
            d="M22 62 C38 52 50 64 50 64 C50 64 62 52 78 62 L74 74 C58 64 50 76 50 76 C50 76 42 64 26 74 Z"
            fill={inverse ? '#ffffff' : '#800020'}
            className="transition-colors duration-300"
          />
          
          {/* Base ribbon decoration */}
          <path
            d="M32 78 L50 71 L68 78"
            stroke={inverse ? '#D97706' : '#B45309'}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-display text-xl font-bold tracking-tight uppercase ${
            inverse ? 'text-white' : 'text-brand-maroon-700'
          }`}>
            GRÜSS GOTT
          </span>
          <span className={`text-[9px] font-mono tracking-widest uppercase mt-0.5 ${
            inverse ? 'text-brand-maroon-100/80' : 'text-gray-500'
          }`}>
            Academy & Auto-École
          </span>
        </div>
      )}
    </div>
  );
};
