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