export interface WorkExperience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string[];
  achievements: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  courseOfStudy: string;
  startDate: string;
  endDate: string;
  gradeOrHonors?: string;
  verified: boolean;
  notes?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Technical' | 'Professional' | 'Tools & Software' | 'Soft Skills';
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface CertificateItem {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface LanguageItem {
  id: string;
  language: string;
  proficiency: 'Basic' | 'Conversational' | 'Professional Working' | 'Full Professional' | 'Native / Bilingual';
}

// Master Permanent Profile
export interface UserProfile {
  id: string; // 'primary_user'
  // Strictly Permanent Details (anchored by requirements)
  fullName: string; // 'Esther Ariwayo Oluwatobi'
  email: string;    // 'estherariwayo5@gmail.com'
  primaryUniversity: string; // 'Lagos State University'
  universityStartYear: string; // '2015'
  universityGradYear: string;  // '2019'

  // Additional Verified Personal Details
  phone: string;
  location: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  githubUrl?: string;

  // Academic Course of Study (Must be verified by user/documents - NEVER invented)
  courseOfStudy: string; // e.g. "Computer Science", "Biochemistry", etc.
  degreeTitle: string;   // e.g. "Bachelor of Science (B.Sc.)"

  masterSummary: string;

  experiences: WorkExperience[];
  skills: SkillItem[];
  education: EducationItem[];
  certifications: CertificateItem[];
  awards: AwardItem[];
  languages: LanguageItem[];

  updatedAt: string;
}

// Uploaded Documents
export interface UploadedDoc {
  id: string;
  name: string;
  fileType: 'pdf' | 'docx' | 'jpg' | 'jpeg' | 'png' | 'txt';
  fileSize: number;
  uploadedAt: string;
  category: 'CV / Resume' | 'Degree Certificate' | 'Professional Certificate' | 'Training Certificate' | 'Transcript' | 'Other';
  extractedText: string;
  parsedSummary?: string;
  extractedSkills?: string[];
  extractedDates?: string[];
  dataUrl?: string; // base64 preview or storage
}

// Resume Templates
export type ResumeTemplateId =
  | 'modern-pro'
  | 'corporate-exec'
  | 'simple-ats'
  | 'entry-level'
  | 'experienced-pro';

export interface ResumeSectionItem {
  id: string;
  title: string;
  companyOrOrg?: string;
  location?: string;
  dateRange?: string;
  bullets: string[];
}

export interface GeneratedResume {
  id: string;
  title: string;
  jobTitle: string;
  companyName: string;
  jobDescription: string;
  createdAt: string;
  updatedAt: string;
  templateId: ResumeTemplateId;
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  tailoringNotes: string[];

  // Resume Content (Fully Editable)
  content: {
    // Anchored Permanent Info
    fullName: string;
    email: string;
    phone: string;
    location: string;
    links: {
      linkedin?: string;
      portfolio?: string;
      github?: string;
    };
    professionalSummary: string;
    skillsByCategory: {
      category: string;
      skills: string[];
    }[];
    workExperience: {
      id: string;
      title: string;
      company: string;
      location: string;
      startDate: string;
      endDate: string;
      current: boolean;
      bullets: string[];
    }[];
    education: {
      id: string;
      institution: string;
      degree: string;
      fieldOfStudy: string;
      startDate: string;
      endDate: string;
      details?: string[];
    }[];
    certifications: {
      id: string;
      name: string;
      issuer: string;
      date: string;
    }[];
    achievements: string[];
    languages: {
      language: string;
      proficiency: string;
    }[];
    sectionOrder: ('summary' | 'skills' | 'experience' | 'education' | 'certifications' | 'achievements' | 'languages')[];
  };
}

export interface AppSettings {
  id: string; // 'app_settings'
  aiProvider: 'gemini' | 'openai' | 'local';
  geminiApiKey: string;
  geminiModel: string;
  openaiApiKey: string;
  openaiModel: string;
  customPromptInstructions?: string;
}
