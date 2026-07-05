export type Role = "admin" | "student";

export type TemplateKey = "jhs" | "grade10" | "grade11" | "grade12";
export type MajorKey = "science" | "social_science";

export type NavTemplate = {
  key: TemplateKey;
  label: string;
  subtitle: string;
};

export type Metric = {
  label: string;
  value: string;
  tone?: "neutral" | "positive" | "warning" | "critical";
};

export type SummaryField = {
  label: string;
  value: string;
};

export type StatusItem = {
  label: string;
  value: string;
  tone?: "green" | "blue" | "amber" | "rose";
};

export type TableSection = {
  title: string;
  description?: string;
  columns: string[];
  rows: Array<Array<string>>;
  compact?: boolean;
  showHeader?: boolean;
};

export type LinkItem = {
  label: string;
  href: string;
  helper: string;
};

export type ImportantLinkKey =
  | "midTerm"
  | "flaggingStatus"
  | "satPrediction"
  | "readiness"
  | "finalTerm"
  | "missingAssignment"
  | "learningPlan";

export type SemesterImportantLinks = {
  semester: string;
  links: Partial<Record<ImportantLinkKey, LinkItem[]>>;
};

export type NarrativeCard = {
  title: string;
  eyebrow?: string;
  body: string;
  bullets?: string[];
};

export type GoalSettingSubmission = {
  academicYear: string;
  submissionDate: string;
  parentDiscussion: string;
  majorDecision: string;
  explorationPlan: string;
  academicTargets: TableSection;
  portfolioPlan: TableSection;
  pathwayPlan: TableSection;
};

export type StudentRecord = {
  id: string;
  name: string;
  email: string;
  parentEmail?: string;
  nis: string;
  nisn: string;
  gradeLabel: string;
  template: TemplateKey;
  major?: MajorKey;
  program: string;
  school: string;
  campusGroup: string;
  academicYears: string[];
  summary: SummaryField[];
  metrics: Metric[];
  academicRecord: TableSection;
  attendance: {
    metrics: Metric[];
    table: TableSection;
  };
  studentStatus: StatusItem[];
  categoryNote: string;
  issueNote: string;
  goalSettings: GoalSettingSubmission[];
  importantLinks: SemesterImportantLinks[];
  achievements: TableSection;
  inboundIssues: TableSection;
  nps: TableSection;
  gradeSection?: TableSection;
  gradeSectionSupplementary?: TableSection[];
  gradeHighlights?: NarrativeCard[];
};

export type DemoUser = {
  email: string;
  password: string;
  role: Role;
  label: string;
  studentId?: string;
};

export type SessionUser = {
  email: string;
  role: Role;
  studentId?: string;
};
