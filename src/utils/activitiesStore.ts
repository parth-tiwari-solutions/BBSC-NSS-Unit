export type ActivityStatus = "active" | "dropped";

export interface NssActivity {
  id: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  imageUrl: string;
  status: ActivityStatus;
  createdAt: string;
}

export interface ActivitiesState {
  activities: NssActivity[];
}

const STORAGE_KEY = "nss_bbsc_activities_state_v1";
const DEFAULT_IMAGE = "/assets/aistudio/organizations_logo_08092026154122_27375aec.png";

export const DEFAULT_ACTIVITIES: NssActivity[] = [
  {
    id: "act-101",
    title: "Campus Cleanliness & Sapling Drive",
    date: "2026-11-18",
    location: "Brijlal Biyani Science College, Amravati",
    summary:
      "Volunteers cleared campus waste zones, set up segregation bins, and planted native saplings.",
    imageUrl: DEFAULT_IMAGE,
    status: "active",
    createdAt: "2026-11-18T09:00:00.000Z",
  },
];

export function loadActivitiesState(): ActivitiesState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { activities: DEFAULT_ACTIVITIES };
    const parsed = JSON.parse(raw) as Partial<ActivitiesState>;
    return {
      activities: Array.isArray(parsed.activities) ? parsed.activities : DEFAULT_ACTIVITIES,
    };
  } catch {
    return { activities: DEFAULT_ACTIVITIES };
  }
}

export function saveActivitiesState(state: ActivitiesState): ActivitiesState {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  return state;
}

export function addActivityToState(
  state: ActivitiesState,
  input: Omit<NssActivity, "id" | "status" | "createdAt">
): ActivitiesState {
  const newActivity: NssActivity = {
    ...input,
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    status: "active",
    createdAt: new Date().toISOString(),
  };

  return saveActivitiesState({
    activities: [newActivity, ...state.activities],
  });
}

export function dropActivityFromState(state: ActivitiesState, activityId: string): ActivitiesState {
  return saveActivitiesState({
    activities: state.activities.map((act) =>
      act.id === activityId ? { ...act, status: "dropped" as const } : act
    ),
  });
}

export function restoreActivityToState(state: ActivitiesState, activityId: string): ActivitiesState {
  return saveActivitiesState({
    activities: state.activities.map((act) =>
      act.id === activityId ? { ...act, status: "active" as const } : act
    ),
  });
}

export function deleteActivityPermanently(state: ActivitiesState, activityId: string): ActivitiesState {
  return saveActivitiesState({
    activities: state.activities.filter((act) => act.id !== activityId),
  });
}