import React from 'react';
import { NssSiteData, PageId } from '../types/nss';
import { OfficialNssLogo } from './KonarkEmblem';

interface FooterProps {
  data: NssSiteData;
  onNavigate: (page: PageId) => void;
  isStaff: boolean;
  onOpenLogin: () => void;
}

const FOOTER_LINKS: Array<{ page: PageId; label: string }> = [
  { page: 'home', label: 'Home' },
  { page: 'about', label: 'About Us' },
  { page: 'activities', label: 'Activities' },
  { page: 'camp', label: 'NSS Camp' },
  { page: 'gallery', label: 'Gallery' },
  { page: 'team', label: 'Team' },
  { page: 'contact', label: 'Join NSS / Contact' },
];

export const Footer: React.FC<FooterProps> = ({ data, onNavigate, isStaff, onOpenLogin }) => {
  const handleLink = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#001747] text-white border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Emblem & College Identity */}
          <div className="md:col-span-5 flex items-start gap-4">
            <OfficialNssLogo
              size={68}
              showMotto={true}
              motto={data.hero.motto}
              mottoClassName="text-[10px] font-bold tracking-[0.18em] text-[#FFD700]"
            />
            <div className="space-y-1.5">
              <h2 className="font-serif text-lg font-bold text-[#FFD700]">
                {data.contact.collegeFullName}
              </h2>
              <p className="text-xs text-blue-100 leading-relaxed">
                {data.hero.unitTitle} · Affiliated to Sant Gadge Baba Amravati University.
              </p>
              <p className="text-xs text-blue-200">{data.contact.address}</p>
            </div>
          </div>

          {/* 7-Page Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
              Sections
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => handleLink(link.page)}
                    className="text-blue-100 hover:text-[#FFD700] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              {!isStaff && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenLogin}
                    className="text-[#FFD700] hover:underline transition-colors text-left font-medium"
                  >
                    Login / Create Account
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Quick Info */}
          <div className="md:col-span-3 space-y-2 text-xs text-blue-100">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
              NSS Cell
            </h3>
            <p className="pt-1">{data.contact.email}</p>
            <p className="tabular-nums">{data.contact.phone}</p>
            <p>Social: {data.contact.socialHandle}</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200">
          <p>
            © {new Date().getFullYear()} National Service Scheme Unit, Brijlal Biyani Science College, Amravati.
          </p>
          <p className="font-semibold text-[#FFD700] tracking-[0.16em] uppercase">
            {data.hero.motto}
          </p>
        </div>
      </div>
    </footer>
  );
};
