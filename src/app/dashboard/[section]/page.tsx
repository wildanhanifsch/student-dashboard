import { notFound, redirect } from "next/navigation";

import { MultiPageDashboardShell } from "@/components/dashboard/multi-page-dashboard-shell";
import { requireSession } from "@/lib/auth";
import {
  getDefaultStudentForTemplate,
  getStudentById,
  getStudentRecordForYear,
  getStudentsByTemplate,
  STUDENTS,
} from "@/lib/mock-data";
import { TemplateKey } from "@/lib/types";

const VALID_TEMPLATES: TemplateKey[] = ["jhs", "grade10", "grade11", "grade12"];
const VALID_SECTIONS = [
  "overview",
  "academic-record",
  "student-diagnostic",
  "study-abroad-preparation",
  "achievement",
  "status-student",
  "goal-setting",
  "student-important-links",
  "inbound-issue",
  "attendance-report",
] as const;

type DashboardSectionPageProps = {
  params: Promise<{ section: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function toSingle(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function getAllowedSections(template: TemplateKey, role: "admin" | "student") {
  const sections = [
    "overview",
    "academic-record",
    ...(template === "grade11" ? ["student-diagnostic"] : []),
    ...(template === "grade12" ? ["study-abroad-preparation"] : []),
    "achievement",
    "status-student",
    "goal-setting",
    "student-important-links",
    ...(role === "admin" ? ["inbound-issue"] : []),
    "attendance-report",
  ];

  return sections;
}

export default async function DashboardSectionPage({ params, searchParams }: DashboardSectionPageProps) {
  const session = await requireSession();
  const route = await params;
  const query = await searchParams;
  const requestedSection = route.section;

  if (!VALID_SECTIONS.includes(requestedSection as (typeof VALID_SECTIONS)[number])) {
    notFound();
  }

  const section = requestedSection as (typeof VALID_SECTIONS)[number];

  const studentUser = session.studentId ? getStudentById(session.studentId) : undefined;
  const fallbackTemplate = studentUser?.template ?? "grade12";
  const requestedTemplate = toSingle(query.template) as TemplateKey | undefined;
  const currentTemplate =
    session.role === "admin" && requestedTemplate && VALID_TEMPLATES.includes(requestedTemplate)
      ? requestedTemplate
      : fallbackTemplate;

  const templateStudents = getStudentsByTemplate(currentTemplate);
  const requestedStudentId = toSingle(query.student);
  const defaultStudent = templateStudents[0] ?? getDefaultStudentForTemplate(currentTemplate);
  const baseStudent =
    session.role === "student"
      ? studentUser ?? defaultStudent
      : templateStudents.find((student) => student.id === requestedStudentId) ?? defaultStudent;

  const allowedSections = getAllowedSections(baseStudent.template, session.role);

  if (!allowedSections.includes(section)) {
    const paramsBuilder = new URLSearchParams({ template: currentTemplate, year: toSingle(query.year) ?? "all" });

    if (session.role === "admin") {
      paramsBuilder.set("student", baseStudent.id);
    }

    redirect(`/dashboard/${allowedSections[0]}?${paramsBuilder.toString()}`);
  }

  const selectedYear = toSingle(query.year) ?? "all";
  const attendancePage = Math.max(1, Number(toSingle(query.attendancePage) ?? "1") || 1);
  const activeStudent = getStudentRecordForYear(baseStudent, selectedYear);

  return (
    <MultiPageDashboardShell
      role={session.role}
      currentTemplate={currentTemplate}
      activeStudent={activeStudent}
      baseStudent={baseStudent}
      templateStudents={templateStudents}
      allStudents={STUDENTS}
      selectedYear={selectedYear}
      section={section}
      attendancePage={attendancePage}
    />
  );
}
