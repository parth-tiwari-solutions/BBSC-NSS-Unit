import React, { useRef, useState } from 'react';
import { Link2, Trash2, Upload } from 'lucide-react';
import { compressImageFile } from '../utils/storage';

interface PhotoControlProps {
  currentUrl?: string;
  onUpdate: (newUrl: string) => void;
  label?: string;
  compact?: boolean;
}

export const PhotoControl: React.FC<PhotoControlProps> = ({
  currentUrl = '',
  onUpdate,
  label = 'Update Photo',
  compact = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlDraft, setUrlDraft] = useState(currentUrl);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setBusy(true);
    try {
      const compressedDataUrl = await compressImageFile(file, 1000, 0.8);
      onUpdate(compressedDataUrl);
      setUrlDraft('');
      setShowUrlInput(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmed = urlDraft.trim();
    if (!trimmed) {
      onUpdate('');
      setShowUrlInput(false);
      return;
    }
    onUpdate(trimmed);
    setShowUrlInput(false);
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-slate-700 whitespace-nowrap">{label}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#003399] text-white font-medium hover:bg-[#002266] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{busy ? 'Compressing...' : compact ? 'Upload' : 'Upload Photo'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setUrlDraft(currentUrl.startsWith('data:') ? '' : currentUrl);
              setShowUrlInput((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white border border-slate-300 text-slate-700 font-medium hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>Paste URL</span>
          </button>

          {currentUrl && (
            <button
              type="button"
              onClick={() => {
                onUpdate('');
                setUrlDraft('');
                setShowUrlInput(false);
              }}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md bg-white border border-red-200 text-[#CC0000] font-medium hover:bg-red-50 transition-colors whitespace-nowrap shrink-0"
              title="Remove custom photo"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {showUrlInput && (
        <form onSubmit={handleApplyUrl} className="flex items-center gap-2 pt-1">
          <input
            type="url"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            placeholder="https://example.com/nss-event-photo.jpg"
            className="flex-1 min-w-0 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-md bg-[#003399] text-white font-medium hover:bg-[#002266] whitespace-nowrap shrink-0"
          >
            Apply
          </button>
        </form>
      )}

      {errorMsg && <p className="text-[#CC0000] text-[11px] font-medium">{errorMsg}</p>}
    </div>
  );
};
