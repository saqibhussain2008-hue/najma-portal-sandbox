export type TutorSource = "live" | "demo";

export interface TutorRecord {
  id: string;
  name: string;
  subject: string;
  bio: string;
  hourlyRate: number;
  currencySymbol: string;
  avatarUrl?: string | null;
  rating?: number;
  experienceYears?: number;
  source: TutorSource;
}
