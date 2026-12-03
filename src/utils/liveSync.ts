export interface NssActivityItem {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  summary: string;
  imageUrl: string;
}

export interface NssGalleryItem {
  id: string;
  caption: string;
  date: string;
  imageUrl: string;
}

export interface NssAnnouncementItem {
  id: string;
  title: string;
  date: string;
  message: string;
}

export interface LiveNssDataset {
  updatedAt: string;
  activities: NssActivityItem[];
  gallery: NssGalleryItem[];
  announcements: NssAnnouncementItem[];
}

const DRAFT_STORAGE_KEY = "nss_bbsc_live_draft_v1";

export async function fetchLiveNssDataset(
  fallback: LiveNssDataset
): Promise<LiveNssDataset> {
  try {
    const response = await fetch(`/data/nss-data.json?t=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) return fallback;
    const data = (await response.json()) as LiveNssDataset;
    return {
      updatedAt: data.updatedAt || fallback.updatedAt,
      activities: Array.isArray(data.activities) ? data.activities : fallback.activities,
      gallery: Array.isArray(data.gallery) ? data.gallery : fallback.gallery,
      announcements: Array.isArray(data.announcements)
        ? data.announcements
        : fallback.announcements,
    };
  } catch {
    return fallback;
  }
}

export function saveDraftDataset(dataset: LiveNssDataset): void {
  localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(dataset));
}

export function loadDraftDataset(): LiveNssDataset | null {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LiveNssDataset) : null;
  } catch {
    return null;
  }
}

export function exportDatasetJson(dataset: LiveNssDataset): void {
  const blob = new Blob([JSON.stringify(dataset, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nss-data.json";
  a.click();
  URL.revokeObjectURL(url);
}

export async function triggerGitHubPublish(params: {
  owner: string;
  repo: string;
  githubToken: string;
  dataset: LiveNssDataset;
}): Promise<void> {
  const { owner, repo, githubToken, dataset } = params;

  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/dispatches`,
    {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${githubToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event_type: "publish-nss-data",
        client_payload: {
          dataset: {
            ...dataset,
            updatedAt: new Date().toISOString(),
          },
        },
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`GitHub dispatch failed (${response.status}): ${errText}`);
  }
}