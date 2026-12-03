import React from 'react';

interface OfficialNssLogoProps {
  size?: number;
  showMotto?: boolean;
  motto?: string;
  mottoClassName?: string;
  className?: string;
}

/**
 * Displays exclusively the official NSS circular emblem uploaded by the user.
 */
export const OfficialNssLogo: React.FC<OfficialNssLogoProps> = ({
  size = 112,
  showMotto = true,
  motto = 'NOT ME BUT YOU',
  mottoClassName = 'text-xs font-semibold tracking-[0.2em] text-[#FFD700]',
  className = '',
}) => {
  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <img
        src="/assets/aistudio/organizations_logo_08092026154122_27375aec.png"
        alt="National Service Scheme Official Emblem"
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        style={{ width: size, height: size }}
        className="object-contain rounded-full bg-white p-0.5 shadow-sm shrink-0"
      />
      {showMotto && (
        <span className={`mt-2.5 text-center uppercase whitespace-nowrap ${mottoClassName}`}>
          {motto}
        </span>
      )}
    </div>
  );
};
