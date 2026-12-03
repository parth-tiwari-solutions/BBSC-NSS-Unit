import { ActivitiesState, NssActivity } from "../types/activities";

const STORAGE_KEY = "nss_bbsc_activities_state_v1";

export const DEFAULT_CATEGORIES = [
  "Environment",
  "Health & Blood Donation",
  "Community & Village Camp",
  "Awareness & Youth",
  "Uncategorized",
];

export const DEFAULT_ACTIVITIES: NssActivity[] = [
  {
    id: "act-101",
    title: "Campus Cleanliness & Sapling Drive",
    date: "2026-11-18",
    location: "Brijlal Biyani Science College, Amravati",
    category: "Environment",
    summary:
      "Volunteers cleared campus waste zones, set up segregation bins, and planted native saplings.",
    imageUrl: "/assets/aistudio/organizations_logo_08092026154122_27375aec.png",
    status: "active",
    createdAt: "2026-11-18T09:00:00.000Z",
  },
  {
    id: "act-102",
    title: "Blood Donation & Health Checkup Camp",
    date: "2026-11-24",
    location: "College Seminar Hall, Amravati",
    category: "Health & Blood Donation",
    summary:
      "Organized a voluntary blood donation drive and basic health screening with local medical volunteers.",
    imageUrl: "/assets/aistudio/organizations_logo_08092026154122_27375aec.png",
    status: "active",
    createdAt: "2026-11-24T10:00:00.000Z",
  },
];

function normalizeCategories(categories: string[], activities: NssActivity[]): string[] {
  const set = new Set<string>(["Uncategorized", ...categories]);
  for (const act of activities) {
    if (act.category && act.category.trim()) {
      set.add(act.category.trim());
    }
  }
  return Array.from(set);
}

export function loadActivitiesState(): ActivitiesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        categories: normalizeCategories(DEFAULT_CATEGORIES, DEFAULT_ACTIVITIES),
        activities: DEFAULT_ACTIVITIES,
      };
    }
    const parsed = JSON.parse(raw) as Partial<ActivitiesState>;
    const activities = Array.isArray(parsed.activities) ? parsed.activities : DEFAULT_ACTIVITIES;
    const baseCategories = Array.isArray(parsed.categories)
      ? parsed.categories
      : DEFAULT_CATEGORIES;

    return {
      categories: normalizeCategories(baseCategories, activities),
      activities,
    };
  } catch {
    return {
      categories: normalizeCategories(DEFAULT_CATEGORIES, DEFAULT_ACTIVITIES),
      activities: DEFAULT_ACTIVITIES,
    };
  }
}

export function saveActivitiesState(state: ActivitiesState): ActivitiesState {
  const normalized: ActivitiesState = {
    categories: normalizeCategories(state.categories, state.activities),
    activities: state.activities,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

export function addCategoryToState(state: ActivitiesState, rawName: string): ActivitiesState {
  const name = rawName.trim();
  if (!name) return state;
  return saveActivitiesState({
    ...state,
    categories: [...state.categories, name],
  });
}

export function deleteCategoryFromState(
  state: ActivitiesState,
  categoryToDelete: string
): ActivitiesState {
  if (categoryToDelete === "Uncategorized") return state;

  const updatedActivities = state.activities.map((act) =>
    act.category === categoryToDelete ? { ...act, category: "Uncategorized" } : act
  );

  const remainingCategories = state.categories.filter((c) => c !== categoryToDelete);

  return saveActivitiesState({
    categories: remainingCategories,
    activities: updatedActivities,
  });
}

export function addActivityToState(
  state: ActivitiesState,
  input: Omit<NssActivity, "id" | "status" | "createdAt">
): ActivitiesState {
  const cleanCategory = input.category.trim() || "Uncategorized";
  const newActivity: NssActivity = {
    ...input,
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    category: cleanCategory,
    status: "active",
    createdAt: new Date().toISOString(),
  };

  return saveActivitiesState({
    categories: [...state.categories, cleanCategory],
    activities: [newActivity, ...state.activities],
  });
}

export function dropActivityFromState(state: ActivitiesState, activityId: string): ActivitiesState {
  const updated = state.activities.map((act) =>
    act.id === activityId ? { ...act, status: "dropped" as const } : act
  );
  return saveActivitiesState({
    ...state,
    activities: updated,
  });
}

export function restoreActivityToState(state: ActivitiesState, activityId: string): ActivitiesState {
  const updated = state.activities.map((act) =>
    act.id === activityId ? { ...act, status: "active" as const } : act
  );
  return saveActivitiesState({
    ...state,
    activities: updated,
  });
}

export function deleteActivityPermanently(
  state: ActivitiesState,
  activityId: string
): ActivitiesState {
  const updated = state.activities.filter((act) => act.id !== activityId);
  return saveActivitiesState({
    ...state,
    activities: updated,
  });
}