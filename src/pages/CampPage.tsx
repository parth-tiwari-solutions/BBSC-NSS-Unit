import React from 'react';
import { NssSiteData } from '../types/nss';
import { OfficialNssLogo } from '../components/KonarkEmblem';

interface CampPageProps {
  data: NssSiteData;
  editMode: boolean;
  onUpdateData: (updater: (prev: NssSiteData) => NssSiteData) => void;
}

export const CampPage: React.FC<CampPageProps> = ({ data, editMode, onUpdateData }) => {
  const { camp } = data;

  const updateDay = (dayNumber: number, field: 'title' | 'focus' | 'morning' | 'afternoon' | 'evening', value: string) => {
    onUpdateData((prev) => ({
      ...prev,
      camp: {
        ...prev.camp,
        days: prev.camp.days.map((d) =>
          d.dayNumber === dayNumber ? { ...d, [field]: value } : d
        ),
      },
    }));
  };

  return (
    <div className="bg-[#002266] text-white min-h-[calc(100vh-4rem)]">
      {/* Royal Blue & Gold Camp Hero */}
      <section className="bg-[#003399] border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-9 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD700]">
                Residential Rural Immersion Program
              </p>

              {editMode ? (
                <div className="space-y-3 bg-[#002266]/90 p-4 rounded-xl border border-[#D4AF37]/40">
                  <input
                    type="text"
                    value={camp.campTitle}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        camp: { ...prev.camp, campTitle: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 rounded bg-white text-slate-900 font-serif text-xl font-bold"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={camp.campVillage}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          camp: { ...prev.camp, campVillage: e.target.value },
                        }))
                      }
                      className="px-3 py-1.5 rounded bg-white text-slate-900 text-sm"
                    />
                    <input
                      type="text"
                      value={camp.campDates}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          camp: { ...prev.camp, campDates: e.target.value },
                        }))
                      }
                      className="px-3 py-1.5 rounded bg-white text-slate-900 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={camp.campTheme}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        camp: { ...prev.camp, campTheme: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded bg-white text-slate-900 text-sm"
                  />
                  <textarea
                    rows={3}
                    value={camp.campSummary}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        camp: { ...prev.camp, campSummary: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded bg-white text-slate-900 text-sm"
                  />
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#FFD700] leading-tight">
                    {camp.campTitle}
                  </h1>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#FFD700]/95 font-medium">
                    <span>{camp.campVillage}</span>
                    <span aria-hidden="true" className="text-white/40">
                      ·
                    </span>
                    <span className="tabular-nums">{camp.campDates}</span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    Theme: {camp.campTheme}
                  </p>
                  <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-3xl">
                    {camp.campSummary}
                  </p>
                </>
              )}
            </div>

            <div className="lg:col-span-3 flex justify-start lg:justify-end">
              <div className="rounded-xl bg-[#002266] border border-[#D4AF37]/40 p-5 flex flex-col items-center">
                <OfficialNssLogo
                  size={104}
                  motto={data.hero.motto}
                  mottoClassName="text-xs font-bold tracking-[0.2em] text-[#FFD700]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Day Schedule Cards in Royal Blue & Gold */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D4AF37]/30">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
              Day 1 through Day 7 Itinerary
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#FFD700]">
              7-Day Special Camp Schedule
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-blue-100">
            Daily routine begins at 5:30 AM with Prabhat Pheri & Shramdaan
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {camp.days.map((day) => (
            <article
              key={day.dayNumber}
              className="rounded-xl bg-[#003399] border border-[#D4AF37]/40 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D4AF37]/25">
                  <span className="font-serif text-lg font-bold text-[#FFD700] tabular-nums">
                    {day.dayLabel}
                  </span>
                  {editMode ? (
                    <input
                      type="text"
                      value={day.focus}
                      onChange={(e) => updateDay(day.dayNumber, 'focus', e.target.value)}
                      className="px-2 py-1 rounded bg-white text-slate-900 text-xs font-medium"
                    />
                  ) : (
                    <span className="text-xs font-medium text-blue-100">{day.focus}</span>
                  )}
                </div>

                {editMode ? (
                  <div className="mt-4 space-y-3">
                    <input
                      type="text"
                      value={day.title}
                      onChange={(e) => updateDay(day.dayNumber, 'title', e.target.value)}
                      className="w-full px-3 py-1.5 rounded bg-white text-slate-900 font-serif text-base font-bold"
                    />
                    <label className="block text-xs text-[#FFD700] font-semibold">
                      Morning Session
                      <textarea
                        rows={2}
                        value={day.morning}
                        onChange={(e) => updateDay(day.dayNumber, 'morning', e.target.value)}
                        className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900 text-xs font-normal"
                      />
                    </label>
                    <label className="block text-xs text-[#FFD700] font-semibold">
                      Afternoon Fieldwork
                      <textarea
                        rows={2}
                        value={day.afternoon}
                        onChange={(e) => updateDay(day.dayNumber, 'afternoon', e.target.value)}
                        className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900 text-xs font-normal"
                      />
                    </label>
                    <label className="block text-xs text-[#FFD700] font-semibold">
                      Evening Samvad & Cultural
                      <textarea
                        rows={2}
                        value={day.evening}
                        onChange={(e) => updateDay(day.dayNumber, 'evening', e.target.value)}
                        className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900 text-xs font-normal"
                      />
                    </label>
                  </div>
                ) : (
                  <>
                    <h3 className="mt-4 font-serif text-xl font-bold text-[#FFD700]">
                      {day.title}
                    </h3>

                    <dl className="mt-4 space-y-3 text-sm">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                        <dt className="sm:col-span-3 text-xs font-semibold uppercase tracking-wider text-[#FFD700]/90 pt-0.5">
                          Morning
                        </dt>
                        <dd className="sm:col-span-9 text-blue-50 leading-relaxed">
                          {day.morning}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 pt-2 border-t border-white/10">
                        <dt className="sm:col-span-3 text-xs font-semibold uppercase tracking-wider text-[#FFD700]/90 pt-0.5">
                          Afternoon
                        </dt>
                        <dd className="sm:col-span-9 text-blue-50 leading-relaxed">
                          {day.afternoon}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 pt-2 border-t border-white/10">
                        <dt className="sm:col-span-3 text-xs font-semibold uppercase tracking-wider text-[#FFD700]/90 pt-0.5">
                          Evening
                        </dt>
                        <dd className="sm:col-span-9 text-blue-50 leading-relaxed">
                          {day.evening}
                        </dd>
                      </div>
                    </dl>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
