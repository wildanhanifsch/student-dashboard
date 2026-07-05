# Product Requirements Document — Student Progress Dashboard

**Status:** Draft for Senior Engineering review
**Owner:** Schoters Data / Product
**Last updated:** 2026-06-17
**Related:** [prototype-blueprint.md](prototype-blueprint.md)

---

## 1. Overview

The Student Progress Dashboard is a consolidated, role-aware view of a single
student's academic and counseling journey at Alta Global School. It replaces a
dense Looker report with a calmer, readable, print-ready interface that
preserves the familiar Looker information architecture while making it usable
for students, parents, and admins/counselors.

This document covers the **v1 prototype** (local-first, seed data) and the
intended path to a **production** integration. The current codebase is a
working Next.js prototype; this PRD captures what it does, why, and what must
be true before it ships against real data.

## 2. Problem statement

Today, student progress lives in a Looker dashboard that is:

- **Hard to read** — dense BI-style blocks, poor hierarchy, exhausting to scan.
- **Not role-aware** — the same raw view is shown regardless of audience, so a
  student or parent sees an admin's tool.
- **Hard to share** — exporting a clean, presentable record (e.g., for a
  parent meeting or counseling review) is awkward.
- **Grade-blind** — JHS, Grade 10, 11, and 12 have genuinely different needs
  (early habits vs. study-abroad prep), but the report treats them the same.

Counselors and admins need a fast, trustworthy operational view per student;
students and parents need a clear, focused snapshot of their own progress and
next steps.

## 3. Goals & non-goals

### Goals
1. Preserve the Looker information architecture and section order so the data
   feels familiar to existing users.
2. Improve readability through cards, grouped tables, spacing, typography, and
   status badges — a calm academic feel, not a BI tool.
3. Be **role-aware**: students see only their own record; admins can switch
   templates and select any student.
4. Adapt sections by **grade template** (JHS, Grade 10, Grade 11, Grade 12) and
   by **major** (science / social science).
5. Support clean **PDF export** via browser print (portrait, multi-page).
6. Be **implementation-ready**: a typed data model that real data can map into
   cleanly.

### Non-goals (v1 prototype)
- Real authentication / SSO (uses demo email+password with a cookie session).
- A live database or write paths (data editing, goal-setting submission forms).
- Production-grade authorization, audit logging, or PII handling.
- Real-time data, notifications, or analytics dashboards across cohorts.
- Mobile-native app; the web view must stack cleanly on mobile but desktop is
  the primary target.

## 4. Users & roles

| Role | Who | Can do |
|------|-----|--------|
| **Admin** (primary demo role) | Counselors / school admins | Switch dashboard template (JHS / G10 / G11 / G12), search & select any student in the active template, switch academic year, export PDF. Sees the sidebar template switcher. |
| **Student** (secondary) | Student (and parent via student account) | View **own** record only, switch academic year within own data, export PDF. Does **not** see the template switcher. |

Role and (for students) the bound `studentId` are carried in the session. The
dashboard route enforces that students cannot view another student's record:
template and student are derived from the student's own record regardless of
URL params.

## 5. Routes

- `/` — redirects to `/dashboard` if a session exists, otherwise `/login`.
- `/login` — email/password sign-in; demo credentials are displayed for review.
- `/dashboard` — role-aware shell. Reads `template`, `student`, and `year`
  query params (admins only for `template`/`student`). Students always land on
  their own record.
- `/logout` — clears the session cookie (POST).

## 6. Templates & sections

The left sidebar is a **template switcher**, not just a student filter. Each
template renders the shared sections plus grade-specific blocks.

### Shared sections (all templates)
Student Information · Academic Record · Achievements · Status Student · Goal
Setting · Student Important Links · Inbound Issue (Hotline + NPS) · Attendance
Report.

### Grade-specific behavior
- **JHS / Grade 10** — base structure with a Learning Focus block and
  homeroom/mentor highlight notes; Grade 10 leans toward readiness signals.
- **Grade 11** — adds a Student Diagnostic block (SA interest, pathway,
  subjects, test planning, funding, worst-case scenario, expectations) plus a
  planning-detail supplementary table.
- **Grade 12** — adds Study Abroad Preparation (application status, language &
  standardized tests, document readiness, scholarships, LoA/offer tracking,
  rolling update log) plus a documents supplementary table.

### Major-aware academic record
The Academic Record table keeps a consistent structure but injects
stream-specific subject columns: **science** → Biology, Chemistry, Physics;
**social science** → Geography, Sociology, Economics. JHS shows the common
column set without a major stream.

### Academic year filter
Students and admins can scope the visible record to a single academic year or
"all years". The record adapts per the student's available `academicYears`.

## 7. Functional requirements

1. **Auth (prototype):** validate against seeded demo users; on success set an
   httpOnly, base64-encoded session cookie; redirect unauthenticated users from
   protected routes to `/login`.
2. **Role enforcement:** students can never resolve to a record other than
   their own, even with crafted query params.
3. **Template switching (admin):** selecting a template navigates to a sensible
   default student for that template, preserving the selected year.
4. **Student selection (admin):** search/select among students within the
   active template.
5. **Year filtering:** switch academic year; default is "all".
6. **PDF export:** a print action triggers browser print with portrait `@page`
   styling, multi-page support, a print-only header (printed timestamp,
   template, academic year), and `no-print` chrome (sidebar, filters, buttons)
   hidden.
7. **Resilience:** invalid/missing query params fall back to safe defaults
   rather than erroring.

## 8. UX & design direction

- Preserve the familiar Looker section order; improve hierarchy, not layout
  novelty.
- Replace dense blocks with cards and grouped tables; use status badges and
  tone colors (neutral / positive / warning / critical) for fast scanning.
- Desktop-first, clean mobile stacking.
- Calm, modern academic palette; keep data density without visual exhaustion.

## 9. Data model

All data is typed seed data in [src/lib/types.ts](../src/lib/types.ts) and
[src/lib/mock-data.ts](../src/lib/mock-data.ts). The central type is
`StudentRecord`, which carries identity/summary fields, snapshot `metrics`, a
major-aware `academicRecord`, `attendance` (metrics + table), `studentStatus`
flags, `goalSettings` history (academic targets, portfolio plan, pathway plan,
exploration narrative), semester-grouped `importantLinks`, `achievements`,
`inboundIssues`, `nps`, and optional grade-specific blocks (`gradeSection`,
`gradeSectionSupplementary`, `gradeHighlights`).

Seed coverage: 1 admin + multiple student accounts; at least one seeded profile
per template (JHS, G10, G11, G12), including two Grade 11 and two Grade 12
profiles (science and social-science streams), with multiple academic years
where filter behavior must be demonstrated.

## 10. Technical direction

- **Framework:** Next.js App Router (16.x) — see `AGENTS.md`; this Next version
  has breaking changes, so consult `node_modules/next/dist/docs/` before
  writing framework code.
- **Language/UI:** TypeScript, React 19, Tailwind CSS v4.
- **Data (prototype):** typed seed data in code; helper selectors resolve
  student-by-id, students-by-template, default-per-template, and record-by-year.
- **Auth (prototype):** cookie-backed credential flow (`src/lib/auth.ts`).
- **Export:** browser print flow.

## 11. Success metrics (prototype review)

The prototype is successful if the Senior Engineering team can confirm:
1. The information architecture is clearer than Looker and worth productionizing.
2. Role behavior matches business expectations.
3. The grade-template approach is sound and extensible.
4. The UI is meaningfully better than Looker for the production direction.
5. Real data can map cleanly into the `StudentRecord` structure.

## 12. Path to production (out of scope for v1, tracked here)

- Replace demo auth with real authentication (SSO / school accounts) and
  signed/encrypted sessions; remove plaintext demo credentials.
- Replace seed data with a real data source (API/DB) mapped onto
  `StudentRecord`; define ownership/freshness for each section.
- Server-side authorization on every data read (not just route redirects),
  with audit logging for admin access to student records.
- PII handling, retention, and access policies (parent emails, NIS/NISN, notes).
- Admin student search at scale (pagination/typeahead) beyond seeded lists.
- Consider server-rendered PDF for pixel-stable exports if browser print proves
  insufficient.

## 13. Open questions

1. Do parents need a distinct role/view, or do they use the student account?
2. Who can edit goal-setting submissions and notes — counselors only, or
   students too? (v1 is read-only.)
3. Is the academic-year filter expected to refilter every section, or only the
   academic record? (Confirm intended scope with users.)
4. What is the authoritative source for each section, and how fresh must it be?
5. Are template definitions (which sections per grade) configurable by admins,
   or fixed in code?
