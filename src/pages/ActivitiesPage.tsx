import React, { useEffect, useRef, useState } from "react";
import { UserRole } from "../types/nss";

export interface ActivityItem {
  id: string;
  name: string;
  title: string;
  date: string;
  location: string;
  description: string;
  imageUrl: string;
}

interface ActivitiesPageProps {
  data?: unknown;
  editMode?: boolean;
  userRole?: UserRole;
  onUpdateData?: unknown;
}

const STORAGE_KEY = "nss_bbsc_activities_data_v5";
const DEFAULT_ACTIVITY_IMAGE =
  "/assets/aistudio/organizations_logo_08092026154122_27375aec.png";

const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-cleanliness-1",
    name: "NSS Unit Volunteers",
    title: "Campus Cleanliness & Sapling Drive",
    date: "2026-11-18",
    location: "Brijlal Biyani Science College, Amravati",
    description:
      "Volunteers conducted campus sanitation, waste segregation, and native sapling plantation.",
    imageUrl: DEFAULT_ACTIVITY_IMAGE,
  },
  {
    id: "act-blood-2",
    name: "NSS Health Cell",
    title: "Blood Donation & Health Checkup Camp",
    date: "2026-11-24",
    location: "College Seminar Hall, Amravati",
    description:
      "Organized a voluntary blood donation drive and health screening camp for students and staff.",
    imageUrl: DEFAULT_ACTIVITY_IMAGE,
  },
];

function loadActivities(): ActivityItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ACTIVITIES));
      return INITIAL_ACTIVITIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return INITIAL_ACTIVITIES;
  }
}

function getStorageKb(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || "";
    return Math.max(1, Math.round(new Blob([raw]).size / 1024));
  } catch {
    return 1;
  }
}

async function compressImageFile(
  file: File,
  maxWidth = 1000,
  quality = 0.72
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable."));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({
  editMode = false,
  userRole = "guest",
}) => {
  const isAdmin = userRole === "administrator";
  const canManage = isAdmin && editMode;

  const [activities, setActivities] = useState<ActivityItem[]>(() =>
    loadActivities()
  );
  const [storageKb, setStorageKb] = useState<number>(() => getStorageKb());

  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [location, setLocation] = useState(
    "Brijlal Biyani Science College, Amravati"
  );
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState(DEFAULT_ACTIVITY_IMAGE);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<ActivityItem | null>(null);

  const toolbarFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const serialized = JSON.stringify(activities);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      setStorageKb(Math.max(1, Math.round(new Blob([serialized]).size / 1024)));
    } catch {
      // Ignore quota errors
    }
  }, [activities]);

  useEffect(() => {
    if (!canManage) {
      setShowAddForm(false);
      setEditingId(null);
      setEditDraft(null);
    }
  }, [canManage]);

  const handleToolbarImageSelect = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!canManage) return;
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      if (editingId && editDraft) {
        setEditDraft({ ...editDraft, imageUrl: compressed });
      } else {
        setImageUrl(compressed);
        setShowAddForm(true);
      }
    } catch {
      window.alert("Could not process image.");
    } finally {
      e.target.value = "";
    }
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canManage || !title.trim()) return;

    const newItem: ActivityItem = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim() || "NSS Unit",
      title: title.trim(),
      date,
      location: location.trim() || "Brijlal Biyani Science College, Amravati",
      description: description.trim(),
      imageUrl: imageUrl.trim() || DEFAULT_ACTIVITY_IMAGE,
    };

    setActivities((prev) => [newItem, ...prev]);
    setName("");
    setTitle("");
    setDate(new Date().toISOString().slice(0, 10));
    setLocation("Brijlal Biyani Science College, Amravati");
    setDescription("");
    setImageUrl(DEFAULT_ACTIVITY_IMAGE);
    setShowAddForm(false);
  };

  const handleReset = () => {
    if (!canManage) return;
    setActivities(INITIAL_ACTIVITIES);
    setEditingId(null);
    setEditDraft(null);
    setShowAddForm(false);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(INITIAL_ACTIVITIES)
      );
      setStorageKb(getStorageKb());
    } catch {
      // Ignore storage errors
    }
  };

  const startEdit = (item: ActivityItem) => {
    if (!canManage) return;
    setEditingId(item.id);
    setEditDraft({ ...item });
  };

  const handleEditImageFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!canManage || !editDraft) return;
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setEditDraft({ ...editDraft, imageUrl: compressed });
    } catch {
      window.alert("Could not process image.");
    }
  };

  const saveEdit = () => {
    if (!canManage || !editDraft || !editDraft.title.trim()) return;
    setActivities((prev) =>
      prev.map((item) =>
        item.id === editDraft.id
          ? {
              ...editDraft,
              name: editDraft.name.trim() || "NSS Unit",
              title: editDraft.title.trim(),
              location: editDraft.location.trim(),
              description: editDraft.description.trim(),
              imageUrl: editDraft.imageUrl.trim() || DEFAULT_ACTIVITY_IMAGE,
            }
          : item
      )
    );
    setEditingId(null);
    setEditDraft(null);
  };

  const deleteActivity = (id: string) => {
    if (!canManage) return;
    setActivities((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    if (editingId === id) {
      setEditingId(null);
      setEditDraft(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {canManage && (
        <div className="bg-[#001747] text-white rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold tracking-wide text-[#FFD700] uppercase">
              ADMINISTRATOR: DR. DEEPAK DHOTE
            </span>
            <span className="text-blue-200">
              Saved in localStorage ({storageKb} KB used)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={toolbarFileInputRef}
              type="file"
              accept="image/*"
              onChange={handleToolbarImageSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="px-3 py-1.5 rounded bg-amber-300 text-slate-950 text-xs font-bold hover:bg-amber-400"
            >
              + Add Activity
            </button>
            <button
              type="button"
              onClick={() => toolbarFileInputRef.current?.click()}
              className="px-3 py-1.5 rounded bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
            >
              Add Image
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 rounded bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600"
            >
              Reset
            </button>
          </div>
        </div>
      )}

      <div className="border-b pb-4">
        <h1 className="text-2xl font-bold text-slate-900">NSS Activities</h1>
        <p className="text-sm text-slate-600">
          Explore initiatives and social service drives by our NSS Unit.
        </p>
      </div>

      {canManage && showAddForm && (
        <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Add Activity
          </h2>
          <form onSubmit={handleAddActivity} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Coordinator / Unit Name"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Activity Title"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Date (Day / Month / Year)
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Address / Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Address or Location"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Image URL or Upload
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Image URL"
                    className="flex-1 min-w-[200px] border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleToolbarImageSelect}
                    className="border border-slate-300 rounded-lg px-2 py-1.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write activity description..."
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 rounded-lg bg-slate-200 text-slate-800 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
              >
                Save Activity
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((activity) => {
          const isEditing = canManage && editingId === activity.id && editDraft;

          return (
            <article
              key={activity.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between"
            >
              {isEditing ? (
                <div className="p-4 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    Edit Activity
                  </h3>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={editDraft.name}
                      onChange={(e) =>
                        setEditDraft({ ...editDraft, name: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={editDraft.title}
                      onChange={(e) =>
                        setEditDraft({ ...editDraft, title: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Date (Day / Month / Year)
                    </label>
                    <input
                      type="date"
                      value={editDraft.date}
                      onChange={(e) =>
                        setEditDraft({ ...editDraft, date: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Address / Location
                    </label>
                    <input
                      type="text"
                      value={editDraft.location}
                      onChange={(e) =>
                        setEditDraft({ ...editDraft, location: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={editDraft.description}
                      onChange={(e) =>
                        setEditDraft({
                          ...editDraft,
                          description: e.target.value,
                        })
                      }
                      className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleEditImageFile}
                      className="w-full border border-slate-300 rounded-lg px-2 py-1 text-xs"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setEditDraft(null);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 text-slate-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <img
                      src={activity.imageUrl}
                      alt={activity.title}
                      className="w-full h-44 object-cover bg-slate-100"
                    />
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">
                          {activity.name}
                        </span>
                        <span>{activity.date}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">
                        {activity.title}
                      </h3>
                      <p className="text-xs text-slate-500">{activity.location}</p>
                      {activity.description && (
                        <p className="text-sm text-slate-700">
                          {activity.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {canManage && (
                    <div className="px-4 py-3 bg-slate-50 border-t flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(activity)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-100 text-blue-900 hover:bg-blue-200"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteActivity(activity.id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-100 text-red-800 hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
};

export default ActivitiesPage;