import React, { useState } from 'react';
import { Menu, X, Check, LogOut, LogIn } from 'lucide-react';
import { AuthSession, PageId } from '../types/nss';
import { OfficialNssLogo } from './KonarkEmblem';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  auth: AuthSession;
  onOpenLogin: () => void;
  onLogout: () => void;
  editMode: boolean;
  onToggleEditMode: () => void;
  onOpenQuickAdd?: (type: 'activity' | 'gallery') => void;
  onResetToDefault?: () => void;
  storageUsageKB?: number;
  storageWarning?: string;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'activities', label: 'Activities' },
  { id: 'camp', label: 'NSS Camp' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Join NSS' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  auth,
  onOpenLogin,
  onLogout,
  editMode,
  onToggleEditMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const canEdit =
    auth.role === 'administrator' ||
    auth.role === 'teacher' ||
    (auth.role === 'student' && auth.designation === 'Student Leader');

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left shrink-0"
        >
          <OfficialNssLogo size={36} showMotto={false} />
          <span className="font-serif text-lg font-bold text-[#003399] tracking-tight">
            BBSC NSS Unit
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#003399] font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#CC0000] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {auth.role === 'guest' ? (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#003399] text-white text-xs font-semibold hover:bg-[#002266] transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login / Create Account</span>
            </button>
          ) : (
            <>
              {canEdit && (
                <button
                  type="button"
                  onClick={onToggleEditMode}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    editMode
                      ? 'bg-amber-300 text-slate-950 hover:bg-amber-400'
                      : 'bg-blue-50 text-[#003399] border border-blue-200 hover:bg-blue-100'
                  }`}
                >
                  {editMode && <Check className="w-3.5 h-3.5" />}
                  <span>{editMode ? 'Done Editing' : 'Edit Site'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                activePage === item.id
                  ? 'bg-blue-50 text-[#003399] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-2">
            {auth.role === 'guest' ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full px-3.5 py-2 rounded-lg bg-[#003399] text-white text-xs font-semibold"
              >
                Login / Create Account
              </button>
            ) : (
              <>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() => {
                      onToggleEditMode();
                      setMobileMenuOpen(false);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-amber-300 text-slate-950 text-xs font-semibold"
                  >
                    {editMode ? '✓ Done Editing' : 'Edit Site'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-800 text-xs font-semibold"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};