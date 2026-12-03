import React, { useEffect, useMemo, useState } from "react";
import { ActivitiesState, ActivityStatus } from "../types/activities";
import {
  addActivityToState,
  deleteActivityPermanently,
  dropActivityFromState,
  loadActivitiesState,
  restoreActivityToState,
} from "../utils/activitiesStore";

const ADMIN_SESSION_KEY = "nss_admin_logged_in";
const DEFAULT_IMAGE = "/assets/aistudio/organizations_logo_08092026154122_27375aec.png";

function readAdminLoggedIn(): boolean {
  try {
    return window.localStorage.getItem(ADMIN_SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

async function compressImageToDataUrl(
  file: File,
  maxWidth = 1100,
  quality = 0.75
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context unavailable."));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const ActivitiesManager: React.FC = () => {
  const [state, setState] = useState<ActivitiesState>(() => loadActivitiesState());
  const [statusFilter, setStatusFilter] = useState<ActivityStatus>("active");
  const [isAdmin, setIsAdmin] = useState<boolean>(() => readAdminLoggedIn());

  const [title, setTitle] = useState<string>("");
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [location, setLocation] = useState<string>(
    "Brijlal Biyani Science College, Amravati"
  );
  const [summary, setSummary] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>(DEFAULT_IMAGE);
  const [uploadingImage, setUploadingImage] = useState<boolean>(false);

  useEffect(() => {
    const syncAuth = () => {
      const loggedIn = readAdminLoggedIn();
      setIsAdmin(loggedIn);
      if (!loggedIn) {
        setStatusFilter("active");
      }
    };
    window.addEventListener("nss-auth-change", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("nss-auth-change", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const activeFilter: ActivityStatus = isAdmin ? statusFilter : "active";

  const visibleActivities = useMemo(() => {
    return state.activities.filter((act) => act.status === activeFilter);
  }, [state.activities, activeFilter]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isAdmin) return;
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const compressed = await compressImageToDataUrl(file);
      setImageUrl(compressed);
    } catch {
      window.alert("Could not load that image. Please choose another file.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !title.trim()) return;

    const next = addActivityToState(state, {
      title: title.trim(),
      date,
      location: location.trim() || "Brijlal Biyani Science College, Amravati",
      summary: summary.trim(),
      imageUrl: imageUrl.trim() || DEFAULT_IMAGE,
    });

    setState(next);
    setTitle("");
    setSummary("");
    setImageUrl(DEFAULT_IMAGE);
    setStatusFilter("active");
  };

  return (
    <section className="space-y-8 p-4 max-w-6xl mx-auto">
      {/* Header & Admin Active/Dropped Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">NSS Activities</h1>
          <p className="text-sm text-slate-600">
            Explore initiatives and social service drives by our NSS Unit.
          </p>
        </div>

        {isAdmin && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter("active")}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium border ${
                activeFilter === "active"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-300"
              }`}
            >
              Active ({state.activities.filter((a) => a.status === "active").length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter("dropped")}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium border ${
                activeFilter === "dropped"
                  ? "bg-amber-600 text-white border-amber-600"
                  : "bg-white text-slate-700 border-slate-300"
              }`}
            >
              Dropped ({state.activities.filter((a) => a.status === "dropped").length})
            </button>
          </div>
        )}
      </div>

      {/* Add Activity Form — Administrator Only */}
      {isAdmin && (
        <form
          onSubmit={handleAddActivity}
          className="border rounded-xl p-5 bg-white shadow-sm space-y-4"
        >
          <h2 className="text-lg font-bold text-slate-900">Add New Activity</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Activity Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Tree Plantation Drive"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Upload Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full border rounded-lg px-2 py-1.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Details / Summary
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe volunteer participation, outcomes, or camp notes..."
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              {uploadingImage ? "Compressing image..." : "Ready to add activity"}
            </span>
            <button
              type="submit"
              disabled={uploadingImage}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
              + Add Activity
            </button>
          </div>
        </form>
      )}

      {/* Activities List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {activeFilter === "active" ? "Activities" : "Dropped Activities"}
          </h2>
          <span className="text-sm text-slate-500">{visibleActivities.length} item(s)</span>
        </div>

        {visibleActivities.length === 0 ? (
          <div className="border rounded-xl p-8 text-center text-slate-500 bg-white">
            No activities found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleActivities.map((act) => (
              <article
                key={act.id}
                className="border rounded-xl overflow-hidden bg-white shadow-sm flex flex-col justify-between"
              >
                <div>
                  <img
                    src={act.imageUrl}
                    alt={act.title}
                    className="w-full h-44 object-cover bg-slate-100"
                  />
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-slate-500">{act.date}</span>
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">{act.title}</h3>
                    <p className="text-xs text-slate-500">{act.location}</p>
                    {act.summary && (
                      <p className="text-sm text-slate-700">{act.summary}</p>
                    )}
                  </div>
                </div>

                {isAdmin && (
                  <div className="px-4 py-3 bg-slate-50 border-t flex items-center justify-between gap-2">
                    {act.status === "active" ? (
                      <button
                        type="button"
                        onClick={() => setState(dropActivityFromState(state, act.id))}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-900 hover:bg-amber-200"
                      >
                        Drop
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setState(restoreActivityToState(state, act.id))}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                      >
                        Restore
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setState(deleteActivityPermanently(state, act.id))}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-100 text-red-800 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ActivitiesManager;