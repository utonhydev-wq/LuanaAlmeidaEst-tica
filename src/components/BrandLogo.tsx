import { useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';

interface BrandLogoProps {
  sizeClass?: string;
  breathe?: boolean;
  priority?: boolean;
}

export function BrandLogo({
  sizeClass = 'w-11 h-11',
  breathe = false,
  priority = false,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative shrink-0 rounded-full aspect-square p-[2px] bg-gradient-to-br from-[#C9A472] via-[#9A7444] to-[#E3C8A0] dark:from-[#E3C598] dark:via-[#C9A472] dark:to-[#7D5E36] shadow-xs ${sizeClass} ${
        breathe ? 'animate-gentle-breathe' : ''
      }`}
    >
      <div className="w-full h-full rounded-full overflow-hidden bg-[#F3EEE8] dark:bg-[#1D1916] flex items-center justify-center">
        {!failed ? (
          <img
            src={CLINIC_INFO.logoUrl}
            alt="Logo oficial da Clínica de Beleza Luana Almeida"
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <span className="font-editorial text-lg font-semibold text-[#9A7444] dark:text-[#C9A472] tracking-wider select-none">
            LA
          </span>
        )}
      </div>
    </div>
  );
}
