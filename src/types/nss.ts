export type PageId =
  | 'home'
  | 'about'
  | 'activities'
  | 'camp'
  | 'gallery'
  | 'team'
  | 'contact';

export type AccountCategory = 'student' | 'teacher' | 'administrator';

export type UserRole = 'guest' | AccountCategory;

export interface UserAccount {
  id: string;
  category: AccountCategory;
  fullName: string;
  email: string;
  password: string;
  departmentOrClass: string;
  designation: string;
  createdAt: string;
}

export interface AuthSession {
  role: UserRole;
  displayName: string;
  email?: string;
  title: string;
  designation?: string;
}

export type ActivityCategory =
  | 'Blood Donation Camp'
  | 'Tree Plantation'
  | 'Swachh Bharat Abhiyan'
  | 'Health Check-up Camp'
  | 'Digital Literacy'
  | 'Women Empowerment';

export type GalleryCategory =
  | 'Special Camp'
  | 'Blood Donation'
  | 'Environment'
  | 'Cleanliness'
  | 'Community Outreach';

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  category: ActivityCategory;
  date: string;
  location: string;
  participants: string;
  description: string;
  imageUrl?: string;
}

export interface CampDay {
  dayNumber: number;
  dayLabel: string;
  title: string;
  focus: string;
  morning: string;
  afternoon: string;
  evening: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  date: string;
  caption: string;
  imageUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: 'leadership' | 'student';
  department: string;
  bio: string;
  imageUrl?: string;
}

export interface VolunteerApplication {
  id: string;
  fullName: string;
  className: string;
  rollNumber: string;
  email: string;
  phone: string;
  bloodGroup: string;
  interestArea: ActivityCategory;
  motivation: string;
  submittedAt: string;
}

export interface NssSiteData {
  hero: {
    collegeName: string;
    unitTitle: string;
    motto: string;
    headline: string;
    subheadline: string;
    affiliationLine: string;
    heroImageUrl?: string;
  };
  stats: ImpactStat[];
  about: {
    historyTitle: string;
    historyBody: string;
    missionTitle: string;
    missionBody: string;
    wheelTitle: string;
    wheelBody: string;
    spokes: Array<{ number: string; title: string; meaning: string }>;
  };
  activities: ActivityItem[];
  camp: {
    campTitle: string;
    campTheme: string;
    campVillage: string;
    campDates: string;
    campSummary: string;
    days: CampDay[];
  };
  gallery: GalleryItem[];
  team: TeamMember[];
  contact: {
    collegeFullName: string;
    address: string;
    email: string;
    phone: string;
    socialHandle: string;
    officeHours: string;
    registrationNote: string;
  };
}
