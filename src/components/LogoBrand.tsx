import React from 'react';
import { useMedia } from '../context/MediaContext';
import { Camera } from 'lucide-react';

interface LogoBrandProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showRegNo?: boolean;
  className?: string;
  variant?: 'full' | 'icon-only' | 'horizontal' | 'badge';
  onClick?: () => void;
  allowEdit?: boolean;
}

export const LogoBrand: React.FC<LogoBrandProps> = ({
  size = 'md',
  showRegNo = true,
  className = '',
  variant = 'full',
  onClick,
  allowEdit = false,
}) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';
  const isXl = size === 'xl';

  let mediaContext = null;
  try {
    mediaContext = useMedia();
  } catch {
    // context fallback
  }

  const customLogoUrl = mediaContext?.mediaState?.customLogoUrl;
  const logoMode = mediaContext?.mediaState?.logoMode || 'vector';

  return (
    <div 
      className={`inline-flex flex-col select-none relative ${onClick ? 'cursor-pointer group' : ''} ${className}`} 
      id="cuss-fusion-brand-logo"
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      title="CUSS FUSION PVT LTD • Reg No: 0293431"
    >
      {/* Registration Number Header */}
      {showRegNo && variant !== 'horizontal' && (
        <div className={`flex items-center gap-1.5 ${variant === 'full' ? 'self-start mb-1' : 'self-center mb-1'}`}>
          <span className={`font-mono font-bold tracking-wider text-slate-400 dark:text-slate-400 uppercase ${
            isSm ? 'text-[8px]' : isXl ? 'text-xs' : 'text-[9px]'
          }`}>
            REG NO:0293431
          </span>
        </div>
      )}

      {/* If custom uploaded image logo is active */}
      {customLogoUrl && logoMode === 'custom-image' ? (
        <div className={`flex items-center gap-3 ${variant === 'horizontal' ? 'flex-row' : 'flex-col'}`}>
          <div className={`relative flex items-center justify-center shrink-0 overflow-hidden rounded-2xl ${
            isSm ? 'w-10 h-10' : isLg ? 'w-24 h-24' : isXl ? 'w-32 h-32' : 'w-14 h-14'
          }`}>
            <img 
              src={customLogoUrl} 
              alt="CUSS FUSION PVT LTD Logo" 
              className="w-full h-full object-contain drop-shadow" 
            />
          </div>
          {variant !== 'icon-only' && (
            <div className={`flex flex-col leading-none ${variant === 'horizontal' ? 'text-left items-start' : 'text-center items-center'}`}>
              {showRegNo && variant === 'horizontal' && (
                <span className="text-[8px] font-mono font-bold tracking-widest text-sky-400 uppercase mb-0.5">
                  REG NO: 0293431
                </span>
              )}
              <div className="flex items-start">
                <span className={`font-black tracking-tight text-[#0f2c59] dark:text-white font-display uppercase ${
                  isSm ? 'text-base' : isLg ? 'text-4xl' : isXl ? 'text-5xl' : 'text-2xl'
                }`}>
                  CUSS
                </span>
                <span className={`font-bold text-[#0f2c59] dark:text-sky-300 ml-0.5 ${
                  isSm ? 'text-[7px]' : isLg ? 'text-xs' : isXl ? 'text-sm' : 'text-[9px]'
                }`}>
                  ®
                </span>
              </div>
              <span className={`font-black tracking-wide text-[#ff7800] dark:text-[#ff8500] font-display uppercase ${
                isSm ? 'text-xs' : isLg ? 'text-2xl' : isXl ? 'text-3xl' : 'text-base'
              }`}>
                FUSION
              </span>
              <span className={`font-extrabold tracking-[0.2em] text-[#0f2c59] dark:text-slate-300 uppercase ${
                isSm ? 'text-[7px] mt-0.5' : isLg ? 'text-xs mt-1' : isXl ? 'text-sm mt-1' : 'text-[9px] mt-0.5'
              }`}>
                PVT LTD
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className={`flex ${variant === 'horizontal' ? 'flex-row items-center gap-3.5' : 'flex-col items-center'}`}>
          {/* Splash Icon with 5 Exact Droplets from Reference Image 2 */}
          <div className={`relative flex items-center justify-center shrink-0 transition-transform ${onClick ? 'group-hover:scale-105' : ''} ${
            isSm ? 'w-8 h-8' : isLg ? 'w-20 h-20' : isXl ? 'w-24 h-24' : 'w-12 h-12'
          }`}>
            <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
              {/* Droplet 1: Cyan / Sky Blue (Far Left) */}
              <path
                d="M36 94C32 78 37 56 54 40C49 56 48 76 42 94C40 98 37 98 36 94Z"
                fill="url(#dropletCyanGrad)"
              />
              
              {/* Droplet 2: Deep Vibrant Blue (Inner Left - Tallest blue) */}
              <path
                d="M56 100C52 74 58 44 66 22C72 44 68 74 62 100C60 105 57 105 56 100Z"
                fill="url(#dropletBlueGrad)"
              />
              
              {/* Droplet 3: Vibrant Orange (Top Right Splash) */}
              <path
                d="M68 54C78 38 88 28 98 20C93 32 86 46 76 56C72 59 67 57 68 54Z"
                fill="url(#dropletOrangeGrad)"
              />
              
              {/* Droplet 4: Fresh Emerald Green (Middle Right Splash) */}
              <path
                d="M74 74C86 62 96 52 106 44C99 56 91 68 81 78C76 81 72 78 74 74Z"
                fill="url(#dropletGreenGrad)"
              />
              
              {/* Droplet 5: Warm Amber / Orange (Bottom Right Splash) */}
              <path
                d="M75 94C88 84 99 78 106 73C96 85 87 96 79 101C75 104 72 99 75 94Z"
                fill="url(#dropletAmberGrad)"
              />

              {/* Premium Vibrant Gradients */}
              <defs>
                <linearGradient id="dropletCyanGrad" x1="34" y1="40" x2="52" y2="98" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00b4d8" />
                  <stop offset="1" stopColor="#0077b6" />
                </linearGradient>
                <linearGradient id="dropletBlueGrad" x1="54" y1="22" x2="70" y2="105" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0284c7" />
                  <stop offset="1" stopColor="#0f3c7a" />
                </linearGradient>
                <linearGradient id="dropletOrangeGrad" x1="68" y1="20" x2="98" y2="58" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ff8500" />
                  <stop offset="1" stopColor="#ea580c" />
                </linearGradient>
                <linearGradient id="dropletGreenGrad" x1="72" y1="44" x2="106" y2="80" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#22c55e" />
                  <stop offset="1" stopColor="#15803d" />
                </linearGradient>
                <linearGradient id="dropletAmberGrad" x1="72" y1="73" x2="106" y2="102" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fb923c" />
                  <stop offset="1" stopColor="#c2410c" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {variant !== 'icon-only' && (
            <div className={`flex flex-col leading-none ${variant === 'horizontal' ? 'text-left items-start' : 'text-center items-center'}`}>
              {/* Horizontal Reg No subheader if in horizontal layout */}
              {showRegNo && variant === 'horizontal' && (
                <span className="text-[8px] font-mono font-bold tracking-widest text-sky-400 uppercase mb-0.5">
                  REG NO: 0293431
                </span>
              )}

              {/* CUSS text with registered trademark symbol */}
              <div className="flex items-start">
                <span className={`font-black tracking-tight text-[#0f2c59] dark:text-white font-display uppercase ${
                  isSm ? 'text-base' : isLg ? 'text-4xl' : isXl ? 'text-5xl' : 'text-2xl'
                }`}>
                  CUSS
                </span>
                <span className={`font-bold text-[#0f2c59] dark:text-sky-300 ml-0.5 ${
                  isSm ? 'text-[7px]' : isLg ? 'text-xs' : isXl ? 'text-sm' : 'text-[9px]'
                }`}>
                  ®
                </span>
              </div>

              {/* FUSION in bold signature orange */}
              <span className={`font-black tracking-wide text-[#ff7800] dark:text-[#ff8500] font-display uppercase ${
                isSm ? 'text-xs' : isLg ? 'text-2xl' : isXl ? 'text-3xl' : 'text-base'
              }`}>
                FUSION
              </span>

              {/* PVT LTD in bold dark navy / white */}
              <span className={`font-extrabold tracking-[0.2em] text-[#0f2c59] dark:text-slate-300 uppercase ${
                isSm ? 'text-[7px] mt-0.5' : isLg ? 'text-xs mt-1' : isXl ? 'text-sm mt-1' : 'text-[9px] mt-0.5'
              }`}>
                PVT LTD
              </span>
            </div>
          )}
        </div>
      )}

      {/* Optional quick edit camera trigger on hover */}
      {allowEdit && mediaContext && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            mediaContext.openMediaModal('logo');
          }}
          className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-slate-900/90 text-sky-400 border border-slate-700 hover:bg-sky-500 hover:text-slate-950 transition-all opacity-0 group-hover:opacity-100 shadow-md cursor-pointer z-10"
          title="Change or Upload Custom Logo"
        >
          <Camera className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};

