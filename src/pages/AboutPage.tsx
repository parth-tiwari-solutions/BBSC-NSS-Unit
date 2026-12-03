import React from 'react';
import { NssSiteData } from '../types/nss';
import { OfficialNssLogo } from '../components/KonarkEmblem';

interface AboutPageProps {
  data: NssSiteData;
  editMode: boolean;
  onUpdateData: (updater: (prev: NssSiteData) => NssSiteData) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ data, editMode, onUpdateData }) => {
  const { about, hero } = data;

  return (
    <div>
      {/* Institutional Banner */}
      <section className="bg-[#003399] text-white border-b border-[#002266]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
            Heritage & Philosophy
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#FFD700] max-w-3xl">
            About the National Service Scheme & Our College Unit
          </h1>
          <p className="mt-3 text-base text-blue-100 max-w-2xl leading-relaxed">
            Rooted in Mahatma Gandhi’s ideals of rural reconstruction and democratic service since 1969, adapted for science scholars at Brijlal Biyani Science College, Amravati.
          </p>
        </div>
      </section>

      {/* History & Mission Editorial Columns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 pb-12 border-b border-slate-200">
          {/* History Since 1969 */}
          <article className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
              01 · National Foundation (Est. 24 September 1969)
            </p>
            {editMode ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={about.historyTitle}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      about: { ...prev.about, historyTitle: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-md border border-slate-300 font-serif text-xl font-bold text-[#003399]"
                />
                <textarea
                  rows={6}
                  value={about.historyBody}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      about: { ...prev.about, historyBody: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm text-slate-700 leading-relaxed"
                />
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
                  {about.historyTitle}
                </h2>
                <p className="text-base text-slate-700 leading-[1.8] max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#003399] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                  {about.historyBody}
                </p>
              </>
            )}
          </article>

          {/* Unit Mission */}
          <article className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6D0B]">
              02 · Brijlal Biyani Science College, Amravati
            </p>
            {editMode ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={about.missionTitle}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      about: { ...prev.about, missionTitle: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-md border border-slate-300 font-serif text-xl font-bold text-[#003399]"
                />
                <textarea
                  rows={6}
                  value={about.missionBody}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      about: { ...prev.about, missionBody: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm text-slate-700 leading-relaxed"
                />
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
                  {about.missionTitle}
                </h2>
                <p className="text-base text-slate-700 leading-[1.8] max-w-prose">
                  {about.missionBody}
                </p>
                <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-500 block">
                      University Affiliation
                    </span>
                    <span className="font-semibold text-slate-900">
                      Sant Gadge Baba Amravati University
                    </span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-500 block">
                      Core Principle
                    </span>
                    <span className="font-semibold text-[#CC0000]">
                      Personality Development Through Service
                    </span>
                  </div>
                </div>
              </>
            )}
          </article>
        </div>

        {/* Meaning of the 8-Spoke Konark Sun Temple Rath Wheel */}
        <div className="pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Emblem Showcase Column */}
            <div className="lg:col-span-5 rounded-2xl bg-[#003399] text-white p-8 flex flex-col items-center text-center border border-[#002266]">
              <OfficialNssLogo
                size={188}
                motto={hero.motto}
                mottoClassName="text-sm font-bold tracking-[0.22em] text-[#FFD700]"
              />

              <div className="mt-6 pt-6 border-t border-white/15 w-full grid grid-cols-2 gap-4 text-left text-xs">
                <div>
                  <span className="font-semibold text-[#FFD700] block">Crimson Red Field</span>
                  <span className="text-blue-100 mt-0.5 block leading-relaxed">
                    Signifies youthful energy, blood, vitality, and active courage.
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#FFD700] block">Royal Navy Blue</span>
                  <span className="text-blue-100 mt-0.5 block leading-relaxed">
                    Signifies the cosmos and the expansive reach of social service.
                  </span>
                </div>
              </div>
            </div>

            {/* 8 Spokes Breakdown */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6D0B]">
                  03 · Emblem Anatomy
                </p>
                {editMode ? (
                  <div className="space-y-3 mt-2">
                    <input
                      type="text"
                      value={about.wheelTitle}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          about: { ...prev.about, wheelTitle: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-md border border-slate-300 font-serif text-xl font-bold text-[#003399]"
                    />
                    <textarea
                      rows={4}
                      value={about.wheelBody}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          about: { ...prev.about, wheelBody: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm text-slate-700"
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
                      {about.wheelTitle}
                    </h2>
                    <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-prose">
                      {about.wheelBody}
                    </p>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {about.spokes.map((spoke, index) => (
                  <div
                    key={spoke.number}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    {editMode ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={spoke.title}
                          onChange={(e) =>
                            onUpdateData((prev) => ({
                              ...prev,
                              about: {
                                ...prev.about,
                                spokes: prev.about.spokes.map((s, idx) =>
                                  idx === index ? { ...s, title: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-2 py-1 rounded border border-slate-300 bg-white text-xs font-bold text-[#003399]"
                        />
                        <textarea
                          rows={2}
                          value={spoke.meaning}
                          onChange={(e) =>
                            onUpdateData((prev) => ({
                              ...prev,
                              about: {
                                ...prev.about,
                                spokes: prev.about.spokes.map((s, idx) =>
                                  idx === index ? { ...s, meaning: e.target.value } : s
                                ),
                              },
                            }))
                          }
                          className="w-full px-2 py-1 rounded border border-slate-300 bg-white text-xs text-slate-700"
                        />
                      </div>
                    ) : (
                      <>
                        <span className="text-xs font-bold text-[#CC0000] tabular-nums">
                          Spoke {spoke.number}
                        </span>
                        <h3 className="mt-1 font-sans text-sm font-bold text-[#003399]">
                          {spoke.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {spoke.meaning}
                        </p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
