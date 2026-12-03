import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Plus, Trash2, X } from 'lucide-react';
import { GalleryCategory, GalleryItem, NssSiteData } from '../types/nss';
import { MediaFrame } from '../components/VisualFallback';
import { PhotoControl } from '../components/PhotoControl';

interface GalleryPageProps {
  data: NssSiteData;
  editMode: boolean;
  onUpdateData: (updater: (prev: NssSiteData) => NssSiteData) => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Special Camp',
  'Blood Donation',
  'Environment',
  'Cleanliness',
  'Community Outreach',
];

export const GalleryPage: React.FC<GalleryPageProps> = ({
  data,
  editMode,
  onUpdateData,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState<GalleryCategory>('Special Camp');
  const [draftDate, setDraftDate] = useState('');
  const [draftCaption, setDraftCaption] = useState('');
  const [draftImageUrl, setDraftImageUrl] = useState('');

  const filteredGallery = useMemo(() => {
    if (selectedCategory === 'All') return data.gallery;
    return data.gallery.filter((item) => item.category === selectedCategory);
  }, [data.gallery, selectedCategory]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: draftTitle.trim(),
      category: draftCategory,
      date: draftDate.trim() || '2026',
      caption: draftCaption.trim() || 'Brijlal Biyani Science College NSS Unit Archive.',
      imageUrl: draftImageUrl,
    };

    onUpdateData((prev) => ({
      ...prev,
      gallery: [newItem, ...prev.gallery],
    }));

    setDraftTitle('');
    setDraftDate('');
    setDraftCaption('');
    setDraftImageUrl('');
    setShowAddForm(false);
  };

  const handleUpdateItem = (id: string, patch: Partial<GalleryItem>) => {
    onUpdateData((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const handleDeleteItem = (id: string) => {
    setLightboxIndex(null);
    onUpdateData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((item) => item.id !== id),
    }));
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#003399] text-white border-b border-[#002266]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
              Visual Archive
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#FFD700]">
              NSS Unit Photo Gallery
            </h1>
            <p className="mt-3 text-base text-blue-100 max-w-2xl leading-relaxed">
              Moments from campus drives, rural camps, and community initiatives. Click any frame for fullscreen preview.
            </p>
          </div>

          {editMode && (
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFD700] text-[#002266] text-sm font-bold hover:bg-[#f2cc00] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddForm ? 'Close Form' : 'Add Gallery Photo'}</span>
            </button>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Add Gallery Item Form (Edit Mode) */}
        {editMode && showAddForm && (
          <form
            onSubmit={handleAddItem}
            className="rounded-xl border border-[#003399]/30 bg-slate-50 p-6 space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-[#003399]">
              Add Photo to Unit Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Photo Title *
                <input
                  type="text"
                  required
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="e.g., Campus Cleanliness Rally"
                  className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
                />
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Category
                <select
                  value={draftCategory}
                  onChange={(e) => setDraftCategory(e.target.value as GalleryCategory)}
                  className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
                >
                  {GALLERY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Month / Year
                <input
                  type="text"
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  placeholder="e.g., February 2026"
                  className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              Caption
              <input
                type="text"
                value={draftCaption}
                onChange={(e) => setDraftCaption(e.target.value)}
                placeholder="Brief context about this photograph..."
                className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
              />
            </label>

            <PhotoControl
              currentUrl={draftImageUrl}
              label="Select or Paste Photo"
              onUpdate={(url) => setDraftImageUrl(url)}
            />

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002266]"
              >
                Add to Gallery
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#003399] text-white shadow-sm'
                    : 'text-slate-700 hover:bg-white hover:text-[#003399]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredGallery.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
            <p className="font-serif text-xl font-semibold text-[#003399]">
              No gallery items in {selectedCategory}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Enable Edit Website / Photos mode to upload photographs or choose another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <figure
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative group">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#003399]"
                      aria-label={`Open fullscreen preview for ${item.title}`}
                    >
                      <MediaFrame
                        imageUrl={item.imageUrl}
                        alt={item.title}
                        category={item.category}
                        title={item.title}
                        aspectClass="aspect-[4/3]"
                        imgClassName="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-slate-900/75 text-white text-[11px] font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </span>
                    </button>
                  </div>

                  <figcaption className="p-4 space-y-2">
                    {editMode ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleUpdateItem(item.id, { title: e.target.value })}
                          className="w-full px-2.5 py-1 rounded border border-slate-300 font-serif text-sm font-bold text-[#003399]"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={item.category}
                            onChange={(e) =>
                              handleUpdateItem(item.id, {
                                category: e.target.value as GalleryCategory,
                              })
                            }
                            className="px-2 py-1 rounded border border-slate-300 text-xs"
                          >
                            {GALLERY_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={item.date}
                            onChange={(e) => handleUpdateItem(item.id, { date: e.target.value })}
                            className="px-2 py-1 rounded border border-slate-300 text-xs"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={item.caption}
                          onChange={(e) => handleUpdateItem(item.id, { caption: e.target.value })}
                          className="w-full px-2.5 py-1 rounded border border-slate-300 text-xs text-slate-600"
                        />
                        <PhotoControl
                          compact
                          currentUrl={item.imageUrl}
                          label="Replace Photo"
                          onUpdate={(url) => handleUpdateItem(item.id, { imageUrl: url })}
                        />
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <span className="font-semibold text-[#CC0000]">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.date}</span>
                        </div>
                        <h2 className="font-serif text-lg font-bold text-[#003399] leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                      </>
                    )}
                  </figcaption>
                </div>

                {editMode && (
                  <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(item.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#CC0000] hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Photo</span>
                    </button>
                  </div>
                )}
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Fullscreen Lightbox Preview Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/92 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Lightbox Bar */}
            <div className="px-5 py-3.5 bg-[#003399] text-white flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FFD700] truncate">
                  {activeLightboxItem.category} · {activeLightboxItem.date}
                </p>
                <h3 className="font-serif text-base sm:text-lg font-bold truncate">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-blue-100 tabular-nums">
                  {lightboxIndex + 1} / {filteredGallery.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/15 text-white hover:bg-white/25 transition-colors"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Visual Frame */}
            <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] min-h-[320px]">
              <MediaFrame
                imageUrl={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                category={activeLightboxItem.category}
                title={activeLightboxItem.title}
                aspectClass="w-full aspect-[16/10] max-h-[70vh]"
                imgClassName="w-full h-full object-contain bg-slate-950"
              />

              {filteredGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/75 text-white hover:bg-[#003399] transition-colors flex items-center justify-center border border-white/20"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/75 text-white hover:bg-[#003399] transition-colors flex items-center justify-center border border-white/20"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-slate-700">{activeLightboxItem.caption}</p>
              <span className="text-xs text-slate-500 whitespace-nowrap">
                Use Left/Right keys or Esc to close
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
