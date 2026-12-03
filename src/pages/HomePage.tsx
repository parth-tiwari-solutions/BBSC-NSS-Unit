import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NssSiteData, PageId, UserRole } from '../types/nss';
import { OfficialNssLogo } from '../components/KonarkEmblem';
import { PhotoControl } from '../components/PhotoControl';

interface HomePageProps {
  data: NssSiteData;
  editMode: boolean;
  userRole: UserRole;
  onUpdateData: (updater: (prev: NssSiteData) => NssSiteData) => void;
  onNavigate: (page: PageId) => void;
}

const DEFAULT_GROUP_PHOTO = '/assets/nss-group-photo.jpg';
const BIYANI_LOGO_URL = '/assets/biyani-logo.png';

export const HomePage: React.FC<HomePageProps> = ({
  data,
  editMode,
  userRole,
  onUpdateData,
  onNavigate,
}) => {
  const { hero, stats, about } = data;
  const [heroImgFailed, setHeroImgFailed] = React.useState(false);

  React.useEffect(() => {
    setHeroImgFailed(false);
  }, [hero.heroImageUrl]);

  const activeHeroImage =
    !heroImgFailed && hero.heroImageUrl && hero.heroImageUrl.trim()
      ? hero.heroImageUrl
      : DEFAULT_GROUP_PHOTO;

  const canEditHome = editMode && userRole === 'administrator';

  const navigateTo = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Official Ministry / University Institutional Strip */}
      <div className="bg-[#001747] text-blue-100 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          {canEditHome ? (
            <input
              type="text"
              value={hero.affiliationLine}
              onChange={(e) =>
                onUpdateData((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, affiliationLine: e.target.value },
                }))
              }
              className="w-full max-w-2xl px-2.5 py-1 rounded bg-white text-slate-900 text-xs"
            />
          ) : (
            <p className="font-medium">{hero.affiliationLine}</p>
          )}
          <span className="font-semibold text-[#FFD700] tracking-wider uppercase">
            Motto: {hero.motto}
          </span>
        </div>
      </div>

      {/* Full-Width Hero Image Banner — Anchored to Bottom so People in Group Photo Are Visible */}
      <section className="relative text-white overflow-hidden border-b border-[#002266]">
        <img
          src={activeHeroImage}
          alt="Brijlal Biyani Science College NSS Unit Group Photo"
          referrerPolicy="no-referrer"
          onError={() => {
            if (activeHeroImage !== DEFAULT_GROUP_PHOTO) {
              setHeroImgFailed(true);
            }
          }}
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/35"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-36 min-h-[480px] sm:min-h-[540px] flex flex-col justify-start">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-12">
            {/* Left Side: Official NSS Emblem + Motto */}
            <div className="shrink-0 flex flex-col items-center">
              <OfficialNssLogo
                size={136}
                showMotto={true}
                motto={hero.motto}
                mottoClassName="text-xs font-bold tracking-[0.22em] text-[#FFD700]"
              />
            </div>

            {/* Center: Banner Typography & Actions */}
            <div className="flex-1 space-y-4">
              {canEditHome ? (
                <div className="space-y-3 bg-[#001747]/85 p-4 rounded-xl border border-[#D4AF37]/40 max-w-2xl">
                  <input
                    type="text"
                    value={hero.unitTitle}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, unitTitle: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded bg-white text-slate-900 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={hero.collegeName}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, collegeName: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded bg-white text-slate-900 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    value={hero.headline}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, headline: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded bg-white text-slate-900 font-serif text-lg font-bold"
                  />
                  <textarea
                    rows={2}
                    value={hero.subheadline}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, subheadline: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded bg-white text-slate-900 text-sm"
                  />
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
                      {hero.unitTitle}
                    </p>
                    <p className="text-base sm:text-lg font-semibold text-white">
                      {hero.collegeName}
                    </p>
                  </div>

                  <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFD700] leading-[1.15] max-w-3xl">
                    {hero.headline}
                  </h1>

                  <p className="text-base sm:text-lg text-blue-50/95 leading-relaxed max-w-2xl">
                    {hero.subheadline}
                  </p>
                </>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#CC0000] text-white text-sm font-semibold hover:bg-[#a80000] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Join NSS Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('activities')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/35 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Activities</span>
                </button>
              </div>
            </div>

            {/* Right Side: Brijlal Biyani Science College Logo */}
            <div className="shrink-0 flex flex-col items-center">
              <img
                src={BIYANI_LOGO_URL}
                alt="Brijlal Biyani Science College, Amravati Logo"
                className="w-32 h-32 sm:w-36 sm:h-36 object-contain drop-shadow-lg"
              />
            </div>
          </div>

          {canEditHome && (
            <div className="mt-6 max-w-xl">
              <PhotoControl
                currentUrl={hero.heroImageUrl}
                label="Upload Hero Banner Image"
                onUpdate={(newUrl) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, heroImageUrl: newUrl },
                  }))
                }
              />
            </div>
          )}
        </div>
      </section>

      {/* Directly Below the Hero Image: Impact Stats Strip */}
      <section className="bg-slate-50 border-b border-slate-200" aria-label="NSS Impact Statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                {canEditHome ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          stats: prev.stats.map((item, idx) =>
                            idx === index ? { ...item, value: e.target.value } : item
                          ),
                        }))
                      }
                      aria-label={`Stat value ${index + 1}`}
                      className="w-full px-2.5 py-1 rounded border border-slate-300 bg-white text-xl font-bold text-[#003399] tabular-nums"
                    />
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          stats: prev.stats.map((item, idx) =>
                            idx === index ? { ...item, label: e.target.value } : item
                          ),
                        }))
                      }
                      aria-label={`Stat label ${index + 1}`}
                      className="w-full px-2.5 py-1 rounded border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                    />
                    <input
                      type="text"
                      value={stat.detail}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          stats: prev.stats.map((item, idx) =>
                            idx === index ? { ...item, detail: e.target.value } : item
                          ),
                        }))
                      }
                      aria-label={`Stat detail ${index + 1}`}
                      className="w-full px-2.5 py-1 rounded border border-slate-300 bg-white text-xs text-slate-600"
                    />
                  </div>
                ) : (
                  <>
                    <div className="font-serif text-3xl sm:text-4xl font-bold text-[#003399] tabular-nums">
                      {stat.value}
                    </div>
                    <div className="mt-2">
                      <h2 className="font-sans text-sm font-bold text-slate-900 uppercase tracking-wider">
                        {stat.label}
                      </h2>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{stat.detail}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Information About NSS: Logo, Motto, Motive & What NSS Volunteers Do */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Part A: What is NSS & Its Motive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-slate-200">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CC0000]">
              National Service Scheme · Est. 1969
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
              What is NSS & Our Core Motive
            </h2>
            <p className="text-base text-slate-700 leading-[1.8] max-w-prose">
              {about.historyBody}
            </p>
            <p className="text-base text-slate-700 leading-[1.8] max-w-prose">
              {about.missionBody}
            </p>
          </div>

          {/* Logo & Motto Meaning Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#003399] text-white p-8 flex flex-col items-center text-center">
            <OfficialNssLogo
              size={140}
              showMotto={true}
              motto={hero.motto}
              mottoClassName="text-sm font-bold tracking-[0.22em] text-[#FFD700]"
            />
            <h3 className="mt-5 font-serif text-xl font-bold text-[#FFD700]">
              The Emblem & Motto
            </h3>
            <p className="mt-2.5 text-sm text-blue-100 leading-relaxed">
              The NSS badge is inspired by the giant Rath Wheel of the Konark Sun Temple. Its 8 spokes represent 24 hours of readiness for social service. Red stands for youthful energy and vitality, navy blue signifies the cosmos, and the motto <strong className="text-white">“Not Me But You”</strong> reflects selfless service and democratic fellowship.
            </p>
          </div>
        </div>

        {/* Part B: What Do NSS Volunteers Do? */}
        <div className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6D0B]">
              Role & Responsibilities
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
              What Do NSS Volunteers Do?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              Under the overarching goal of <strong>“Education Through Community Service”</strong>, every NSS volunteer at Brijlal Biyani Science College commits 120 hours of social service each academic year alongside regular studies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
              <span className="text-xs font-bold text-[#CC0000]">01 · Public Health</span>
              <h3 className="font-serif text-lg font-bold text-[#003399]">
                Blood & Health Camps
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Organize annual voluntary blood donation drives, hemoglobin screenings, eye check-ups, and preventive health literacy in Amravati.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
              <span className="text-xs font-bold text-[#CC0000]">02 · Environment</span>
              <h3 className="font-serif text-lg font-bold text-[#003399]">
                Green & Clean Drives
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Lead Swachh Bharat cleanliness campaigns, plastic-free campus pledges, native sapling plantations, and water conservation initiatives.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
              <span className="text-xs font-bold text-[#CC0000]">03 · Education & Equity</span>
              <h3 className="font-serif text-lg font-bold text-[#003399]">
                Literacy & Empowerment
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Conduct digital literacy workshops, scientific temper demonstrations for school children, and women empowerment and nutrition seminars.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
              <span className="text-xs font-bold text-[#CC0000]">04 · Rural Immersion</span>
              <h3 className="font-serif text-lg font-bold text-[#003399]">
                7-Day Special Camp
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reside in an adopted village for seven days of Shramdaan, socio-economic surveys, street plays, and grassroots rural development.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};