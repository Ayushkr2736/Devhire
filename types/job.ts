export type JobStatus =
  | "APPLIED"
  | "INTERVIEW"
  | "OFFER"
  | "REJECTED"
  | "ON_HOLD";

export type JobSource =
  | "LINKEDIN"
  | "NAUKRI"
  | "INDEED"
  | "REFERRAL"
  | "CAREERS_PAGE"
  | "OTHER";

export interface Job {
  id: string;
  company: string;
  role: string;
  location: string;
  salary?: string;
  status: JobStatus;
  source: JobSource;
  appliedDate: string; // ISO
  notes?: string;
  jobLink?: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

