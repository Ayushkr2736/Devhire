export interface ResumeData {
	id: string;
	name: string;
	email?: string;
	phone?: string;
	skills: string[];
	projects: string[];
	experience: string[];
	rawText: string;
	createdAt: string; // ISO
}

export interface ResumeAnalysis {
	atsScore: number; // 0-100
	missingKeywords: string[];
	matchedKeywords: string[];
	suggestions: string[];
}

export type { ResumeData as Resume, ResumeAnalysis as Analysis };
