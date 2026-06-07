export type ImportanceLevel = "high" | "medium" | "low";
export type ExperienceLevel = "Junior" | "Mid-Level" | "Senior" | "Lead/Principal";

export interface SkillGap {
  skill: string;
  importance: ImportanceLevel;
}

export interface ATSCheck {
  keyword_match_score: number;
  formatting_score:    number;
  length_score:        number;
  overall_ats_score:   number;
  ats_tips:            string[];
}

export interface JobMatch {
  match_score:     number;
  matching_skills: string[];
  missing_skills:  SkillGap[];
  recommendation:  string;
}

export interface ResumeAnalysis {
  overall_score:           number;
  professional_summary:    string;
  technical_skills:        string[];
  soft_skills:             string[];
  strengths:               string[];
  weaknesses:              string[];
  improvement_suggestions: string[];
  recommended_roles:       string[];
  experience_level:        ExperienceLevel;
  ats:                     ATSCheck;
  job_match:               JobMatch | null;
}
