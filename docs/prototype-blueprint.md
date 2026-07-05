# Student Progress Dashboard Prototype Blueprint

## Goal

Create a polished local-first prototype for a student progress dashboard that can be presented to a Senior Engineering team. The prototype should feel implementation-ready, use realistic dummy data, and preserve the current Looker information architecture while improving readability and responsiveness.

## Product framing

- Primary demo role: `admin`
- Secondary demo role: `student`
- Auth style: local email/password prototype auth
- Deployment target: local demo first
- Data source: seeded dummy data for v1 prototype

## Routes

- `/login`
  - Email/password sign-in
  - Demo credentials displayed for review and testing
- `/dashboard`
  - Role-aware dashboard shell
  - Student role lands on own record
  - Admin role lands on template switcher + student selector
- `/`
  - Redirects to `/dashboard` if session exists, otherwise `/login`

## Roles

### Student

- Can only view their own dashboard
- Can switch academic year within their own data
- Can export the visible dashboard to PDF via print flow
- Does not see the admin sidebar template switcher

### Admin

- Can switch dashboard templates via sidebar
- Templates: `JHS`, `Grade 10`, `Grade 11`, `Grade 12`
- Can search/select a student within the active template
- Can switch academic year
- Can export the visible dashboard to PDF via print flow

## Template behavior

The left sidebar acts as a dashboard template switcher, not just a student filter.

- `JHS`
  - Base academic dashboard
  - Learning habits / mentor focus card
- `Grade 10`
  - Same core structure as JHS with readiness-oriented highlights
- `Grade 11`
  - Base structure plus `SA Interest / Minat Study Abroad`
- `Grade 12`
  - Base structure plus `SA Prep`, application progress, scholarship tracking, LoA, next plan

## Shared dashboard sections

All templates include these base sections, with grade-aware data:

1. Student summary
2. Snapshot KPI cards
3. Academic record
4. Attendance report
5. Status student
6. Important links
7. Achievements and competitions
8. Inbound issue / hotline
9. NPS

## Grade-specific sections

### JHS and Grade 10

- Learning focus summary
- Homeroom / mentor notes

### Grade 11

- SA Interest / Minat Study Abroad
- Preferred countries and majors
- Readiness status
- Portfolio milestone notes

### Grade 12

- SA Prep overview
- Test preparation
- Document links
- University application progress
- Scholarship progress
- LoA links
- Next plan

## UI direction

- Preserve the familiar section order from Looker
- Replace dense visual blocks with clearer cards and grouped tables
- Improve hierarchy through spacing, typography, section headers, and status badges
- Keep data-rich behavior without making the page visually exhausting
- Use a calm, modern academic feel rather than a BI-tool feel
- Optimize for desktop first, but ensure clean mobile stacking

## Technical direction

- Framework: `Next.js` App Router
- Language: `TypeScript`
- Styling: `Tailwind CSS`
- Data source for prototype: typed seed data in code
- Auth for prototype: simple cookie-backed credentials flow
- Export: browser print flow with portrait `@page` styling and multi-page support

## Component map

- `LoginForm`
- `DashboardShell`
- `SidebarTemplateSwitcher`
- `DashboardToolbar`
- `SectionCard`
- `MetricsStrip`
- `SimpleTable`
- `StatusBadge`
- `PrintButton`

## Dummy data model

The prototype includes:

- 1 admin account
- 4 student accounts
- 1 seeded student profile for each template:
  - `JHS`
  - `Grade 10`
  - `Grade 11`
  - `Grade 12`
- Per-student data blocks for all visible components
- Multiple academic years where needed for filter behavior

## Demo goals

The prototype should help the Senior Engineering team evaluate:

- Whether the information architecture is clear
- Whether role behavior matches business expectations
- Whether the grade-template approach is sound
- Whether the UI is meaningfully better than Looker for production direction
- Whether real data integration can map cleanly into the component structure
