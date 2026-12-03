import React, { useState } from 'react';
import { ActivityCategory, GalleryCategory } from '../types/nss';

interface MediaFrameProps {
  imageUrl?: string;
  alt: string;
  category?: ActivityCategory | GalleryCategory | 'Leadership' | 'Student';
  title?: string;
  initials?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  imageUrl,
  alt,
  category = 'Community Outreach',
  title = '',
  initials = '',
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  const showImg = Boolean(imageUrl && imageUrl.trim().length > 0 && !hasError);

  return (
    <div className={`relative overflow-hidden bg-slate-50 ${aspectClass} ${className}`}>
      {showImg ? (
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <FallbackArtwork category={category} title={title} initials={initials} />
      )}
    </div>
  );
};

const FallbackArtwork: React.FC<{
  category: ActivityCategory | GalleryCategory | 'Leadership' | 'Student';
  title: string;
  initials: string;
}> = ({ category, title, initials }) => {
  if (category === 'Leadership' || category === 'Student') {
    const isLeadership = category === 'Leadership';
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 ${
          isLeadership
            ? 'bg-gradient-to-br from-[#003399] via-[#002266] to-[#001747] text-white'
            : 'bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 text-[#003399]'
        }`}
      >
        <div
          className={`w-20 h-20 rounded-full flex items-center justify-center font-serif text-2xl font-semibold tracking-wide border ${
            isLeadership
              ? 'border-[#D4AF37]/60 bg-[#003399]/70 text-[#FFD700]'
              : 'border-[#003399]/20 bg-white text-[#003399]'
          }`}
        >
          {initials || 'NSS'}
        </div>
        <span
          className={`mt-3 text-[11px] tracking-[0.18em] uppercase font-medium ${
            isLeadership ? 'text-[#FFD700]/80' : 'text-slate-500'
          }`}
        >
          {isLeadership ? 'Faculty & Patron' : 'Student Leader'}
        </span>
      </div>
    );
  }

  // Thematic editorial vector scenes for activities and gallery categories
  return (
    <div className="w-full h-full relative flex flex-col justify-between p-5 bg-gradient-to-br from-[#F8FAFC] via-[#EEF3FB] to-[#E2EAF7] border-b border-slate-200/70">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-widest uppercase text-[#003399]/80">
          {category}
        </span>
        <span className="text-[11px] font-medium text-[#CC0000]">BBSC NSS</span>
      </div>

      <div className="my-auto flex items-center justify-center py-2">
        <CategoryVectorMotif category={category} />
      </div>

      <div className="text-xs font-medium text-slate-600 truncate">
        {title || 'Brijlal Biyani Science College, Amravati'}
      </div>
    </div>
  );
};

const CategoryVectorMotif: React.FC<{
  category: ActivityCategory | GalleryCategory;
}> = ({ category }) => {
  switch (category) {
    case 'Blood Donation Camp':
    case 'Blood Donation':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="60" cy="42" r="36" stroke="#003399" strokeOpacity="0.16" strokeWidth="1.5" />
          <path
            d="M60 16C60 16 40 39 40 52C40 63.046 48.954 72 60 72C71.046 72 80 63.046 80 52C80 39 60 16 60 16Z"
            fill="#CC0000"
            fillOpacity="0.9"
          />
          <path d="M60 40V58M51 49H69" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'Tree Plantation':
    case 'Environment':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="60" cy="42" r="36" stroke="#003399" strokeOpacity="0.16" strokeWidth="1.5" />
          <path d="M60 66V38" stroke="#003399" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M60 46C60 32 76 24 84 26C82 40 72 48 60 46Z" fill="#003399" fillOpacity="0.85" />
          <path d="M60 52C60 38 44 30 36 32C38 46 48 54 60 52Z" fill="#D4AF37" fillOpacity="0.9" />
          <path d="M40 66H80" stroke="#003399" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Swachh Bharat Abhiyan':
    case 'Cleanliness':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="60" cy="42" r="36" stroke="#003399" strokeOpacity="0.16" strokeWidth="1.5" />
          <circle cx="48" cy="44" r="14" stroke="#003399" strokeWidth="3" />
          <circle cx="72" cy="44" r="14" stroke="#CC0000" strokeWidth="3" />
          <path d="M32 44H34M61 44H59M86 44H88" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'Health Check-up Camp':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="60" cy="42" r="36" stroke="#003399" strokeOpacity="0.16" strokeWidth="1.5" />
          <rect x="34" y="24" width="52" height="36" rx="6" fill="#003399" fillOpacity="0.9" />
          <path d="M43 42H51L56 32L64 52L69 42H77" stroke="#FFD700" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Digital Literacy':
    case 'Community Outreach':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="60" cy="42" r="36" stroke="#003399" strokeOpacity="0.16" strokeWidth="1.5" />
          <rect x="34" y="22" width="52" height="34" rx="4" stroke="#003399" strokeWidth="3" fill="#FFFFFF" />
          <path d="M48 64H72M60 56V64" stroke="#003399" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="39" r="7" fill="#CC0000" fillOpacity="0.85" />
        </svg>
      );
    case 'Women Empowerment':
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="60" cy="42" r="36" stroke="#003399" strokeOpacity="0.16" strokeWidth="1.5" />
          <circle cx="60" cy="34" r="14" stroke="#CC0000" strokeWidth="3" />
          <path d="M60 48V68M52 59H68" stroke="#003399" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="34" r="5" fill="#D4AF37" />
        </svg>
      );
    case 'Special Camp':
    default:
      return (
        <svg viewBox="0 0 120 84" className="w-28 h-20" fill="none" aria-hidden="true">
          <circle cx="60" cy="42" r="36" stroke="#003399" strokeOpacity="0.16" strokeWidth="1.5" />
          <path d="M32 62L60 22L88 62H32Z" fill="#003399" fillOpacity="0.9" />
          <path d="M51 62L60 44L69 62H51Z" fill="#FFD700" />
        </svg>
      );
  }
};
