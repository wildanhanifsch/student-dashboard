import Link from "next/link";

import { PageFilterPanel } from "@/components/dashboard/page-filter-panel";
import { PrintButton } from "@/components/dashboard/print-button";
import { SectionCard } from "@/components/dashboard/section-card";
import { SimpleTable } from "@/components/dashboard/simple-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { TEMPLATE_NAV } from "@/lib/mock-data";
import {
  GoalSettingSubmission,
  ImportantLinkKey,
  Role,
  StudentRecord,
  TableSection,
  TemplateKey,
} from "@/lib/types";

type DashboardSectionKey =
  | "overview"
  | "academic-record"
  | "student-diagnostic"
  | "study-abroad-preparation"
  | "achievement"
  | "status-student"
  | "goal-setting"
  | "student-important-links"
  | "inbound-issue"
  | "attendance-report";

type DashboardSection = {
  key: DashboardSectionKey;
  label: string;
  description: string;
  adminOnly?: boolean;
};

type MultiPageDashboardShellProps = {
  role: Role;
  currentTemplate: TemplateKey;
  activeStudent: StudentRecord;
  baseStudent: StudentRecord;
  templateStudents: StudentRecord[];
  allStudents: StudentRecord[];
  selectedYear: string;
  section: DashboardSectionKey;
  attendancePage: number;
};

type StatusSupportDetail = {
  overallStatusScore: string;
  issueTracker: string;
  issueSummary: string;
  interventions: string;
  interventionPlan: string;
  missingAssignmentsLink?: string;
  sendWaReminder?: string;
  replyWaReminder?: string;
};

const IMPORTANT_LINK_COLUMNS: Array<{ key: ImportantLinkKey; label: string }> = [
  { key: "midTerm", label: "Mid Term" },
  { key: "flaggingStatus", label: "Flagging Status" },
  { key: "satPrediction", label: "SAT Prediction" },
  { key: "readiness", label: "Readiness" },
  { key: "finalTerm", label: "Final Term" },
  { key: "missingAssignment", label: "Missing Assignment" },
  { key: "learningPlan", label: "LP" },
];

const COMMON_ACADEMIC_COLUMNS = [
  "Semester",
  "Academic Year",
  "Religion",
  "Civics",
  "Indonesian",
  "Mathematics",
  "History",
  "English",
  "Art & Culture",
  "Sports",
  "Craft & Entrepreneurship",
  "Computer Science",
  "Science",
  "Social Science",
  "Local Language",
  "Arabic",
  "Life Skills Project",
  "Average Score",
];

const STREAM_ACADEMIC_COLUMNS = {
  science: ["Biology", "Chemistry", "Physics"],
  social_science: ["Geography", "Sociology", "Economics"],
} as const;

const BASE_SECTIONS: DashboardSection[] = [
  { key: "overview", label: "Overview", description: "Identity, context, and top summary metrics." },
  { key: "academic-record", label: "Academic Record", description: "Semester history with dynamic subject columns." },
  { key: "achievement", label: "Achievement", description: "Milestones, competitions, and recognitions." },
  { key: "status-student", label: "Status Student", description: "Flags, issue context, and support visibility." },
  { key: "goal-setting", label: "Goal Setting", description: "Submission history and academic targets." },
  { key: "student-important-links", label: "Student Important Links", description: "Semester-based document hub." },
  { key: "inbound-issue", label: "Inbound Issue", description: "Hotline and NPS records.", adminOnly: true },
  { key: "attendance-report", label: "Attendance Report", description: "Attendance summary and detailed records." },
];

const STATUS_SUPPORT_DETAILS: Record<string, StatusSupportDetail> = {
  "std-jhs-01": {
    overallStatusScore: "4.1",
    issueTracker: "Under Monitoring",
    issueSummary: "Academic standing is healthy overall, but stronger time management and project pacing are needed before larger assessment weeks.",
    interventions: "Mentor monitoring and weekly planning check-in",
    interventionPlan: "Review weekly study plan every Monday, track science project milestones, and align parent follow-up before major submission deadlines.",
    missingAssignmentsLink: "https://example.com/nadine-missing-assignment",
    sendWaReminder: "Checked",
    replyWaReminder: "Responsive",
  },
  "std-g10-01": {
    overallStatusScore: "2.9",
    issueTracker: "Active Follow-up",
    issueSummary: "Portfolio evidence and assignment completion are the main watchpoints despite stable academic performance.",
    interventions: "Assignment follow-up and portfolio check",
    interventionPlan: "Set biweekly evidence review with mentor, confirm overdue submissions, and monitor progress during heavier academic weeks.",
    missingAssignmentsLink: "https://example.com/rafael-missing-assignment",
    sendWaReminder: "Checked",
    replyWaReminder: "Pending",
  },
  "std-g11-01": {
    overallStatusScore: "4.4",
    issueTracker: "On Track with Guidance Needs",
    issueSummary: "The student is academically strong and interested in study abroad, but still needs stronger portfolio consistency and sharper personal storytelling.",
    interventions: "Counseling support and portfolio planning",
    interventionPlan: "Refine activity documentation, strengthen essay direction, and build a more focused pathway plan before Grade 12 preparation intensifies.",
    missingAssignmentsLink: "https://example.com/keisha-missing-assignment",
    sendWaReminder: "Checked",
    replyWaReminder: "Responsive",
  },
  "std-g11-02": {
    overallStatusScore: "4.6",
    issueTracker: "Guidance Follow-up",
    issueSummary: "Academic performance is strong, with the main need being earlier narrowing of study-abroad direction and target pathway decisions.",
    interventions: "Pathway clarification coaching",
    interventionPlan: "Shortlist major-country combinations, review target profile readiness, and confirm Grade 12 focus areas before the next academic cycle.",
    missingAssignmentsLink: "https://example.com/aurora-missing-assignment",
    sendWaReminder: "Checked",
    replyWaReminder: "Responsive",
  },
  "std-g12-01": {
    overallStatusScore: "3.2",
    issueTracker: "Operational Risk",
    issueSummary: "Applications are active and academic results are strong, but attendance is the main operational risk and could affect readiness stability.",
    interventions: "Attendance follow-up and application monitoring",
    interventionPlan: "Coordinate attendance intervention, keep scholarship and application deadlines visible, and review outstanding operational risks every week.",
    missingAssignmentsLink: "https://example.com/akhsanta-missing-assignment",
    sendWaReminder: "Checked",
    replyWaReminder: "Inconsistent",
  },
  "std-g12-02": {
    overallStatusScore: "4.5",
    issueTracker: "Document Completion",
    issueSummary: "The student is close to application-ready, with the key follow-up centered on scholarship documentation completeness across priority universities.",
    interventions: "Scholarship document follow-up",
    interventionPlan: "Track missing financial and scholarship evidence, confirm submission checklist completion, and review readiness before final deadlines.",
    missingAssignmentsLink: "https://example.com/mireya-missing-assignment",
    sendWaReminder: "Checked",
    replyWaReminder: "Responsive",
  },
};

const ATTENDANCE_PAGE_SIZE = 10;

function buildHref(section: string, template: TemplateKey, studentId: string, year: string) {
  const params = new URLSearchParams({ template, year });
  params.set("student", studentId);
  return `/dashboard/${section}?${params.toString()}`;
}

function getSectionsForStudent(student: StudentRecord, role: Role) {
  const sections = [...BASE_SECTIONS];

  if (student.template === "grade11") {
    sections.splice(2, 0, {
      key: "student-diagnostic",
      label: "Student Diagnostic",
      description: "Planning, readiness, and pathway review.",
    });
  }

  if (student.template === "grade12") {
    sections.splice(2, 0, {
      key: "study-abroad-preparation",
      label: "Study Abroad Preparation",
      description: "Application, scholarship, and document readiness.",
    });
  }

  return sections.filter((item) => !(item.adminOnly && role !== "admin"));
}

function metricToneClass(tone?: string) {
  if (tone === "positive") return "border-[#9ad9d8] bg-[#eaf8f9] text-[#125074]";
  if (tone === "warning") return "border-[#e0b44c] bg-[#fff6df] text-[#8a5b00]";
  if (tone === "critical") return "border-[#f3b3b3] bg-[#fff1f1] text-[#9f1d1d]";
  return "border-[#d9e3ef] bg-[#f7fafc] text-[#031f28]";
}

function getOverallStatus(student: StudentRecord) {
  return student.studentStatus.find((item) => item.label.toLowerCase().includes("overall")) ?? student.studentStatus[0];
}

function buildAcademicRecordTable(student: StudentRecord): TableSection {
  const table = student.academicRecord;

  if (!student.major || !["grade10", "grade11", "grade12"].includes(student.template)) {
    return table;
  }

  const desiredColumns = [
    ...COMMON_ACADEMIC_COLUMNS.slice(0, 14),
    ...STREAM_ACADEMIC_COLUMNS[student.major],
    ...COMMON_ACADEMIC_COLUMNS.slice(14),
  ];

  const indexes = desiredColumns.map((column) => table.columns.indexOf(column)).filter((index) => index >= 0);

  return {
    ...table,
    columns: desiredColumns.filter((column) => table.columns.includes(column)),
    rows: table.rows.map((row) => indexes.map((index) => row[index] ?? "-")),
  };
}

function getAcademicYearIndex(table: TableSection) {
  return table.columns.indexOf("Academic Year");
}

function getSemesterIndex(table: TableSection) {
  return table.columns.indexOf("Semester");
}

function getAverageScore(table: TableSection) {
  const index = table.columns.findIndex((column) => column.toLowerCase().includes("average score"));

  if (index === -1 || table.rows.length === 0) {
    return "-";
  }

  const values = table.rows
    .map((row) => Number(row[index]))
    .filter((value) => !Number.isNaN(value));

  if (!values.length) {
    return table.rows[table.rows.length - 1]?.[index] ?? "-";
  }

  return (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1);
}

function getSubjectStrengths(table: TableSection) {
  const excluded = new Set(["Semester", "Academic Year", "Total Score", "Total Nilai", "Average Score"]);
  const subjectAverages = table.columns
    .map((column, index) => {
      if (excluded.has(column)) {
        return null;
      }

      const values = table.rows
        .map((row) => Number(row[index]))
        .filter((value) => !Number.isNaN(value) && value > 0);

      if (!values.length) {
        return null;
      }

      return {
        subject: column,
        average: Number((values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1)),
      };
    })
    .filter((item): item is { subject: string; average: number } => Boolean(item));

  if (!subjectAverages.length) {
    return {
      strongest: { subject: "-", average: "-" },
      weakest: { subject: "-", average: "-" },
    };
  }

  const strongest = [...subjectAverages].sort((left, right) => right.average - left.average)[0];
  const weakest = [...subjectAverages].sort((left, right) => left.average - right.average)[0];

  return {
    strongest: { subject: strongest.subject, average: strongest.average.toFixed(1) },
    weakest: { subject: weakest.subject, average: weakest.average.toFixed(1) },
  };
}

function getCurrentAcademicRow(student: StudentRecord) {
  const yearIndex = getAcademicYearIndex(student.academicRecord);
  const semesterIndex = getSemesterIndex(student.academicRecord);

  if (yearIndex === -1 || semesterIndex === -1 || student.academicRecord.rows.length === 0) {
    return { year: student.academicYears[0] ?? "-", semester: "-" };
  }

  const row = student.academicRecord.rows[student.academicRecord.rows.length - 1];
  return {
    year: row[yearIndex] ?? student.academicYears[0] ?? "-",
    semester: row[semesterIndex] ?? "-",
  };
}

function getAttendanceRate(student: StudentRecord) {
  const summary = getAttendanceSummaryDetail(student.attendance.table);
  return summary.attendancePercentage;
}

function getHotlineCategoryIndex(student: StudentRecord) {
  return student.inboundIssues.columns.findIndex((column) => column.toLowerCase().includes("category"));
}

function getNpsScoreIndex(student: StudentRecord) {
  return student.nps.columns.findIndex((column) => column.toLowerCase() === "score");
}

function getTopHotlineCategory(student: StudentRecord) {
  const index = getHotlineCategoryIndex(student);
  const typeIndex = student.inboundIssues.columns.findIndex((column) => column.toLowerCase().includes("type of tickets"));

  if (index === -1) {
    return "-";
  }

  const counts = new Map<string, number>();

  for (const row of student.inboundIssues.rows) {
    if (typeIndex === -1) {
      continue;
    }

    const type = row[typeIndex]?.trim().toLowerCase();

    if (type !== "complaints") {
      continue;
    }

    const value = row[index] ?? "-";
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  const sorted = [...counts.entries()].sort((left, right) => right[1] - left[1]);
  return sorted[0]?.[0] ?? "-";
}

function getAverageNpsScore(student: StudentRecord) {
  const index = getNpsScoreIndex(student);

  if (index === -1 || !student.nps.rows.length) {
    return "-";
  }

  const values = student.nps.rows
    .map((row) => Number(row[index]))
    .filter((value) => !Number.isNaN(value));

  if (!values.length) {
    return "-";
  }

  return (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1);
}

function getLatestOverallScore(table: TableSection) {
  const index = table.columns.findIndex((column) => column.toLowerCase().includes("average score"));

  if (index === -1 || table.rows.length === 0) {
    return "-";
  }

  return table.rows[table.rows.length - 1]?.[index] ?? "-";
}

function getFlagTone(value?: string) {
  if (!value) {
    return "border-[#d9e3ef] bg-[#f7fafc] text-[#031f28]";
  }

  if (value.includes("Green")) {
    return "border-[#98dfb6] bg-[#edf9ef] text-[#166534]";
  }

  if (value.includes("Yellow")) {
    return "border-[#f0d47d] bg-[#fff8df] text-[#9a6700]";
  }

  if (value.includes("Red")) {
    return "border-[#f1b3b3] bg-[#fff0f0] text-[#b42318]";
  }

  if (value.includes("Black")) {
    return "border-[#4b5563] bg-[#1f2937] text-white";
  }

  return "border-[#d9e3ef] bg-[#f7fafc] text-[#031f28]";
}

function getNpsTone(value: string) {
  const numericValue = Number(value);

  if (Number.isNaN(numericValue)) {
    return "border-[#d9e3ef] bg-[#f7fafc] text-[#031f28]";
  }

  if (numericValue >= 9) {
    return "border-[#98dfb6] bg-[#edf9ef] text-[#166534]";
  }

  if (numericValue >= 7) {
    return "border-[#f0d47d] bg-[#fff8df] text-[#9a6700]";
  }

  return "border-[#f1b3b3] bg-[#fff0f0] text-[#b42318]";
}

function getStatusSupportDetail(student: StudentRecord) {
  return (
    STATUS_SUPPORT_DETAILS[student.id] ?? {
      overallStatusScore: "-",
      issueTracker: "-",
      issueSummary: student.issueNote || "-",
      interventions: "-",
      interventionPlan: "-",
      missingAssignmentsLink: undefined,
      sendWaReminder: "-",
      replyWaReminder: "-",
    }
  );
}

function getAttendanceStatusCellIndex(table: TableSection) {
  return table.columns.findIndex((column) => /status|notes/i.test(column));
}

function getAttendanceTimeCellIndex(table: TableSection, labelPattern: RegExp) {
  return table.columns.findIndex((column) => labelPattern.test(column));
}

function parseClockValue(value?: string) {
  if (!value || value.trim() === "-") {
    return null;
  }

  const match = value.trim().match(/^(\d{1,2}):(\d{2})$/);

  if (!match) {
    return null;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function getAttendanceDisplayStatus(status: string, joined?: string, start?: string) {
  const value = status.trim().toLowerCase();

  if (!value) {
    return status;
  }

  if (value.includes("sakit") || value.includes("sick")) return "Sakit";
  if (value.includes("izin") || value.includes("excused") || value.includes("permit")) return "Izin";
  if (value.includes("alfa") || value.includes("absent")) return "Alfa";

  const joinedMinutes = parseClockValue(joined);
  const startMinutes = parseClockValue(start);

  if (joinedMinutes !== null && startMinutes !== null && joinedMinutes - startMinutes > 15) {
    return "Terlambat";
  }

  if (
    value.includes("present") ||
    value.includes("hadir") ||
    value.includes("late") ||
    value.includes("terlambat")
  ) {
    return "Hadir";
  }

  return status;
}

function normalizeAttendanceTable(table: TableSection) {
  const statusIndex = getAttendanceStatusCellIndex(table);
  const joinedIndex = getAttendanceTimeCellIndex(table, /joined/i);
  const startIndex = getAttendanceTimeCellIndex(table, /start/i);

  if (statusIndex === -1) {
    return table;
  }

  return {
    ...table,
    rows: table.rows.map((row) =>
      row.map((cell, index) =>
        index === statusIndex ? getAttendanceDisplayStatus(cell, row[joinedIndex], row[startIndex]) : cell,
      ),
    ),
  };
}

function normalizeAttendanceStatus(status: string) {
  const value = status.trim().toLowerCase();

  if (!value) return "other";
  if (value.includes("present") || value.includes("hadir") || value.includes("late") || value.includes("terlambat")) return "hadir";
  if (value.includes("sakit") || value.includes("sick")) return "sakit";
  if (value.includes("izin") || value.includes("excused") || value.includes("permit")) return "izin";
  if (value.includes("alfa") || value.includes("absent")) return "alfa";

  return "other";
}

function sortAttendanceRows(table: TableSection) {
  return [...table.rows].sort((left, right) => {
    const leftTime = new Date(left[0] ?? "").getTime();
    const rightTime = new Date(right[0] ?? "").getTime();

    return rightTime - leftTime;
  });
}

function getAttendanceSummaryDetail(table: TableSection) {
  const normalizedTable = normalizeAttendanceTable(table);
  const rows = sortAttendanceRows(normalizedTable);
  const statusIndex = getAttendanceStatusCellIndex(normalizedTable);
  const summary = {
    totalSessions: rows.length,
    hadir: 0,
    sakit: 0,
    izin: 0,
    alfa: 0,
  };

  if (statusIndex >= 0) {
    for (const row of rows) {
      const normalizedStatus = normalizeAttendanceStatus(row[statusIndex] ?? "");

      if (normalizedStatus === "hadir") summary.hadir += 1;
      if (normalizedStatus === "sakit") summary.sakit += 1;
      if (normalizedStatus === "izin") summary.izin += 1;
      if (normalizedStatus === "alfa") summary.alfa += 1;
    }
  }

  const attendancePercentage =
    summary.totalSessions > 0 ? `${Math.round((summary.hadir / summary.totalSessions) * 100)}%` : "-";
  const absenceCount = summary.sakit + summary.izin + summary.alfa;
  const absencePercentage =
    summary.totalSessions > 0 ? `${Math.round((absenceCount / summary.totalSessions) * 100)}%` : "-";

  return {
    totalSessions: String(summary.totalSessions),
    attendancePercentage,
    absencePercentage,
    hadir: String(summary.hadir),
    sakit: String(summary.sakit),
    izin: String(summary.izin),
    alfa: String(summary.alfa),
  };
}

function buildAttendancePageHref(
  currentTemplate: TemplateKey,
  studentId: string,
  year: string,
  page: number,
) {
  const params = new URLSearchParams({ template: currentTemplate, year });
  params.set("student", studentId);
  params.set("attendancePage", String(page));
  return `/dashboard/attendance-report?${params.toString()}`;
}

function parseAchievementRows(table: TableSection) {
  return table.rows
    .map((row, index) => ({
    id: `${table.title}-${index}`,
    eventName: row[0] ?? "-",
    organizer: row[1] ?? "-",
    eventType: row[2] ?? "-",
    format: row[3] ?? "-",
    level: row[4] ?? "-",
    achievement: row[5] ?? "-",
    description: row[6] ?? "-",
    startDate: row[7] ?? "-",
    endDate: row[8] ?? "-",
  }))
    .sort((left, right) => new Date(right.endDate).getTime() - new Date(left.endDate).getTime());
}

function getLinkGroupAcademicYear(student: StudentRecord, semester: string) {
  const semesterIndex = getSemesterIndex(student.academicRecord);
  const yearIndex = getAcademicYearIndex(student.academicRecord);

  if (semesterIndex === -1 || yearIndex === -1) {
    return student.academicYears[0] ?? "-";
  }

  const row = student.academicRecord.rows.find((item) => item[semesterIndex] === semester);
  return row?.[yearIndex] ?? student.academicYears[0] ?? "-";
}

function getFirstRowRecord(table?: TableSection | null) {
  if (!table?.rows.length) {
    return {};
  }

  return table.columns.reduce<Record<string, string>>((accumulator, column, index) => {
    accumulator[column] = table.rows[0]?.[index] ?? "-";
    return accumulator;
  }, {});
}

function getSupplementaryTable(student: StudentRecord, titlePart: string) {
  return student.gradeSectionSupplementary?.find((table) => table.title.includes(titlePart));
}

function splitLines(value?: string) {
  if (!value) {
    return [];
  }

  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function renderOverview(student: StudentRecord) {
  const overallStatus = getOverallStatus(student);
  const currentAcademic = getCurrentAcademicRow(student);
  const averageScore = getAverageScore(student.academicRecord);
  const attendanceValue = getAttendanceRate(student);
  const averageNpsScore = getAverageNpsScore(student);

  const infoItems = [
    { label: "Email", value: student.email },
    { label: "NIS", value: student.nis },
    { label: "NISN", value: student.nisn },
    { label: "Grade", value: student.gradeLabel },
    ...(student.major ? [{ label: "Major", value: student.major === "science" ? "Science" : "Social Science" }] : []),
    { label: "Program", value: student.program },
    { label: "Current Semester", value: currentAcademic.semester },
    { label: "Current Academic Year", value: currentAcademic.year },
  ];

  return (
    <div className="space-y-6">
      <SectionCard title="Student Information" description="A concise identity block for quick orientation before deeper academic review.">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {infoItems.map((item) => (
            <div key={item.label} className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">{item.label}</p>
              <p className="mt-3 text-base font-semibold text-[color:var(--brand-navy)]">{item.value}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Top Summary Metrics" description="The overview stays intentionally light: a few signals, not a full dashboard repeat.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-[1.6rem] border border-[var(--border)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Overall Average Academic Score</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{averageScore}</p>
          </div>
          <div className="rounded-[1.6rem] border border-[var(--border)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Overall Attendance</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{attendanceValue}</p>
          </div>
          <div className={`rounded-[1.6rem] border p-5 ${getFlagTone(overallStatus?.value)}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Overall Status</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{overallStatus?.value ?? "-"}</p>
          </div>
          <div className={`rounded-[1.6rem] border p-5 ${getNpsTone(averageNpsScore)}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Average NPS Score</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{averageNpsScore}</p>
          </div>
          <div className="rounded-[1.6rem] border border-[var(--border)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Top Category Issue</p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{getTopHotlineCategory(student)}</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function renderAcademicRecord(student: StudentRecord, role: Role, selectedYear: string, section: DashboardSectionKey, currentTemplate: TemplateKey, templateStudents: StudentRecord[]) {
  const table = buildAcademicRecordTable(student);
  const strengths = getSubjectStrengths(table);
  const latestOverallScore = getLatestOverallScore(table);

  return (
    <div className="space-y-6">
      <SectionCard title="Filters" description="Use the same student and year controls across pages so switching context feels predictable.">
        <PageFilterPanel
          role={role}
          section={section}
          currentTemplate={currentTemplate}
          activeStudentId={student.id}
          templateStudents={templateStudents}
          academicYears={student.academicYears}
          selectedYear={selectedYear}
        />
      </SectionCard>

      <SectionCard title="Academic Summary" description="The summary stays short, then the table carries the full record detail.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Overall Average Score</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{getAverageScore(table)}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Latest Overall Score</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{latestOverallScore}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[#98dfb6] bg-[#edf9ef] p-5 text-[#166534]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Strongest Subject</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{strengths.strongest.subject}</p>
            <p className="mt-2 text-sm text-[#2f6f43]">Average {strengths.strongest.average}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[#f1b3b3] bg-[#fff0f0] p-5 text-[#b42318]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Needs Most Support</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{strengths.weakest.subject}</p>
            <p className="mt-2 text-sm text-[#b94a48]">Average {strengths.weakest.average}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Current Major View</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-[color:var(--brand-navy)]">
              {student.major ? (student.major === "science" ? "Science" : "Social Science") : "General"}
            </p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Academic Table" description="Subject columns follow the student's stream while preserving one stable academic structure.">
        <SimpleTable {...table} showHeader={false} />
      </SectionCard>
    </div>
  );
}

function renderGradeSpecific(student: StudentRecord) {
  if (!student.gradeSection) {
    return null;
  }

  if (student.template === "grade11") {
    const summary = getFirstRowRecord(student.gradeSection);
    const planning = getFirstRowRecord(getSupplementaryTable(student, "Planning Detail"));

    return (
      <div className="space-y-6">
        <SectionCard title="Summary Cards" description="A quick top-line view before the deeper planning and readiness details.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              ["Pathway", summary["Pathway"]],
              ["Target Major", planning["Dream Major"]],
              ["Target Country", planning["Dream Country"]],
              ["IELTS Pred", summary["IELTS Pred"]],
              ["Funding Option", summary["Funding Option"]],
              ["Standardized Test", summary["Standardized Test"]],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">{label}</p>
                <p className="mt-3 text-xl font-semibold text-[#031f28]">{value || "-"}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Direction & Readiness" description="Core pathway decisions, testing plan, and risk framing in one place.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              ["Pathway", summary["Pathway"]],
              ["Subject Selection", summary["Subject Selection"]],
              ["IELTS Pred", summary["IELTS Pred"]],
              ["Standardized Test", summary["Standardized Test"]],
              ["Other Standardized Test", summary["Other Standardized Test"]],
              ["Funding Option", summary["Funding Option"]],
              ["Worst Case Scenario", summary["Worst Case Scenario"]],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[1.5rem] border border-[#d9e3ef] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">{label}</p>
                <p className="mt-3 whitespace-pre-line text-base leading-7 text-[#031f28]">{value || "-"}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Student Voice / Expectations" description="Student questions, concerns, and support expectations kept separate from the planning fields.">
          <div className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
            <div className="space-y-4">
              {splitLines(summary["Expectations"]).map((item, index) => (
                <p key={`${item}-${index}`} className="text-sm leading-7 text-[#031f28]">{item}</p>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Organization / Experience" description="Activities, organizations, internships, and volunteering that shape the student profile.">
          <div className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
            <div className="space-y-3">
              {splitLines(summary["Organization"]).map((item, index) => (
                <div key={`${item}-${index}`} className="rounded-[1rem] border border-[#d9e3ef] bg-white px-4 py-3 text-sm text-[#031f28]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Dream Planning" description="Dream universities, scholarships, majors, and country preferences grouped together for planning review.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(planning).map(([label, value]) => (
              <div key={label} className="rounded-[1.5rem] border border-[#d9e3ef] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">{label}</p>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#031f28]">{value || "-"}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    );
  }

  const prep = getFirstRowRecord(student.gradeSection);
  const documents = getFirstRowRecord(getSupplementaryTable(student, "Documents"));
  const university = getFirstRowRecord(getSupplementaryTable(student, "University Progress"));
  const scholarship = getFirstRowRecord(getSupplementaryTable(student, "Scholarship Progress"));
  const nextPlan = getFirstRowRecord(getSupplementaryTable(student, "Next Plan"));
  const loa = getFirstRowRecord(getSupplementaryTable(student, "LoA"));

  return (
    <div className="space-y-6">
      <SectionCard title="Summary Cards" description="High-level readiness and application signals before the detailed operational sections.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Status", prep["Status"]],
            ["Preparation Status", prep["Preparation Status"]],
            ["IELTS Score", prep["IELTS Score"]],
            ["Standardized Test Score", prep["Official Standardized Score"]],
            ["Applications Active", String(splitLines(university["Uni Application"]).length || 0)],
            ["Scholarships Active", String(splitLines(scholarship["Applied Scholarship"]).length || 0)],
            ["LoA Count", String(splitLines(loa["LoA"]).length || 0)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">{label}</p>
              <p className="mt-3 text-xl font-semibold text-[#031f28]">{value || "-"}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Preparation Status" description="The main readiness block with testing status, official score reference, and update notes.">
        <div className="grid gap-4 xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
          <div className="rounded-[1.5rem] border border-[#d9e3ef] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">SA Prep Status</p>
            <p className="mt-3 whitespace-pre-line text-xl font-semibold leading-7 text-[#031f28]">{prep["SA Prep Status"] || "-"}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">Preparation Snapshot</p>
            <div className="mt-3 grid gap-x-6 gap-y-3 md:grid-cols-2">
              {[
                ["Status", prep["Status"]],
                ["Preparation Status", prep["Preparation Status"]],
                ["Language Test", prep["Language Test"]],
                ["IELTS Score", prep["IELTS Score"]],
                ["Standardized Test", prep["Standardized Test"]],
                ["Standardized Test Score", prep["Official Standardized Score"]],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#125074]">{label}</p>
                  <p className="mt-1 text-sm leading-6 text-[#031f28]">{value || "-"}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          <div className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">Notes</p>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#031f28]">{prep["Notes"] || "-"}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">Update</p>
            <div className="mt-3 space-y-3">
              {splitLines(prep["Update"]).map((item, index) => (
                <div key={`${item}-${index}`} className="rounded-[1rem] border border-[#d9e3ef] bg-white px-4 py-3 text-sm text-[#031f28]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="University Application Progress" description="University choices, application progress, and accepted institutions.">
        <div className="grid gap-4 xl:grid-cols-3">
          {Object.entries(university).map(([label, value]) => (
            <div key={label} className="rounded-[1.5rem] border border-[#d9e3ef] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">{label}</p>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#031f28]">{value || "-"}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Scholarship Progress" description="Applied scholarships, progress stage, and current scholarship outcomes.">
        <div className="grid gap-4 xl:grid-cols-3">
          {Object.entries(scholarship).map(([label, value]) => (
            <div key={label} className="rounded-[1.5rem] border border-[#d9e3ef] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#125074]">{label}</p>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#031f28]">{value || "-"}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="LoA" description="Multiple offer or acceptance links can live here as a clear document list.">
        <SimpleTable title="LoA" columns={["LoA"]} rows={loa["LoA"] ? [[loa["LoA"]]] : [["-"]]} showHeader={false} />
      </SectionCard>

      <SectionCard title="Next Plan" description="Immediate next actions after the current review stage.">
        <div className="rounded-[1.5rem] border border-[#d9e3ef] bg-[#f7fafc] p-5">
          <div className="space-y-3">
            {splitLines(nextPlan["Next Plan"]).map((item, index) => (
              <div key={`${item}-${index}`} className="rounded-[1rem] border border-[#d9e3ef] bg-white px-4 py-3 text-sm text-[#031f28]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Documents" description="Core document links grouped separately from status and progress.">
        <SimpleTable
          title="Documents"
          columns={Object.keys(documents)}
          rows={[Object.values(documents).length ? Object.values(documents) : ["-"]]}
          showHeader={false}
        />
      </SectionCard>
    </div>
  );
}

function renderAchievement(student: StudentRecord) {
  const items = parseAchievementRows(student.achievements);
  const latestRecognition = items[0] ? `${items[0].achievement} - ${items[0].eventName}` : "-";

  return (
    <div className="space-y-6">
      <SectionCard title="Achievement Highlights" description="Achievement works better as structured milestone cards than as a dense spreadsheet block.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.6rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Total Recorded Achievements</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{items.length}</p>
          </div>
          <div className="rounded-[1.6rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Latest Recognition</p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{latestRecognition}</p>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((item) => (
          <SectionCard key={item.id} title={item.eventName} description={`${item.organizer} • ${item.level}`}>
            <div className="flex flex-wrap gap-2">
              {[item.eventType, item.format, item.achievement].map((value) => (
                <span key={value} className="rounded-full border border-[var(--border)] bg-[color:var(--surface-soft)] px-3 py-1.5 text-sm font-medium text-[color:var(--brand-navy)]">
                  {value}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-[color:var(--brand-text-muted)]">{item.description}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Start Date</p>
                <p className="mt-2 text-base font-semibold text-[color:var(--brand-navy)]">{item.startDate}</p>
              </div>
              <div className="rounded-[1.25rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">End Date</p>
                <p className="mt-2 text-base font-semibold text-[color:var(--brand-navy)]">{item.endDate}</p>
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}

function renderStatusStudent(student: StudentRecord, role: Role) {
  const overallStatus = getOverallStatus(student);
  const categoryStatuses = student.studentStatus.filter((item) => item !== overallStatus);
  const supportDetail = getStatusSupportDetail(student);

  return (
    <div className="space-y-6">
      <SectionCard title="Current Status Summary" description="Read the overall standing first, then move into the category flags.">
        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
          <div className={`rounded-[1.5rem] border p-5 ${getFlagTone(overallStatus?.value)}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Overall Status</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{overallStatus?.value ?? "-"}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Overall Status Score</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{supportDetail.overallStatusScore}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Grade / Class</p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{student.gradeLabel}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Program or Academic Level</p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{student.program}</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Category Flags" description="These cards give a fast scan of where support attention is concentrated.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categoryStatuses.map((item) => (
            <StatusBadge key={item.label} {...item} />
          ))}
        </div>
      </SectionCard>

      {role === "admin" ? (
        <div className="space-y-6">
          <SectionCard title="Current Issue" description="Admin-only issue context shown as readable narrative blocks rather than a wide table.">
            <div className="grid gap-5 xl:grid-cols-2">
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Recent Issues / Important Notes</p>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[color:var(--brand-navy)]">{student.issueNote || "-"}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Category Issue</p>
                <p className="mt-3 text-base font-semibold text-[color:var(--brand-navy)]">{student.categoryNote || "-"}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Issue Tracker</p>
                <p className="mt-3 text-base font-semibold text-[color:var(--brand-navy)]">{supportDetail.issueTracker}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Issue Summary</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--brand-navy)]">{supportDetail.issueSummary}</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Intervention and Follow-up" description="Intervention planning sits separately so the page answers both what is happening and what the team is doing about it.">
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Interventions</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--brand-navy)]">{supportDetail.interventions}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Intervention Plan (Details)</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--brand-navy)]">{supportDetail.interventionPlan}</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Operational Details" description="Keep lower-priority operational follow-up separate from the main issue narrative.">
            <div className="grid gap-5 xl:grid-cols-3">
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Missing Assignments Link</p>
                {supportDetail.missingAssignmentsLink ? (
                  <a
                    href={supportDetail.missingAssignmentsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[color:var(--brand-blue)] transition hover:bg-[color:var(--surface-muted)]"
                  >
                    Open Link
                  </a>
                ) : (
                  <p className="mt-3 text-sm leading-7 text-[color:var(--brand-text-muted)]">No link available</p>
                )}
              </div>
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Send WA Reminder</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--brand-navy)]">{supportDetail.sendWaReminder}</p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Reply WA Reminder</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--brand-navy)]">{supportDetail.replyWaReminder}</p>
              </div>
            </div>
          </SectionCard>
        </div>
      ) : null}
    </div>
  );
}

function renderGoalSubmission(submission: GoalSettingSubmission, index: number) {
  return (
    <div key={`${submission.academicYear}-${submission.submissionDate}-${index}`} className="rounded-[1.9rem] border border-[var(--border)] bg-white p-5 shadow-[0_14px_38px_rgba(3,31,40,0.05)]">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-blue)]">Goal Setting Submission</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{submission.academicYear}</h3>
        </div>
        <div className="rounded-full border border-[var(--border)] bg-[color:var(--surface-soft)] px-4 py-2 text-sm text-[color:var(--brand-navy)]">
          <span className="font-semibold">Submitted:</span> {submission.submissionDate}
        </div>
      </div>

      <div className="mb-5 grid gap-4 xl:grid-cols-2">
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Parents Discussion</p>
          <p className="mt-3 text-base font-semibold text-[color:var(--brand-navy)]">{submission.parentDiscussion}</p>
        </div>
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Major Decision</p>
          <p className="mt-3 text-base font-semibold text-[color:var(--brand-navy)]">{submission.majorDecision}</p>
        </div>
      </div>

      <SimpleTable {...submission.academicTargets} />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <SimpleTable {...submission.portfolioPlan} />
        <SimpleTable {...submission.pathwayPlan} />
      </div>

      <div className="mt-5 rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Exploration Plan</p>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[color:var(--brand-text-muted)]">{submission.explorationPlan}</p>
      </div>
    </div>
  );
}

function renderGoalSetting(student: StudentRecord) {
  return (
    <div className="space-y-6">
      <SectionCard title="Submission History" description="Each submission stays intact as a record so revisions within the same academic year remain easy to review.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Visible Submissions</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{student.goalSettings.length}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Latest Submission</p>
            <p className="mt-3 text-lg font-semibold text-[color:var(--brand-navy)]">{student.goalSettings[0]?.submissionDate ?? "-"}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Academic Years Covered</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">
              {new Set(student.goalSettings.map((item) => item.academicYear)).size}
            </p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Goal Setting Records" description="Cards work better here because each submission behaves like a complete time-stamped record.">
        <div className="space-y-5">
          {student.goalSettings.map(renderGoalSubmission)}
        </div>
      </SectionCard>
    </div>
  );
}

function renderImportantLinks(student: StudentRecord) {
  return (
    <SectionCard title="Important Links by Semester" description="Links stay grouped historically so document references remain easy to retrieve over time.">
      <div className="space-y-5">
        {student.importantLinks.map((semesterGroup) => (
          <div key={semesterGroup.semester} className="rounded-[1.6rem] border border-[var(--border)] bg-white p-5">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[color:var(--brand-sky-soft)] px-3 py-1.5 text-sm font-semibold text-[color:var(--brand-blue)]">
                Academic Year {getLinkGroupAcademicYear(student, semesterGroup.semester)}
              </span>
              <span className="rounded-full border border-[var(--border)] bg-[color:var(--surface-soft)] px-3 py-1.5 text-sm font-semibold text-[color:var(--brand-navy)]">
                Semester {semesterGroup.semester}
              </span>
            </div>
            <div className="grid gap-4 xl:grid-cols-2">
              {IMPORTANT_LINK_COLUMNS.map((column) => {
                const items = semesterGroup.links[column.key] ?? [];

                return (
                  <div key={`${semesterGroup.semester}-${column.key}`} className="rounded-[1.4rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">{column.label}</p>
                    {items.length ? (
                      <div className="mt-3 space-y-3">
                        {items.map((link) => (
                          <a
                            key={`${column.key}-${link.label}`}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="block rounded-[1rem] border border-[var(--border)] bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:shadow-sm"
                          >
                            <p className="text-sm font-semibold text-[color:var(--brand-navy)]">{link.label}</p>
                            <p className="mt-1 text-xs leading-5 text-[color:var(--brand-text-muted)]">{link.helper}</p>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-[color:var(--brand-text-muted)]">No link available</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function renderInboundIssue(student: StudentRecord) {
  return (
    <div className="space-y-6">
      <SectionCard title="Inbound Summary" description="Keep the overview short, then separate operational hotline cases from satisfaction feedback.">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Total Hotline Cases</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{student.inboundIssues.rows.length}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Top Category Issue</p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{getTopHotlineCategory(student)}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Total NPS Entries</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{student.nps.rows.length}</p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[color:var(--surface-soft)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">Average NPS Score</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--brand-navy)]">{getAverageNpsScore(student)}</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Hotline" description="Hotline stays operational and case-based.">
        <SimpleTable {...student.inboundIssues} showHeader={false} />
      </SectionCard>

      <SectionCard title="NPS" description="NPS remains the lighter feedback-oriented section.">
        <SimpleTable {...student.nps} showHeader={false} />
      </SectionCard>
    </div>
  );
}

function renderAttendance(student: StudentRecord, currentTemplate: TemplateKey, selectedYear: string, attendancePage: number) {
  const normalizedAttendanceTable = normalizeAttendanceTable(student.attendance.table);
  const summary = getAttendanceSummaryDetail(normalizedAttendanceTable);
  const sortedRows = sortAttendanceRows(normalizedAttendanceTable);
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / ATTENDANCE_PAGE_SIZE));
  const currentPage = Math.min(Math.max(attendancePage, 1), totalPages);
  const startIndex = (currentPage - 1) * ATTENDANCE_PAGE_SIZE;
  const paginatedRows = sortedRows.slice(startIndex, startIndex + ATTENDANCE_PAGE_SIZE);
  const overviewCards = [
    { label: "Total Sesi Berjalan", value: summary.totalSessions, tone: undefined },
    { label: "Persentase Kehadiran", value: summary.attendancePercentage, tone: "positive" },
    { label: "Persentase Tidak Hadir", value: summary.absencePercentage, tone: "critical" },
  ] as const;
  const detailCards = [
    { label: "Hadir", value: summary.hadir, tone: "positive" },
    { label: "Sakit", value: summary.sakit, tone: "warning" },
    { label: "Izin", value: summary.izin, tone: "warning" },
    { label: "Alfa", value: summary.alfa, tone: "critical" },
  ] as const;

  return (
    <div className="space-y-6">
      <SectionCard title="Attendance Summary" description="Attendance works best as a concise metric strip followed by the exact operational record table.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {overviewCards.map((metric) => (
            <div key={metric.label} className={`rounded-[1.5rem] border p-4 ${metricToneClass(metric.tone)}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">{metric.label}</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight">{metric.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {detailCards.map((metric) => (
            <div key={metric.label} className={`rounded-[1.5rem] border p-4 ${metricToneClass(metric.tone)}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">{metric.label}</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight">{metric.value}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Attendance Records" description="Detailed logs stay table-based because attendance is fundamentally operational data.">
        <SimpleTable {...normalizedAttendanceTable} rows={paginatedRows} showHeader={false} />
        {totalPages > 1 ? (
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[color:var(--brand-text-muted)]">
              Showing {startIndex + 1}-{Math.min(startIndex + ATTENDANCE_PAGE_SIZE, sortedRows.length)} of {sortedRows.length} records
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={buildAttendancePageHref(currentTemplate, student.id, selectedYear, Math.max(currentPage - 1, 1))}
                aria-disabled={currentPage === 1}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  currentPage === 1
                    ? "pointer-events-none border-[#d9e3ef] bg-[#f7fafc] text-[#8ca0b3]"
                    : "border-[var(--border)] bg-white text-[color:var(--brand-blue)] hover:bg-[color:var(--surface-soft)]"
                }`}
              >
                Previous
              </Link>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <Link
                  key={page}
                  href={buildAttendancePageHref(currentTemplate, student.id, selectedYear, page)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    page === currentPage
                      ? "border-[#2eb5c0] bg-[#eaf8f9] text-[#031f28]"
                      : "border-[var(--border)] bg-white text-[color:var(--brand-blue)] hover:bg-[color:var(--surface-soft)]"
                  }`}
                >
                  {page}
                </Link>
              ))}
              <Link
                href={buildAttendancePageHref(currentTemplate, student.id, selectedYear, Math.min(currentPage + 1, totalPages))}
                aria-disabled={currentPage === totalPages}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  currentPage === totalPages
                    ? "pointer-events-none border-[#d9e3ef] bg-[#f7fafc] text-[#8ca0b3]"
                    : "border-[var(--border)] bg-white text-[color:var(--brand-blue)] hover:bg-[color:var(--surface-soft)]"
                }`}
              >
                Next
              </Link>
            </div>
          </div>
        ) : null}
      </SectionCard>
    </div>
  );
}

function renderSectionContent(props: MultiPageDashboardShellProps) {
  const { activeStudent, role, selectedYear, section, currentTemplate, templateStudents } = props;

  switch (section) {
    case "overview":
      return renderOverview(activeStudent);
    case "academic-record":
      return renderAcademicRecord(activeStudent, role, selectedYear, section, currentTemplate, templateStudents);
    case "student-diagnostic":
    case "study-abroad-preparation":
      return renderGradeSpecific(activeStudent);
    case "achievement":
      return renderAchievement(activeStudent);
    case "status-student":
      return renderStatusStudent(activeStudent, role);
    case "goal-setting":
      return renderGoalSetting(activeStudent);
    case "student-important-links":
      return renderImportantLinks(activeStudent);
    case "inbound-issue":
      return renderInboundIssue(activeStudent);
    case "attendance-report":
      return renderAttendance(activeStudent, currentTemplate, selectedYear, props.attendancePage);
    default:
      return renderOverview(props.baseStudent);
  }
}

export function MultiPageDashboardShell(props: MultiPageDashboardShellProps) {
  const { role, currentTemplate, activeStudent, baseStudent, selectedYear, section, allStudents } = props;
  const isAdmin = role === "admin";
  const sections = getSectionsForStudent(baseStudent, role);
  const currentSection = sections.find((item) => item.key === section) ?? sections[0];
  const now = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date());

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f4f7fb_0%,#edf4fb_32%,#f8fbfd_100%)] text-[color:var(--brand-navy)] print:bg-white">
      <div className="mx-auto max-w-[1680px] px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <div className="mb-4 flex justify-end">
          <form action="/logout" method="post">
            <button
              type="submit"
              className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue)] shadow-sm transition hover:bg-[color:var(--surface-soft)]"
            >
              Sign out
            </button>
          </form>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] print:block">
          <aside className="self-start lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto print:hidden">
            <div className="rounded-[2rem] border border-[var(--border)] bg-[color:var(--surface)] p-4 shadow-[0_18px_45px_rgba(3,31,40,0.06)]">
              <div className="mt-5 space-y-2">
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-blue)]">Pages</p>
              {sections.map((item) => (
                <Link
                  key={item.key}
                  href={buildHref(item.key, currentTemplate, activeStudent.id, selectedYear)}
                  className={`block rounded-[1rem] border px-4 py-3 transition ${
                    item.key === currentSection.key
                      ? "border-[color:var(--brand-sky)]/45 bg-[color:var(--brand-sky-soft)] shadow-[inset_0_0_0_1px_rgba(46,181,192,0.18)]"
                      : "border-transparent bg-[color:var(--surface-soft)] hover:border-[var(--border)] hover:bg-white"
                  }`}
                >
                  <p className="text-sm font-semibold text-[color:var(--brand-navy)]">{item.label}</p>
                </Link>
              ))}
              </div>
            </div>
          </aside>

          <main className="space-y-6">
            <header className="rounded-[2rem] border border-[var(--border)] bg-[color:var(--surface)] p-5 shadow-[0_18px_45px_rgba(3,31,40,0.07)] sm:p-6">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div className="space-y-4">
                    <div className="inline-flex w-fit items-center rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-blue)]">
                      <span>{baseStudent.school}</span>
                      <span aria-hidden="true" className="px-2 text-[color:var(--brand-sky)]">&bull;</span>
                      <span>{isAdmin ? "Admin View" : "Student View"}</span>
                    </div>
                    <div>
                      <h1 className="font-[family-name:var(--font-heading)] text-3xl tracking-tight text-[color:var(--brand-navy)] sm:text-4xl">
                        {baseStudent.name}
                      </h1>
                    </div>
                    <p className="text-sm font-medium mb-1 uppercase tracking-[0.18em] text-[color:var(--brand-blue)]">
                        {currentSection.label}
                    </p>
                    <p className="max-w-4xl text-sm leading-6 text-[color:var(--brand-text-muted)] sm:text-base">
                      {currentSection.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm text-[color:var(--brand-navy)]">
                      {baseStudent.gradeLabel}
                    </span>
                    <span className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm text-[color:var(--brand-navy)]">
                      {selectedYear === "all" ? "All Academic Years" : selectedYear}
                    </span>
                    <PrintButton />
                  </div>
                </div>

                {isAdmin ? (
                  <div className="flex flex-wrap gap-2 print:hidden">
                    {TEMPLATE_NAV.map((template) => {
                      const targetStudent =
                        template.key === currentTemplate
                          ? activeStudent
                          : allStudents.find((student) => student.template === template.key) ?? activeStudent;

                      return (
                        <Link
                          key={template.key}
                          href={buildHref(currentSection.key, template.key, targetStudent.id, selectedYear)}
                          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                            template.key === currentTemplate
                              ? "border-[color:var(--brand-sky)]/45 bg-[color:var(--brand-sky-soft)] text-[color:var(--brand-navy)]"
                              : "border-[var(--border)] bg-white text-[color:var(--brand-blue)] hover:bg-[color:var(--surface-soft)]"
                          }`}
                        >
                          {template.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            </header>

            <div className="hidden rounded-[1.5rem] border border-[var(--border)] px-5 py-4 text-sm text-[color:var(--brand-text-muted)] print:block">
              <div className="flex flex-wrap justify-between gap-3">
                <span>Printed: {now}</span>
                <span>Page: {currentSection.label}</span>
                <span>Academic Year: {selectedYear === "all" ? "All Academic Years" : selectedYear}</span>
              </div>
            </div>

            {section !== "academic-record" ? (
              <SectionCard title="Filters" description="Keep context switching in the same place on every page.">
                <PageFilterPanel
                  role={role}
                  section={currentSection.key}
                  currentTemplate={currentTemplate}
                  activeStudentId={activeStudent.id}
                  templateStudents={props.templateStudents}
                  academicYears={baseStudent.academicYears}
                  selectedYear={selectedYear}
                />
              </SectionCard>
            ) : null}

            {renderSectionContent(props)}
          </main>
        </div>
      </div>
    </div>
  );
}
