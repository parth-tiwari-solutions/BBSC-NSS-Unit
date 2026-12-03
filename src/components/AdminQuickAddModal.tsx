import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ActivityCategory, ActivityItem, GalleryCategory, GalleryItem } from '../types/nss';
import { PhotoControl } from './PhotoControl';

const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  'Blood Donation Camp',
  'Tree Plantation',
  'Swachh Bharat Abhiyan',
  'Health Check-up Camp',
  'Digital Literacy',
  'Women Empowerment',
];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Special Camp',
  'Blood Donation',
  'Environment',
  'Cleanliness',
  'Community Outreach',
];

interface AdminQuickAddModalProps {
  mode: 'activity' | 'gallery' | null;
  onClose: () => void;
  onAddActivity: (item: ActivityItem) => void;
  onAddGallery: (item: GalleryItem) => void;
}

export const AdminQuickAddModal: React.FC<AdminQuickAddModalProps> = ({
  mode,
  onClose,
  onAddActivity,
  onAddGallery,
}) => {
  const [actTitle, setActTitle] = useState('');
  const [actCategory, setActCategory] = useState<ActivityCategory>('Blood Donation Camp');
  const [actDate, setActDate] = useState('');
  const [actLocation, setActLocation] = useState('Brijlal Biyani Science College, Amravati');
  const [actParticipants, setActParticipants] = useState('');
  const [actDesc, setActDesc] = useState('');
  const [actImage, setActImage] = useState('');

  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryCategory>('Special Camp');
  const [galDate, setGalDate] = useState('');
  const [galCaption, setGalCaption] = useState('');
  const [galImage, setGalImage] = useState('');

  if (!mode) return null;

  const handleSubmitActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actTitle.trim() || !actDesc.trim()) return;
    onAddActivity({
      id: `act-${Date.now()}`,
      title: actTitle.trim(),
      category: actCategory,
      date: actDate.trim() || '2026',
      location: actLocation.trim() || 'Amravati',
      participants: actParticipants.trim() || 'NSS Volunteers',
      description: actDesc.trim(),
      imageUrl: actImage,
    });
    setActTitle('');
    setActDate('');
    setActParticipants('');
    setActDesc('');
    setActImage('');
    onClose();
  };

  const handleSubmitGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim()) return;
    onAddGallery({
      id: `gal-${Date.now()}`,
      title: galTitle.trim(),
      category: galCategory,
      date: galDate.trim() || '2026',
      caption: galCaption.trim() || 'Brijlal Biyani Science College NSS Unit Event.',
      imageUrl: galImage,
    });
    setGalTitle('');
    setGalDate('');
    setGalCaption('');
    setGalImage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'activity' ? 'Add New Activity' : 'Add Photo to Gallery'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#003399] text-white flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFD700]">
              Admin CMS
            </p>
            <h2 className="font-serif text-xl font-bold">
              {mode === 'activity' ? 'Add New NSS Activity' : 'Add Photo to Gallery'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {mode === 'activity' ? (
            <form onSubmit={handleSubmitActivity} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Activity Title *
                  <input
                    type="text"
                    required
                    value={actTitle}
                    onChange={(e) => setActTitle(e.target.value)}
                    placeholder="e.g., Campus Tree Plantation Drive"
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                  />
                </label>

                
                <label className="block text-xs font-semibold text-slate-700">
                  Date
                  <input
                    type="text"
                    value={actDate}
                    onChange={(e) => setActDate(e.target.value)}
                    placeholder="e.g., 12 August 2026"
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                  />
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  Location
                  <input
                    type="text"
                    value={actLocation}
                    onChange={(e) => setActLocation(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                  />
                </label>
              </div>

              <label className="block text-xs font-semibold text-slate-700">
                Participants / Impact Summary
                <input
                  type="text"
                  value={actParticipants}
                  onChange={(e) => setActParticipants(e.target.value)}
                  placeholder="e.g., 85 Volunteers · 200 Saplings"
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                />
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Description *
                <textarea
                  rows={3}
                  required
                  value={actDesc}
                  onChange={(e) => setActDesc(e.target.value)}
                  placeholder="Describe what volunteers accomplished..."
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                />
              </label>

              <PhotoControl
                currentUrl={actImage}
                label="Upload Activity Image or Paste URL"
                onUpdate={(url) => setActImage(url)}
              />

              {actImage && (
                <div className="rounded-lg overflow-hidden border border-slate-200 max-h-48">
                  <img
                    src={actImage}
                    alt="Activity preview"
                    referrerPolicy="no-referrer"
                    className="w-full h-44 object-cover"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002266]"
                >
                  Publish Activity
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmitGallery} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Photo Title *
                  <input
                    type="text"
                    required
                    value={galTitle}
                    onChange={(e) => setGalTitle(e.target.value)}
                    placeholder="e.g., Special Camp Morning Assembly"
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                  />
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  Category
                  <select
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value as GalleryCategory)}
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-normal"
                  >
                    {GALLERY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-xs font-semibold text-slate-700">
                Month / Year
                <input
                  type="text"
                  value={galDate}
                  onChange={(e) => setGalDate(e.target.value)}
                  placeholder="e.g., March 2026"
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                />
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Photo Caption
                <input
                  type="text"
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  placeholder="Brief description of this event moment..."
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-normal"
                />
              </label>

              <PhotoControl
                currentUrl={galImage}
                label="Upload Image File or Paste URL"
                onUpdate={(url) => setGalImage(url)}
              />

              {galImage && (
                <div className="rounded-lg overflow-hidden border border-slate-200 max-h-52">
                  <img
                    src={galImage}
                    alt="Gallery upload preview"
                    referrerPolicy="no-referrer"
                    className="w-full h-48 object-cover"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002266]"
                >
                  Add Image to Gallery
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
