import { DEFAULT_NSS_DATA } from '../data/defaultNssData';
import {
  AccountCategory,
  AuthSession,
  NssSiteData,
  UserAccount,
  VolunteerApplication,
} from '../types/nss';

const SITE_DATA_KEY = 'bbsc_nss_site_data_v1';
const APPLICATIONS_KEY = 'bbsc_nss_applications_v1';
const AUTH_KEY = 'bbsc_nss_auth_v2';
const ACCOUNTS_KEY = 'bbsc_nss_accounts_v1';

export const DEFAULT_ACCOUNTS: UserAccount[] = [
  {
    id: 'acc-admin-1',
    category: 'administrator',
    fullName: 'Dr. Deepak Dhote',
    email: 'admin@bbsc.edu',
    password: 'Admin@123',
    departmentOrClass: 'Principal Office, BBSC Amravati',
    designation: 'Administrator',
    createdAt: '2026-01-01',
  },
  {
    id: 'acc-teacher-1',
    category: 'teacher',
    fullName: 'Mr. Vivek Panpaliya',
    email: 'teacher@bbsc.edu',
    password: 'Teacher@123',
    departmentOrClass: 'NSS Programme Officer',
    designation: 'NSS Programme Officer',
    createdAt: '2026-01-01',
  },
  {
    id: 'acc-student-1',
    category: 'student',
    fullName: 'Shraddha Yadav',
    email: 'student@bbsc.edu',
    password: 'Student@123',
    departmentOrClass: 'B.Sc. Final Year',
    designation: 'Student Leader',
    createdAt: '2026-01-01',
  },
];

const DEFAULT_GUEST_SESSION: AuthSession = {
  role: 'guest',
  displayName: 'Visitor',
  title: 'Public Visitor',
};

export function loadAccounts(): UserAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) {
      window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(DEFAULT_ACCOUNTS));
      return DEFAULT_ACCOUNTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return DEFAULT_ACCOUNTS;
  } catch {
    return DEFAULT_ACCOUNTS;
  }
}

export function saveAccounts(accounts: UserAccount[]): void {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage errors
  }
}

export function registerAccount(input: {
  category: AccountCategory;
  fullName: string;
  email: string;
  password: string;
  departmentOrClass: string;
  designation: string;
}): { ok: boolean; account?: UserAccount; error?: string } {
  const existing = loadAccounts();
  const normalizedEmail = input.email.trim().toLowerCase();

  if (existing.some((acc) => acc.email.toLowerCase() === normalizedEmail)) {
    return {
      ok: false,
      error: 'An account with this email or username already exists. Please log in instead.',
    };
  }

  const newAccount: UserAccount = {
    id: `acc-${Date.now()}`,
    category: input.category,
    fullName: input.fullName.trim(),
    email: normalizedEmail,
    password: input.password,
    departmentOrClass: input.departmentOrClass.trim(),
    designation: input.designation.trim(),
    createdAt: new Date().toISOString().split('T')[0],
  };

  saveAccounts([newAccount, ...existing]);
  return { ok: true, account: newAccount };
}

export function authenticateAccount(
  category: AccountCategory,
  email: string,
  password: string
): { ok: boolean; session?: AuthSession; error?: string } {
  const accounts = loadAccounts();
  const normalizedEmail = email.trim().toLowerCase();
  const matched = accounts.find(
    (acc) => acc.category === category && acc.email.toLowerCase() === normalizedEmail
  );

  if (!matched) {
    return {
      ok: false,
      error: `No ${category} account found for "${email}". Please check the category or create an account.`,
    };
  }

  if (matched.password !== password) {
    return {
      ok: false,
      error: 'Incorrect password. Please try again.',
    };
  }

  const roleLabel =
    matched.category === 'administrator'
      ? 'Administrator'
      : matched.category === 'teacher'
      ? 'Teacher'
      : 'Student';

  return {
    ok: true,
    session: {
      role: matched.category,
      displayName: matched.fullName,
      email: matched.email,
      title: `${roleLabel} · ${matched.designation}`,
      designation: matched.designation,
    },
  };
}

export function loadAuthSession(): AuthSession {
  try {
    const raw = window.localStorage.getItem(AUTH_KEY);
    if (!raw) return DEFAULT_GUEST_SESSION;
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (
      parsed.role === 'student' ||
      parsed.role === 'teacher' ||
      parsed.role === 'administrator'
    ) {
      return {
        role: parsed.role,
        displayName: parsed.displayName ?? 'NSS Member',
        email: parsed.email,
        title: parsed.title ?? 'NSS Portal User',
        designation: parsed.designation,
      };
    }
    return DEFAULT_GUEST_SESSION;
  } catch {
    return DEFAULT_GUEST_SESSION;
  }
}

export function saveAuthSession(session: AuthSession): void {
  try {
    if (session.role === 'guest') {
      window.localStorage.removeItem(AUTH_KEY);
    } else {
      window.localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadSiteData(): NssSiteData {
  try {
    const raw = window.localStorage.getItem(SITE_DATA_KEY);
    if (!raw) return DEFAULT_NSS_DATA;
    const parsed = JSON.parse(raw) as Partial<NssSiteData>;
    return {
      hero: { ...DEFAULT_NSS_DATA.hero, ...(parsed.hero ?? {}) },
      stats: Array.isArray(parsed.stats) && parsed.stats.length > 0 ? parsed.stats : DEFAULT_NSS_DATA.stats,
      about: {
        ...DEFAULT_NSS_DATA.about,
        ...(parsed.about ?? {}),
        spokes:
          parsed.about && Array.isArray(parsed.about.spokes) && parsed.about.spokes.length > 0
            ? parsed.about.spokes
            : DEFAULT_NSS_DATA.about.spokes,
      },
      activities: Array.isArray(parsed.activities) ? parsed.activities : DEFAULT_NSS_DATA.activities,
      camp: {
        ...DEFAULT_NSS_DATA.camp,
        ...(parsed.camp ?? {}),
        days:
          parsed.camp && Array.isArray(parsed.camp.days) && parsed.camp.days.length > 0
            ? parsed.camp.days
            : DEFAULT_NSS_DATA.camp.days,
      },
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_NSS_DATA.gallery,
      team: Array.isArray(parsed.team) ? parsed.team : DEFAULT_NSS_DATA.team,
      contact: { ...DEFAULT_NSS_DATA.contact, ...(parsed.contact ?? {}) },
    };
  } catch {
    return DEFAULT_NSS_DATA;
  }
}

export function saveSiteData(data: NssSiteData): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(SITE_DATA_KEY, JSON.stringify(data));
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Browser localStorage limit reached. Try using smaller photos or external image URLs.';
    return { ok: false, error: message };
  }
}

export function resetSiteDataToDefault(): NssSiteData {
  try {
    window.localStorage.removeItem(SITE_DATA_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return DEFAULT_NSS_DATA;
}

export function loadApplications(): VolunteerApplication[] {
  try {
    const raw = window.localStorage.getItem(APPLICATIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveApplications(apps: VolunteerApplication[]): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(apps));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to store application in localStorage.',
    };
  }
}

export function getLocalStorageUsageKB(): number {
  try {
    let totalBytes = 0;
    const siteRaw = window.localStorage.getItem(SITE_DATA_KEY);
    const appsRaw = window.localStorage.getItem(APPLICATIONS_KEY);
    const accRaw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (siteRaw) totalBytes += siteRaw.length * 2;
    if (appsRaw) totalBytes += appsRaw.length * 2;
    if (accRaw) totalBytes += accRaw.length * 2;
    return Math.round(totalBytes / 1024);
  } catch {
    return 0;
  }
}

/**
 * Reads an uploaded File via FileReader and resizes/compresses it using HTMLCanvasElement
 * to maxWidth (default 1000px) JPEG (~0.8 quality) so base64 Data URLs fit comfortably
 * within browser localStorage (~5 MB limit).
 */
export function compressImageFile(file: File, maxWidth = 1000, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        reject(new Error('Empty image data.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.round(img.width * scale);
        const targetHeight = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        try {
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed);
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
