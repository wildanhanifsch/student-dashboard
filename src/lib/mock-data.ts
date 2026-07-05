import { DemoUser, NavTemplate, StudentRecord, TemplateKey } from "@/lib/types";

export const TEMPLATE_NAV: NavTemplate[] = [
  { key: "jhs", label: "JHS", subtitle: "Core academics" },
  { key: "grade10", label: "Grade 10", subtitle: "Foundation year" },
  { key: "grade11", label: "Grade 11", subtitle: "SA interest" },
  { key: "grade12", label: "Grade 12", subtitle: "SA prep" },
];

export const DEMO_USERS: DemoUser[] = [
  { email: "admin@altaglobalschool.demo", password: "demo123", role: "admin", label: "Admin reviewer" },
  { email: "nadine@student.demo", password: "demo123", role: "student", label: "Student JHS", studentId: "std-jhs-01" },
  { email: "rafael@student.demo", password: "demo123", role: "student", label: "Student Grade 10", studentId: "std-g10-01" },
  { email: "keisha@student.demo", password: "demo123", role: "student", label: "Student Grade 11", studentId: "std-g11-01" },
  { email: "aurora@student.demo", password: "demo123", role: "student", label: "Student Grade 11 B", studentId: "std-g11-02" },
  { email: "akhsanta@student.demo", password: "demo123", role: "student", label: "Student Grade 12", studentId: "std-g12-01" },
  { email: "mireya@student.demo", password: "demo123", role: "student", label: "Student Grade 12 B", studentId: "std-g12-02" },
];

function buildAttendanceRows(rows: Array<[string, string, string, string, string, string, string]>) {
  return rows;
}

export const STUDENTS: StudentRecord[] = [
  {
    id: "std-jhs-01",
    name: "Nadine Azzahra Putri",
    email: "nadine@student.demo",
    parentEmail: "nadine.parent@demo.mail",
    nis: "2104007",
    nisn: "0089134407",
    gradeLabel: "JHS 9",
    template: "jhs",
    program: "JHS Acceleration",
    school: "Alta Global School",
    campusGroup: "SMP",
    academicYears: ["2025/2026", "2024/2025", "2023/2024"],
    summary: [
      { label: "Email", value: "nadine@student.demo / nadine.parent@demo.mail" },
      { label: "NIS", value: "2104007" },
      { label: "NISN", value: "0089134407" },
      { label: "Grade", value: "JHS 9" },
      { label: "Program", value: "JHS Acceleration" },
    ],
    metrics: [
      { label: "Current Average", value: "91.8", tone: "positive" },
      { label: "Attendance", value: "96%", tone: "positive" },
      { label: "Assignments On Time", value: "18 / 20" },
      { label: "Conduct Status", value: "Green Flag A", tone: "positive" },
    ],
    academicRecord: {
      title: "Academic Record",
      description: "Academic record follows the same structure used across the dashboard, adapted for the student's level.",
      columns: ["Semester", "Academic Year", "Religion", "Civics", "Indonesian", "Mathematics", "History", "English", "Art & Culture", "Sports", "Craft & Entrepreneurship", "Computer Science", "Science", "Social Science", "Local Language", "Arabic", "Economics", "Geography", "Sociology", "Biology", "Chemistry", "Physics", "Life Skills Project", "Average Score"],
      rows: [
        ["1", "2023/2024", "86", "84", "88", "85", "86", "89", "88", "90", "87", "86", "88", "87", "84", "-", "-", "-", "-", "89", "88", "87", "90", "87.2"],
        ["2", "2023/2024", "87", "85", "89", "86", "87", "90", "89", "91", "88", "87", "89", "88", "85", "-", "-", "-", "-", "90", "89", "88", "91", "88.3"],
        ["3", "2024/2025", "88", "86", "90", "87", "88", "91", "90", "92", "89", "88", "90", "89", "86", "-", "-", "-", "-", "91", "90", "89", "92", "89.5"],
        ["4", "2024/2025", "89", "87", "91", "88", "89", "92", "91", "93", "90", "89", "91", "90", "87", "-", "-", "-", "-", "92", "91", "90", "93", "90.6"],
        ["5", "2025/2026", "90", "89", "93", "90", "91", "94", "92", "95", "91", "90", "93", "92", "88", "-", "-", "-", "-", "94", "93", "92", "95", "91.8"],
        ["6", "2025/2026", "92", "91", "95", "92", "92", "95", "93", "96", "92", "91", "94", "93", "89", "-", "-", "-", "-", "95", "94", "93", "96", "93.1"],
      ],
    },
    attendance: {
      metrics: [
        { label: "Sessions", value: "182" },
        { label: "Hadir", value: "175", tone: "positive" },
        { label: "Terlambat", value: "3", tone: "warning" },
        { label: "Alfa", value: "4", tone: "critical" },
      ],
      table: {
        title: "Attendance Report",
        columns: ["Date", "Class", "Joined", "Start", "End", "Status", "Type"],
        rows: buildAttendanceRows([
          ["May 20, 2026", "SCI-9 Lab", "07:26", "07:30", "08:30", "Hadir", "Onsite"],
          ["May 19, 2026", "ENG-9 Debate", "08:01", "08:00", "09:00", "Terlambat", "Onsite"],
          ["May 16, 2026", "MTH-9 Workshop", "09:27", "09:30", "10:30", "Hadir", "Onsite"],
          ["May 14, 2026", "IND-9 Writing", "07:29", "07:30", "08:30", "Hadir", "Onsite"],
          ["May 12, 2026", "CIV-9 Project", "-", "10:00", "11:00", "Izin", "Onsite"],
          ["May 9, 2026", "HIS-9 Seminar", "08:29", "08:30", "09:30", "Hadir", "Onsite"],
          ["May 7, 2026", "ART-9 Studio", "12:58", "13:00", "14:00", "Hadir", "Onsite"],
          ["May 5, 2026", "SCI-9 Theory", "-", "07:30", "08:30", "Sakit", "Onsite"],
          ["May 2, 2026", "ENG-9 Reading", "09:59", "10:00", "11:00", "Hadir", "Onsite"],
          ["Apr 30, 2026", "CMP-9 Coding", "11:00", "11:00", "12:00", "Hadir", "Onsite"],
          ["Apr 28, 2026", "SPO-9 Fitness", "07:32", "07:30", "08:30", "Terlambat", "Onsite"],
          ["Apr 25, 2026", "SOC-9 Forum", "-", "08:30", "09:30", "Alfa", "Onsite"],
        ]),
      },
    },

    studentStatus: [
      { label: "Academic", value: "Green Flag A", tone: "green" },
      { label: "Portfolio", value: "Green Flag B", tone: "blue" },
      { label: "Behaviour", value: "Green Flag A", tone: "green" },
      { label: "Well Being", value: "Green Flag B", tone: "blue" },
      { label: "Parent", value: "Yellow Flag B", tone: "amber" },
      { label: "Overall", value: "Green Flag A", tone: "green" },
    ],
    categoryNote: "Mentor Focus",
    issueNote: "Needs stronger time blocking for science projects. Parent is responsive and open to weekly check-ins before exams.",
    goalSettings: [
      {
        academicYear: "2025/2026",
        submissionDate: "Jul 18, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Build stronger study habits early in the year, join one science-related school activity, and explore future interests through reading, mentor conversations, and project-based learning.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Indonesian", "Science", "Social Science", "Civics", "Overall Target"],
          rows: [["90 - 94", "90 - 94", "90 - 94", "90 - 94", "85 - 89", "85 - 89", "Stay above 90 average"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["School science fair project", "Reading presentation", "Class leadership contribution", "Presentation, teamwork, public speaking, and project documentation"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Undecided", "-", "-", "Indonesia, Singapore"]],
        },
      },
      {
        academicYear: "2025/2026",
        submissionDate: "Sep 10, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Keep the same study routine goal, but add one speaking-based activity and one science showcase so confidence grows alongside grades.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Indonesian", "Science", "Social Science", "Civics", "Overall Target"],
          rows: [["92 - 94", "90 - 94", "90 - 94", "90 - 94", "87 - 89", "87 - 89", "Maintain strong consistency across all core subjects"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Science fair final project", "Storytelling or speech event", "Homeroom leadership support", "Project ownership, public speaking, teamwork, and reflection writing"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Undecided", "Education", "Health Science", "Indonesia, Singapore"]],
        },
      },
      {
        academicYear: "2024/2025",
        submissionDate: "Jul 22, 2024",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Use Grade 8 as a discovery year by strengthening foundations, reading more broadly, and trying one competition or club activity.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Indonesian", "Science", "Social Science", "Civics", "Overall Target"],
          rows: [["85 - 89", "85 - 89", "85 - 89", "85 - 89", "80 - 84", "80 - 84", "Build stable habits before Grade 9"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Reading challenge", "Poster presentation", "Science club participation", "Confidence, communication, and curiosity-driven project work"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Undecided", "-", "-", "Indonesia"]],
        },
      },
    ],
    importantLinks: [
      {
        semester: "1",
        links: {
          midTerm: [{ label: "Midterm Tracker", href: "https://example.com/midterm-jhs", helper: "Academic checkpoints" }],
          learningPlan: [{ label: "Reading Plan", href: "https://example.com/reading-plan", helper: "Weekly reading target" }],
        },
      },
      {
        semester: "2",
        links: {
          flaggingStatus: [{ label: "Flagging Notes", href: "https://example.com/flagging-jhs", helper: "Mentor concerns and follow-up" }],
        },
      },
    ],
    achievements: {
      title: "Achievements",
      columns: ["Event's Name", "Organizer", "Event Type", "Team or Individual", "Level", "Achievement", "Brief Desc of the Achievement", "Start Date Event", "End Date Event"],
      rows: [[
        "Young Scientist Expo 2026",
        "AGS STEM Club",
        "Competition",
        "Team",
        "School",
        "Best Project",
        "Led the final presentation for a renewable-energy prototype and helped the team win best project recognition at the school expo.",
        "Apr 13, 2026",
        "Apr 15, 2026",
      ]],
    },
    inboundIssues: {
      title: "Inbound Issue / Hotline",
      columns: ["Level", "Date", "Category", "Type of Tickets", "Chat", "Tanggapan CX", "Status"],
      rows: [
        ["JHS", "May 10, 2026", "Assignment Support", "Request", "Parent requested extension review for science fair draft.", "Mentor aligned with subject teacher and confirmed submission adjustment.", "Resolved"],
        ["JHS", "Apr 21, 2026", "Academic Communication", "Complaints", "Parent asked for faster update on group project scoring.", "CX shared scoring timeline and classroom follow-up note.", "Closed"],
        ["JHS", "Mar 18, 2026", "Schedule", "Request", "Student asked for assessment-week class timing clarification.", "Operations confirmed revised assessment schedule and reminders.", "Resolved"],
        ["JHS", "Feb 27, 2026", "Workload Coordination", "Complaints", "Student reported overlapping science deadlines felt confusing.", "Mentor escalated coordination concern to teaching team.", "On Going"],
        ["JHS", "Jan 14, 2026", "Attendance", "Information", "Family informed school about short absence and catch-up plan.", "Homeroom documented absence and shared follow-up work.", "Closed"],
        ["JHS", "Dec 10, 2025", "Classroom Access", "Request", "Student needed help joining the correct classroom stream.", "Operations resent access steps and verified entry.", "Resolved"],
        ["JHS", "Nov 19, 2025", "Academic Communication", "Complaints", "Parent asked for clearer feedback after a group presentation.", "CX requested written feedback summary from teacher.", "Closed"],
      ],
    },
    nps: {
      title: "NPS",
      columns: ["Date", "Score", "Result", "Responses"],
      rows: [
        ["May 14, 2026", "9", "Promoter", "Very clear teacher feedback and pacing."],
        ["Apr 3, 2026", "8", "Passive", "Support is helpful, but assignment reminders could be more consistent."],
        ["Mar 14, 2026", "9", "Promoter", "Science project guidance felt structured and easy to follow."],
        ["Feb 7, 2026", "7", "Passive", "Good experience overall, though communication during busy weeks felt slower."],
        ["Jan 10, 2026", "10", "Promoter", "Mentor check-ins made the term easier to manage."],
      ],
    },
    gradeSection: {
      title: "Learning Focus",
      description: "Extra dashboard block for JHS and Grade 10 templates.",
      columns: ["Theme", "Current Focus", "Owner", "Next Review"],
      rows: [["Study Habit", "Consistent weekly revision plan", "Homeroom Mentor", "Jun 7, 2026"]],
    },
    gradeHighlights: [{ title: "Homeroom Reflection", eyebrow: "JHS note", body: "Nadine responds well when feedback is tied to weekly goals rather than broad term targets." }],
  },
  {
    id: "std-g10-01",
    name: "Rafael Dharma Kusuma",
    email: "rafael@student.demo",
    parentEmail: "rafael.parent@demo.mail",
    nis: "2201084",
    nisn: "0090041186",
    gradeLabel: "Grade 10",
    template: "grade10",
    major: "science",
    program: "SMA International - Hybrid",
    school: "Alta Global School",
    campusGroup: "SMA",
    academicYears: ["2025/2026"],
    summary: [
      { label: "Email", value: "rafael@student.demo / rafael.parent@demo.mail" },
      { label: "NIS", value: "2201084" },
      { label: "NISN", value: "0090041186" },
      { label: "Grade", value: "Grade 10" },
      { label: "Major", value: "Science" },
      { label: "Program", value: "SMA International - Hybrid" },
    ],
    metrics: [
      { label: "Current Average", value: "88.9" },
      { label: "Attendance", value: "92%", tone: "positive" },
      { label: "Missing Assignments", value: "2", tone: "warning" },
      { label: "Readiness", value: "Watchlist", tone: "warning" },
    ],
    academicRecord: {
      title: "Academic Record",
      description: "Academic record adapts to the student's selected major while keeping the same overall structure.",
      columns: ["Semester", "Academic Year", "Religion", "Civics", "Indonesian", "Mathematics", "History", "English", "Art & Culture", "Sports", "Craft & Entrepreneurship", "Computer Science", "Science", "Social Science", "Local Language", "Arabic", "Economics", "Geography", "Sociology", "Biology", "Chemistry", "Physics", "Life Skills Project", "Average Score"],
      rows: [
        ["1", "2025/2026", "89", "86", "91", "88", "89", "92", "90", "94", "89", "92", "-", "-", "86", "-", "-", "-", "-", "91", "90", "89", "93", "89.4"],
        ["2", "2025/2026", "90", "87", "92", "89", "90", "93", "91", "95", "90", "93", "-", "-", "87", "-", "-", "-", "-", "92", "91", "90", "94", "90.3"],
      ],
    },
    attendance: {
      metrics: [
        { label: "Sessions", value: "210" },
        { label: "Hadir", value: "193", tone: "positive" },
        { label: "Izin", value: "9", tone: "warning" },
        { label: "Alfa", value: "8", tone: "critical" },
      ],
      table: {
        title: "Attendance Report",
        columns: ["Date", "Class", "Joined", "Start", "End", "Status", "Type"],
        rows: buildAttendanceRows([
          ["May 21, 2026", "BIO-10 MT", "08:39", "08:40", "09:40", "Hadir", "MT"],
          ["May 19, 2026", "MTH-10 MT", "-", "07:30", "08:30", "Alfa", "MT"],
          ["May 18, 2026", "CHE-10 TA", "09:38", "09:40", "10:40", "Hadir", "TA"],
          ["May 16, 2026", "ENG-10 MT", "07:31", "07:30", "08:30", "Terlambat", "MT"],
          ["May 14, 2026", "PHY-10 TA", "12:58", "13:00", "14:00", "Hadir", "TA"],
          ["May 12, 2026", "IND-10 MT", "-", "10:00", "11:00", "Izin", "MT"],
          ["May 9, 2026", "CMP-10 Lab", "11:00", "11:00", "12:00", "Hadir", "Lab"],
          ["May 7, 2026", "MTH-10 TA", "08:41", "08:40", "09:40", "Hadir", "TA"],
          ["May 5, 2026", "BIO-10 MT", "-", "07:30", "08:30", "Sakit", "MT"],
          ["May 2, 2026", "HIS-10 Seminar", "09:59", "10:00", "11:00", "Hadir", "MT"],
          ["Apr 30, 2026", "ART-10 Studio", "12:59", "13:00", "14:00", "Hadir", "Studio"],
          ["Apr 28, 2026", "ENG-10 TA", "-", "08:40", "09:40", "Alfa", "TA"],
        ]),
      },
    },
    studentStatus: [
      { label: "Academic", value: "Green Flag B", tone: "blue" },
      { label: "Portfolio", value: "Yellow Flag B", tone: "amber" },
      { label: "Behaviour", value: "Green Flag A", tone: "green" },
      { label: "Well Being", value: "Green Flag B", tone: "blue" },
      { label: "Parent", value: "Yellow Flag A", tone: "amber" },
      { label: "Overall", value: "Yellow Flag B", tone: "amber" },
    ],
    categoryNote: "Readiness",
    issueNote: "Rafael is doing well academically but needs tighter follow-through on portfolio evidence and assignment submissions during heavy weeks.",
    goalSettings: [
      {
        academicYear: "2025/2026",
        submissionDate: "Sep 1, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "Learn more about design and coding pathways, speak with alumni in related majors, and build experience through competitions, portfolio projects, and short internships.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "95 - 99", "95 - 99", "85 - 89", "80 - 84", "7.5", "7.5", "8.0", "8.0", "7.5", "601 - 700", "701 - 800"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["1st Design Graphics Competition - Nov 2025", "3rd Design Graphics Competition - Oct/Dec 2025", "Top 5 Coding Competition - Feb/Mar 2026", "Poster and design work, debate or speech, photography, coding, internship, volunteering, student exchange, and organization experience"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Design Graphics", "Software Engineering", "Computer Science", "UK, USA, Australia, New Zealand, Canada, Japan, Singapore, South Korea, Germany, Switzerland, Denmark"]],
        },
      },
      {
        academicYear: "2025/2026",
        submissionDate: "Oct 14, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "Keep the same major direction, but shift more time into portfolio-ready design pieces, coding output, and conversations with university students or alumni.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "95 - 99", "95 - 99", "90 - 94", "85 - 89", "7.5", "7.5", "8.0", "8.0", "7.5", "651 - 700", "701 - 800"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Design portfolio refresh", "Coding challenge participation", "Short internship application", "Sharper portfolio evidence, better documentation, and stronger public-facing project storytelling"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Design Graphics", "Software Engineering", "Computer Science", "UK, USA, Australia, New Zealand, Canada, Japan, Singapore, Germany"]],
        },
      },
    ],
    importantLinks: [
      {
        semester: "1",
        links: {
          midTerm: [{ label: "Midterm Progress", href: "https://example.com/midterm-g10", helper: "Current term tracker" }],
          readiness: [{ label: "Readiness Sheet", href: "https://example.com/readiness-g10", helper: "Mentor readiness notes" }],
        },
      },
      {
        semester: "2",
        links: {
          missingAssignment: [{ label: "Missing Assignment", href: "https://example.com/missing-g10", helper: "Submission follow-up" }],
        },
      },
    ],
    achievements: {
      title: "Achievements",
      columns: ["Event's Name", "Organizer", "Event Type", "Team or Individual", "Level", "Achievement", "Brief Desc of the Achievement", "Start Date Event", "End Date Event"],
      rows: [[
        "School Hack Day 2026",
        "AGS ICT",
        "Competition",
        "Team",
        "School",
        "Top Team",
        "Built a student task-tracking prototype with two teammates and presented the final concept during the school showcase session.",
        "Mar 10, 2026",
        "Mar 12, 2026",
      ]],
    },
    inboundIssues: {
      title: "Inbound Issue / Hotline",
      columns: ["Level", "Date", "Category", "Type of Tickets", "Chat", "Tanggapan CX", "Status"],
      rows: [
        ["Grade 10", "Apr 29, 2026", "Attendance", "Information", "Parent confirmed medical leave.", "CX recorded absence and shared make-up plan reminder.", "Closed"],
        ["Grade 10", "Apr 11, 2026", "Assignment Follow-up", "Complaints", "Parent requested tighter follow-up on late assignment notices.", "CX relayed request to mentor and academic team.", "On Going"],
        ["Grade 10", "Mar 20, 2026", "Portfolio", "Request", "Student asked for clarification on evidence submission format.", "Counselor shared updated portfolio submission guidance.", "Resolved"],
        ["Grade 10", "Feb 25, 2026", "Workload Coordination", "Complaints", "Family raised concern about overlapping deadlines across core subjects.", "CX acknowledged concern and requested teacher coordination update.", "Closed"],
        ["Grade 10", "Jan 30, 2026", "Attendance", "Request", "Homeroom asked for confirmation of make-up work after offline absence.", "Parent confirmed completion plan with mentor.", "Resolved"],
        ["Grade 10", "Dec 12, 2025", "Portfolio", "Request", "Student asked how to organize competition evidence in one folder.", "Counselor shared recommended naming structure and upload flow.", "Resolved"],
        ["Grade 10", "Nov 21, 2025", "Assignment Follow-up", "Complaints", "Parent felt one missed task had not been flagged early enough.", "CX reviewed notice timing with mentor and acknowledged concern.", "Closed"],
      ],
    },
    nps: {
      title: "NPS",
      columns: ["Date", "Score", "Result", "Responses"],
      rows: [
        ["May 2, 2026", "8", "Passive", "Dashboard is useful, but reminders could be clearer."],
        ["Apr 2, 2026", "8", "Passive", "Portfolio tracking is good, but I still need clearer submission alerts."],
        ["Mar 6, 2026", "7", "Passive", "The review process is helpful, though a little dense during busy weeks."],
        ["Feb 10, 2026", "9", "Promoter", "Mentor support helped with prioritizing school tasks."],
        ["Jan 12, 2026", "6", "Detractor", "Assignment coordination felt confusing at the start of term."],
      ],
    },
    gradeSection: {
      title: "Learning Focus",
      description: "Bridge block between JHS structure and later study abroad readiness.",
      columns: ["Theme", "Target", "Owner", "Status"],
      rows: [["Portfolio Routine", "Update evidence biweekly", "Student + Mentor", "At Risk"]],
    },
    gradeHighlights: [{ title: "Advisor Note", eyebrow: "Grade 10 cue", body: "Grade 10 should feel like an early signal dashboard with fewer SA blocks and more readiness indicators." }],
  },
  {
    id: "std-g11-01",
    name: "Keisha Adeline Pratama",
    email: "keisha@student.demo",
    parentEmail: "keisha.parent@demo.mail",
    nis: "2300118",
    nisn: "0092267104",
    gradeLabel: "Grade 11",
    template: "grade11",
    major: "social_science",
    program: "SMA International - Online",
    school: "Alta Global School",
    campusGroup: "SMA",
    academicYears: ["2025/2026", "2024/2025"],
    summary: [
      { label: "Email", value: "keisha@student.demo / keisha.parent@demo.mail" },
      { label: "NIS", value: "2300118" },
      { label: "NISN", value: "0092267104" },
      { label: "Grade", value: "Grade 11" },
      { label: "Major", value: "Social Science" },
      { label: "Program", value: "SMA International - Online" },
    ],
    metrics: [
      { label: "Current Average", value: "90.6", tone: "positive" },
      { label: "Attendance", value: "94%", tone: "positive" },
      { label: "SA Interest", value: "High", tone: "positive" },
      { label: "Portfolio Readiness", value: "In Progress", tone: "warning" },
    ],
    academicRecord: {
      title: "Academic Record",
      description: "Academic record adapts to the student's selected major while keeping the same overall structure.",
      columns: ["Semester", "Academic Year", "Religion", "Civics", "Indonesian", "Mathematics", "History", "English", "Art & Culture", "Sports", "Craft & Entrepreneurship", "Computer Science", "Science", "Social Science", "Local Language", "Arabic", "Economics", "Geography", "Sociology", "Biology", "Chemistry", "Physics", "Life Skills Project", "Average Score"],
      rows: [
        ["1", "2024/2025", "89", "87", "91", "88", "86", "92", "90", "91", "89", "88", "-", "-", "85", "-", "92", "91", "89", "-", "-", "-", "93", "89.7"],
        ["2", "2024/2025", "90", "88", "92", "89", "87", "93", "91", "92", "90", "89", "-", "-", "86", "-", "93", "92", "90", "-", "-", "-", "94", "90.6"],
        ["3", "2025/2026", "91", "89", "93", "90", "88", "94", "92", "93", "91", "90", "-", "-", "87", "-", "94", "93", "91", "-", "-", "-", "95", "91.4"],
        ["4", "2025/2026", "92", "90", "94", "91", "89", "95", "93", "94", "92", "91", "-", "-", "88", "-", "95", "94", "92", "-", "-", "-", "96", "92.1"],
      ],
    },
    attendance: {
      metrics: [
        { label: "Sessions", value: "246" },
        { label: "Hadir", value: "232", tone: "positive" },
        { label: "Izin", value: "11", tone: "warning" },
        { label: "Alfa", value: "3", tone: "critical" },
      ],
      table: {
        title: "Attendance Report",
        columns: ["Date", "Class", "Joined", "Start", "End", "Status", "Type"],
        rows: buildAttendanceRows([
          ["May 22, 2026", "ENG-11 MT", "07:32", "07:30", "08:30", "Hadir", "MT"],
          ["May 20, 2026", "SOC-11 MT", "-", "09:50", "10:50", "Izin", "MT"],
          ["May 19, 2026", "ECO-11 TA", "11:58", "12:00", "13:00", "Hadir", "TA"],
          ["May 17, 2026", "GEO-11 MT", "08:28", "08:30", "09:30", "Hadir", "MT"],
          ["May 15, 2026", "IND-11 TA", "09:59", "10:00", "11:00", "Hadir", "TA"],
          ["May 13, 2026", "ENG-11 SA", "07:34", "07:30", "08:30", "Terlambat", "SA"],
          ["May 10, 2026", "MTH-11 MT", "-", "09:50", "10:50", "Sakit", "MT"],
          ["May 8, 2026", "HIS-11 Seminar", "10:59", "11:00", "12:00", "Hadir", "Seminar"],
          ["May 6, 2026", "ART-11 Studio", "12:57", "13:00", "14:00", "Hadir", "Studio"],
          ["May 3, 2026", "SOC-11 TA", "08:30", "08:30", "09:30", "Hadir", "TA"],
          ["Apr 30, 2026", "CMP-11 Lab", "11:01", "11:00", "12:00", "Hadir", "Lab"],
          ["Apr 28, 2026", "ENG-11 Advisory", "-", "07:30", "08:30", "Alfa", "Advisory"],
        ]),
      },
    },
    studentStatus: [
      { label: "Academic", value: "Green Flag A", tone: "green" },
      { label: "Portfolio", value: "Green Flag B", tone: "blue" },
      { label: "Behaviour", value: "Green Flag A", tone: "green" },
      { label: "Well Being", value: "Green Flag B", tone: "blue" },
      { label: "Study Abroad", value: "Yellow Flag A", tone: "amber" },
      { label: "Overall", value: "Green Flag A", tone: "green" },
    ],
    categoryNote: "SA Interest",
    issueNote: "Keisha has strong academic fundamentals and clear overseas study interest. The key gap is portfolio consistency and sharper essay storytelling.",
    goalSettings: [
      {
        academicYear: "2025/2026",
        submissionDate: "Aug 7, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Join real-world competitions and experiences connected to marine and environmental pathways, then compare how each country aligns with long-term study and career goals.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Sociology", "History", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "95 - 99", "85 - 89", "90 - 94", "I am not attending this class", "8.5", "8.0", "8.0", "8.5", "8.0", "501 - 600", "501 - 600"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["AFS Global STEM Innovators 2025", "Coral Youth Expedition 2025", "One aligned academic competition", "Internship, volunteering, student exchange, and organization experience"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Marine Biology", "Culinary", "-", "USA, Australia, Canada, China, France, Netherlands, Singapore"]],
        },
      },
      {
        academicYear: "2025/2026",
        submissionDate: "Oct 2, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Keep marine biology as the leading option, but stress-test it with more field-based experiences, university research, and scholarship exploration before Grade 12 planning finalizes.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Sociology", "History", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "95 - 99", "90 - 94", "90 - 94", "I am not attending this class", "8.5", "8.0", "8.0", "8.5", "8.0", "551 - 600", "551 - 600"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Marine pathway research project", "Volunteer expedition follow-up", "One strong academic or youth conference", "Field experience, reflection writing, volunteering evidence, and clearer major narrative"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Marine Biology", "Environmental Science", "Food Science", "Australia, Canada, Netherlands, Singapore"]],
        },
      },
      {
        academicYear: "2024/2025",
        submissionDate: "Aug 5, 2024",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Use Grade 10 to identify which subjects and activities feel most energizing before narrowing majors and target countries.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Sociology", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["85 - 89", "90 - 94", "85 - 89", "85 - 89", "7.0", "451 - 500", "451 - 500"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Join one school organization", "Try one volunteering activity", "Explore one major-related event", "Self-awareness, confidence, teamwork, and early exposure to real-world pathways"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Marine Biology", "-", "-", "Australia, Singapore"]],
        },
      },
    ],
    importantLinks: [
      {
        semester: "1",
        links: {
          satPrediction: [{ label: "SAT Prediction", href: "https://example.com/sat-pred", helper: "Practice trendline" }],
          learningPlan: [{ label: "Learning Plan", href: "https://example.com/lp-g11", helper: "Grade 11 milestones" }],
        },
      },
      {
        semester: "2",
        links: {
          finalTerm: [{ label: "Portfolio Tracker", href: "https://example.com/portfolio-g11", helper: "Activities and evidence" }],
        },
      },
    ],
    achievements: {
      title: "Achievements",
      columns: ["Event's Name", "Organizer", "Event Type", "Team or Individual", "Level", "Achievement", "Brief Desc of the Achievement", "Start Date Event", "End Date Event"],
      rows: [[
        "Youth Model UN 2026",
        "Global Scholars Hub",
        "Conference",
        "Individual",
        "International",
        "Best Position Paper",
        "Represented Japan in the economic committee and received recognition for a policy paper with strong structure, evidence, and diplomacy framing.",
        "Apr 16, 2026",
        "Apr 19, 2026",
      ], [
        "National Essay Challenge 2025",
        "Indonesia Youth Literacy Forum",
        "Competition",
        "Individual",
        "National",
        "2nd Place",
        "Submitted an essay on inclusive education and public policy, then advanced to the final round with strong argument flow and practical recommendations.",
        "Oct 2, 2025",
        "Oct 5, 2025",
      ]],
    },
    inboundIssues: {
      title: "Inbound Issue / Hotline",
      columns: ["Level", "Date", "Category", "Type of Tickets", "Chat", "Tanggapan CX", "Status"],
      rows: [
        ["Grade 11", "May 6, 2026", "University Planning", "Request", "Parent requested clearer roadmap on timelines.", "Counselor shared milestone sequence and next review date.", "On Going"],
        ["Grade 11", "Apr 28, 2026", "Target University Fit", "Complaints", "Student wanted more explicit guidance on target university fit.", "CX coordinated counselor response and follow-up session.", "Closed"],
        ["Grade 11", "Mar 19, 2026", "Essay Support", "Request", "Student asked about personal statement revision deadline.", "Counselor clarified revision queue and expected turnaround.", "Resolved"],
        ["Grade 11", "Feb 24, 2026", "Scholarship Direction", "Complaints", "Parent asked for stronger follow-up on scholarship direction and portfolio planning.", "CX escalated concern to pathway counseling review.", "On Going"],
        ["Grade 11", "Jan 15, 2026", "Testing", "Request", "Question about IELTS prediction interpretation and next prep steps.", "Advisor explained prediction usage and recommended prep next steps.", "Closed"],
        ["Grade 11", "Dec 16, 2025", "Portfolio", "Request", "Student asked what activities should be highlighted first for counselor review.", "Mentor suggested prioritizing leadership and volunteering evidence.", "Resolved"],
        ["Grade 11", "Nov 18, 2025", "Target University Fit", "Complaints", "Parent felt the initial university shortlist was still too broad.", "CX noted concern and requested a narrower shortlist before the next meeting.", "Closed"],
      ],
    },
    nps: {
      title: "NPS",
      columns: ["Date", "Score", "Result", "Responses"],
      rows: [
        ["May 20, 2026", "9", "Promoter", "The advisor explains future pathways clearly."],
        ["Apr 14, 2026", "8", "Passive", "Planning is helpful, but I still need more scholarship examples."],
        ["Mar 22, 2026", "9", "Promoter", "The dashboard made the major exploration process easier to follow."],
        ["Feb 20, 2026", "10", "Promoter", "The advisor explains future pathways clearly."],
        ["Jan 16, 2026", "8", "Passive", "Counseling was useful and reduced confusion around study-abroad options."],
      ],
    },
    gradeSection: {
      title: "Student Diagnostic",
      description: "This section shows pathway direction, subject interests, test planning, funding preference, risk scenario, and student expectations.",
      columns: ["Pathway", "Subject Selection", "Organization", "IELTS Pred", "Standardized Test", "Other Standardized Test", "Funding Option", "Worst Case Scenario", "Expectations"],
      rows: [[
        "Study Abroad + Open to PTN/Swasta",
        "Biology, Sociology",
        "Portal Ecosystem Marketing Communication 2024 (intern)\nAlta Global School Student Council 2025 (org)\nYoloPacs Public Relations 2025 (org)\nInspire ID Ekspedisi ENKA 2025 (volun)\nYouth Health Shapers Public Relations 2026 (org)\nSpeakable Youth Program Management 2026 (volun + org)\nWaterFox Baby Swim Coach Assistant 2025-present (intern)",
        "7.5",
        "SAT",
        "-",
        "Fully Funded",
        "Gap year",
        "Wants broader guidance on suitable universities, majors, and fully funded scholarship options.\n\nStill exploring the right-fit major and needs help connecting interests to career direction, admissions criteria, and scholarship strategy.\n\nAlso wants advice on what to do during Grade 12 to strengthen the profile, including competitions, volunteering, and time planning around school.",
      ]],
    },
    gradeSectionSupplementary: [
      {
        title: "Student Diagnostic - Planning Detail",
        columns: ["Dream Uni", "Dream Scholarship", "Dream Major", "2nd Major", "3rd Major", "Dream Country", "Other Country", "Avoided Country", "Other Avoided Country"],
        rows: [[
          "University of Tasmania, University of New South Wales, James Cook University, Wageningen University & Research, University of Maine",
          "KC Kuok Scholarship, ASEAN Undergraduate Scholarship, Beasiswa Garuda, still looking for more",
          "Marine Biology",
          "Food Science",
          "Fisheries Science",
          "Netherlands, Australia, Canada, Hong Kong, Singapore, France, US",
          "-",
          "-",
          "-",
        ]],
      },
    ],
  },
  {
    id: "std-g11-02",
    name: "Aurora Nabila Hartono",
    email: "aurora@student.demo",
    parentEmail: "aurora.parent@demo.mail",
    nis: "2300142",
    nisn: "0092267441",
    gradeLabel: "Grade 11",
    template: "grade11",
    major: "science",
    program: "SMA International - Hybrid",
    school: "Alta Global School",
    campusGroup: "SMA",
    academicYears: ["2025/2026", "2024/2025"],
    summary: [
      { label: "Email", value: "aurora@student.demo / aurora.parent@demo.mail" },
      { label: "NIS", value: "2300142" },
      { label: "NISN", value: "0092267441" },
      { label: "Grade", value: "Grade 11" },
      { label: "Major", value: "Science" },
      { label: "Program", value: "SMA International - Hybrid" },
    ],
    metrics: [
      { label: "Current Average", value: "92.4", tone: "positive" },
      { label: "Attendance", value: "97%", tone: "positive" },
      { label: "SA Interest", value: "Exploring", tone: "warning" },
      { label: "Portfolio Readiness", value: "Strong", tone: "positive" },
    ],
    academicRecord: {
      title: "Academic Record",
      description: "Academic record adapts to the student's selected major while keeping the same overall structure.",
      columns: ["Semester", "Academic Year", "Religion", "Civics", "Indonesian", "Mathematics", "History", "English", "Art & Culture", "Sports", "Craft & Entrepreneurship", "Computer Science", "Science", "Social Science", "Local Language", "Arabic", "Economics", "Geography", "Sociology", "Biology", "Chemistry", "Physics", "Life Skills Project", "Average Score"],
      rows: [
        ["1", "2024/2025", "90", "89", "92", "91", "88", "93", "91", "92", "90", "91", "-", "-", "86", "-", "-", "-", "-", "93", "92", "91", "94", "90.7"],
        ["2", "2024/2025", "91", "90", "93", "92", "89", "94", "92", "93", "91", "92", "-", "-", "87", "-", "-", "-", "-", "94", "93", "92", "95", "91.8"],
        ["3", "2025/2026", "92", "91", "94", "93", "90", "95", "93", "94", "92", "93", "-", "-", "88", "-", "-", "-", "-", "95", "94", "93", "96", "92.6"],
        ["4", "2025/2026", "93", "92", "95", "94", "91", "96", "94", "95", "93", "94", "-", "-", "89", "-", "-", "-", "-", "96", "95", "94", "97", "93.4"],
      ],
    },
    attendance: {
      metrics: [
        { label: "Sessions", value: "246" },
        { label: "Hadir", value: "238", tone: "positive" },
        { label: "Izin", value: "6", tone: "warning" },
        { label: "Alfa", value: "2", tone: "critical" },
      ],
      table: {
        title: "Attendance Report",
        columns: ["Date", "Class", "Joined", "Start", "End", "Status", "Type"],
        rows: buildAttendanceRows([
          ["May 23, 2026", "BIO-11 MT", "07:28", "07:30", "08:30", "Hadir", "MT"],
          ["May 21, 2026", "PHY-11 MT", "09:41", "09:40", "10:40", "Terlambat", "MT"],
          ["May 20, 2026", "CHE-11 TA", "11:59", "12:00", "13:00", "Hadir", "TA"],
          ["May 18, 2026", "ENG-11 TA", "08:29", "08:30", "09:30", "Hadir", "TA"],
          ["May 16, 2026", "BIO-11 Lab", "10:00", "10:00", "11:00", "Hadir", "Lab"],
          ["May 14, 2026", "MTH-11 MT", "07:30", "07:30", "08:30", "Hadir", "MT"],
          ["May 12, 2026", "IND-11 Seminar", "-", "09:40", "10:40", "Izin", "Seminar"],
          ["May 9, 2026", "CMP-11 Lab", "11:01", "11:00", "12:00", "Hadir", "Lab"],
          ["May 7, 2026", "PHY-11 TA", "12:58", "13:00", "14:00", "Hadir", "TA"],
          ["May 5, 2026", "ENG-11 SA", "08:31", "08:30", "09:30", "Terlambat", "SA"],
          ["May 2, 2026", "CHE-11 MT", "-", "10:00", "11:00", "Sakit", "MT"],
          ["Apr 30, 2026", "BIO-11 Advisory", "07:29", "07:30", "08:30", "Hadir", "Advisory"],
        ]),
      },
    },
    studentStatus: [
      { label: "Academic", value: "Green Flag A", tone: "green" },
      { label: "Portfolio", value: "Green Flag A", tone: "green" },
      { label: "Behaviour", value: "Green Flag A", tone: "green" },
      { label: "Well Being", value: "Green Flag B", tone: "blue" },
      { label: "Study Abroad", value: "Yellow Flag B", tone: "amber" },
      { label: "Overall", value: "Green Flag A", tone: "green" },
    ],
    categoryNote: "SA Interest",
    issueNote: "Aurora is academically strong and highly consistent. The main counseling opportunity is helping narrow her pathway choices before Grade 12 so her preparation remains focused.",
    goalSettings: [
      {
        academicYear: "2025/2026",
        submissionDate: "Aug 19, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Test several science-related pathways through research, competitions, and mentor conversations, then narrow the list to majors and countries with strong lab, fieldwork, or environmental programs.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["95 - 99", "100", "90 - 94", "95 - 99", "95 - 99", "7.5", "7.5", "7.5", "7.5", "7.5", "501 - 600", "501 - 600"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Robotics competition participation", "Apply for a tech or research internship", "Build a science communication project", "Research, coding, teamwork, presentation, and internship evidence"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Environmental Science", "Marine Biology", "Biotechnology", "Australia, Canada, Singapore, Netherlands"]],
        },
      },
      {
        academicYear: "2025/2026",
        submissionDate: "Nov 6, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Shift from broad exploration into evidence-building, especially projects and research experiences that can clarify whether environmental science or biotech is the better fit.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["95 - 99", "100", "95 - 99", "95 - 99", "95 - 99", "7.5", "7.5", "7.5", "7.5", "7.5", "551 - 600", "551 - 600"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Research poster submission", "Mentor interview or alumni call", "Competition follow-through", "Research communication, project depth, and clearer pathway evidence"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Environmental Science", "Biotechnology", "Marine Biology", "Australia, Canada, Singapore, Netherlands"]],
        },
      },
      {
        academicYear: "2024/2025",
        submissionDate: "Aug 14, 2024",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Still exploring",
        explorationPlan: "Start with strong science performance, then use extracurriculars to understand whether the long-term fit is more environmental, biological, or engineering-focused.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "95 - 99", "90 - 94", "90 - 94", "90 - 94", "7.0", "451 - 500", "451 - 500"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Join science club", "Volunteer in one community project", "Attend one science event", "Discovery, reflection, and stronger project follow-through"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Environmental Science", "-", "-", "Singapore, Australia"]],
        },
      },
    ],
    importantLinks: [
      {
        semester: "3",
        links: {
          satPrediction: [{ label: "SAT Prediction", href: "https://example.com/aurora-sat-prediction", helper: "Score trend and target band" }],
          learningPlan: [{ label: "Learning Plan", href: "https://example.com/aurora-learning-plan", helper: "Semester 3 counseling milestones" }],
        },
      },
      {
        semester: "4",
        links: {
          readiness: [{ label: "Readiness Tracker", href: "https://example.com/aurora-readiness", helper: "Current preparation checkpoints" }],
          finalTerm: [{ label: "Portfolio Folder", href: "https://example.com/aurora-portfolio", helper: "Research and activity evidence" }],
        },
      },
    ],
    achievements: {
      title: "Achievements",
      columns: ["Event's Name", "Organizer", "Event Type", "Team or Individual", "Level", "Achievement", "Brief Desc of the Achievement", "Start Date Event", "End Date Event"],
      rows: [[
        "National Science Research Camp 2026",
        "Indonesian Young Researchers Forum",
        "Research Program",
        "Individual",
        "National",
        "Best Research Poster",
        "Presented a water-quality mini research project and received recognition for strong analysis, poster clarity, and Q&A delivery.",
        "Jan 20, 2026",
        "Jan 24, 2026",
      ], [
        "School Innovation Fair 2025",
        "Alta Global School",
        "Competition",
        "Team",
        "School",
        "Best Cross-Disciplinary Project",
        "Worked with a mixed-grade team to build a sustainability prototype and helped organize the final demonstration booth and judging presentation.",
        "Sep 11, 2025",
        "Sep 13, 2025",
      ]],
    },
    inboundIssues: {
      title: "Inbound Issue / Hotline",
      columns: ["Level", "Date", "Category", "Type of Tickets", "Chat", "Tanggapan CX", "Status"],
      rows: [
        ["Grade 11", "May 8, 2026", "Pathway Discussion", "Request", "Parent requested early counseling on science-related majors and scholarship routes.", "Counselor scheduled pathway comparison session.", "Closed"],
        ["Grade 11", "Apr 15, 2026", "Pathway Clarity", "Complaints", "Student asked for clearer distinction between target pathway options before Grade 12.", "CX logged concern and shared follow-up timeline.", "Closed"],
        ["Grade 11", "Mar 12, 2026", "Testing", "Request", "Request for standardized test planning recommendation.", "Advisor shared first-pass testing recommendation.", "Resolved"],
        ["Grade 11", "Feb 20, 2026", "Major Selection", "Complaints", "Family wanted a stronger recommendation on narrowing major choices.", "Counselor noted concern for next planning session.", "On Going"],
        ["Grade 11", "Jan 18, 2026", "Portfolio", "Request", "Question about activity documentation for future applications.", "Mentor explained evidence format and storage plan.", "Closed"],
        ["Grade 11", "Dec 9, 2025", "Portfolio", "Request", "Student asked which activity evidence should be kept for future applications.", "Mentor suggested keeping research, service, and leadership documentation.", "Resolved"],
        ["Grade 11", "Nov 12, 2025", "Major Selection", "Complaints", "Parent wanted a more confident recommendation between biology and environmental science directions.", "CX scheduled follow-up note for counselor pathway review.", "Closed"],
      ],
    },
    nps: {
      title: "NPS",
      columns: ["Date", "Score", "Result", "Responses"],
      rows: [
        ["May 18, 2026", "9", "Promoter", "The dashboard helps me understand what I should prepare before Grade 12."],
        ["Apr 18, 2026", "9", "Promoter", "The guidance feels organized and helps me think ahead."],
        ["Mar 8, 2026", "8", "Passive", "Helpful support, though I still need more concrete next-step recommendations."],
        ["Feb 13, 2026", "7", "Passive", "The planning tools are useful but can feel heavy at times."],
        ["Jan 17, 2026", "8", "Passive", "Good support from mentor and counselor when discussing pathways."],
      ],
    },
    gradeSection: {
      title: "Student Diagnostic",
      description: "This section shows pathway direction, subject interests, test planning, funding preference, risk scenario, and student expectations.",
      columns: ["Pathway", "Subject Selection", "Organization", "IELTS Pred", "Standardized Test", "Other Standardized Test", "Funding Option", "Worst Case Scenario", "Expectations"],
      rows: [[
        "Study Abroad First Choice",
        "Biology, Chemistry",
        "Science Club Research Lead 2025 (org)\nRegional Youth Lab Camp 2025 (participant)\nStudent Council Academic Division 2026 (org)\nCommunity Mangrove Restoration 2026 (volun)",
        "7.0",
        "SAT Optional",
        "TOEFL iBT (considering)",
        "Partial Scholarship + Family Support",
        "Local private university with transfer option",
        "Wants help comparing science majors that are still broad enough for future specialization.\n\nNeeds a clearer map of universities with strong biology or environmental science pathways and practical scholarship options.\n\nWould like advice on which extracurricular evidence should be emphasized before Grade 12 application season.",
      ]],
    },
    gradeSectionSupplementary: [
      {
        title: "Student Diagnostic - Planning Detail",
        columns: ["Dream Uni", "Dream Scholarship", "Dream Major", "2nd Major", "3rd Major", "Dream Country", "Other Country", "Avoided Country", "Other Avoided Country"],
        rows: [[
          "University of Melbourne, University of Queensland, Monash University, University of British Columbia",
          "Australia Awards (future), university merit scholarship, research-based scholarship options",
          "Environmental Science",
          "Marine Biology",
          "Biotechnology",
          "Australia, Canada, Singapore",
          "Netherlands",
          "-",
          "-",
        ]],
      },
    ],
  },
  {
    id: "std-g12-01",
    name: "Akhsanta Halmark Ali Zulkarnaen",
    email: "akhsanta@student.demo",
    parentEmail: "marmerakhsan@gmail.com",
    nis: "2302001",
    nisn: "0093530607",
    gradeLabel: "Grade 12",
    template: "grade12",
    major: "science",
    program: "SMA Internasional - Online",
    school: "Alta Global School",
    campusGroup: "SMP SMA",
    academicYears: ["2025/2026", "2024/2025", "2023/2024"],
    summary: [
      { label: "Email", value: "akhsanta.student@altaglobalsch.com / marmerakhsan@gmail.com" },
      { label: "NIS", value: "2302001" },
      { label: "NISN", value: "0093530607" },
      { label: "Grade", value: "12" },
      { label: "Major", value: "Science" },
      { label: "Program", value: "SMA Internasional - Online" },
    ],
    metrics: [
      { label: "Current Average", value: "93.9", tone: "positive" },
      { label: "Attendance", value: "41%", tone: "critical" },
      { label: "Applications Active", value: "4" },
      { label: "Scholarship Status", value: "1 Awarded", tone: "positive" },
    ],
    academicRecord: {
      title: "Academic Record",
      description: "This table shows the student's academic record by semester, with subject columns adjusted to the selected major.",
      columns: ["Semester", "Academic Year", "Religion", "Civics", "Indonesian", "Mathematics", "History", "English", "Art & Culture", "Sports", "Craft & Entrepreneurship", "Computer Science", "Science", "Social Science", "Local Language", "Arabic", "Economics", "Geography", "Sociology", "Biology", "Chemistry", "Physics", "Life Skills Project", "Average Score"],
      rows: [
        ["1", "2023/2024", "86", "84", "88", "92", "87", "88", "89", "86", "85", "90", "-", "-", "83", "-", "-", "-", "-", "93", "92", "91", "94", "89.1"],
        ["2", "2023/2024", "87", "85", "89", "93", "88", "89", "90", "87", "86", "91", "-", "-", "84", "-", "-", "-", "-", "94", "93", "92", "95", "90.0"],
        ["3", "2024/2025", "88", "86", "90", "94", "89", "90", "91", "88", "87", "92", "-", "-", "85", "-", "-", "-", "-", "95", "94", "93", "96", "92.08"],
        ["4", "2024/2025", "89", "87", "91", "94.5", "89.5", "90.5", "91.5", "88.5", "87.5", "92.5", "-", "-", "85.5", "-", "-", "-", "-", "95.5", "94.5", "93.5", "96.5", "92.7"],
        ["5", "2025/2026", "90", "88", "92", "95", "90", "91", "92", "89", "88", "93", "-", "-", "86", "-", "-", "-", "-", "96", "95", "94", "97", "93.88"],
        ["6", "2025/2026", "91", "89", "93", "96", "91", "92", "93", "90", "89", "94", "-", "-", "87", "-", "-", "-", "-", "97", "96", "95", "98", "94.4"],
      ],
    },
    attendance: {
      metrics: [
        { label: "Total Sessions", value: "294" },
        { label: "Hadir", value: "120", tone: "positive" },
        { label: "Izin", value: "61", tone: "warning" },
        { label: "Alfa", value: "96", tone: "critical" },
      ],
      table: {
        title: "Attendance Report",
        columns: ["Date", "Class", "Joined", "Start", "End", "Status", "Type"],
        rows: buildAttendanceRows([
          ["May 29, 2026", "PRO-12 [Online]", "-", "08:40", "09:40", "Alfa", "MT"],
          ["May 28, 2026", "ECO-12 [TA Online]", "08:34", "08:40", "09:40", "Hadir", "TA"],
          ["May 26, 2026", "ENG-12 [Hybrid]", "-", "07:30", "08:30", "Izin", "MT"],
          ["May 24, 2026", "BIO-12 [Hybrid]", "-", "10:00", "11:00", "Alfa", "MT"],
          ["May 22, 2026", "CHE-12 [Lab]", "11:03", "11:00", "12:00", "Hadir", "Lab"],
          ["May 20, 2026", "PHY-12 [Hybrid]", "-", "09:40", "10:40", "Sakit", "TA"],
          ["May 18, 2026", "MTH-12 [Hybrid]", "-", "07:30", "08:30", "Alfa", "MT"],
          ["May 15, 2026", "IND-12 [Online]", "09:41", "09:40", "10:40", "Terlambat", "TA"],
          ["May 13, 2026", "CIV-12 [Online]", "-", "12:00", "13:00", "Izin", "MT"],
          ["May 10, 2026", "HIS-12 [Online]", "-", "08:40", "09:40", "Alfa", "TA"],
          ["May 7, 2026", "ENG-12 [Hybrid]", "07:29", "07:30", "08:30", "Hadir", "MT"],
          ["May 4, 2026", "BIO-12 [Lab]", "-", "10:00", "11:00", "Alfa", "Lab"],
        ]),
      },
    },
    studentStatus: [
      { label: "Academic", value: "Green Flag B", tone: "blue" },
      { label: "Portfolio", value: "Green Flag B", tone: "blue" },
      { label: "Behaviour Conduct", value: "Green Flag A", tone: "green" },
      { label: "Well Being", value: "Green Flag B", tone: "blue" },
      { label: "Study Abroad", value: "Green Flag A", tone: "green" },
      { label: "Overall", value: "Green Flag B", tone: "blue" },
    ],
    categoryNote: "Issue / Important Notes",
    issueNote: "Applications in progress for Russian Government School, Open Doors, HKUST, CityUHK, EduHK, and Pohang. Attendance is the main operational risk despite strong academic results.",
    goalSettings: [
      {
        academicYear: "2025/2026",
        submissionDate: "Jul 25, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "Focus on application execution: finalize university documents, keep scholarship timelines organized, and use counselor feedback to strengthen each application package.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["95 - 99", "90 - 94", "95 - 99", "95 - 99", "95 - 99", "6.5", "6.5", "6.0", "6.5", "6.5", "701 - 800", "601 - 700"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Finalize CV for applications", "Complete essay review cycle", "Prepare scholarship interview notes", "Essay writing, leadership framing, application documentation, and interview readiness"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Mechanical Engineering", "Electrical Engineering", "Physics", "Hong Kong, Australia, South Korea, Russia"]],
        },
      },
      {
        academicYear: "2025/2026",
        submissionDate: "Sep 18, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "The direction is now less about discovery and more about execution quality: final document checks, scholarship sequencing, and managing attendance so it does not undermine strong applications.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["95 - 99", "90 - 94", "95 - 99", "95 - 99", "95 - 99", "6.5", "6.5", "6.0", "6.5", "6.5", "751 - 800", "651 - 700"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Scholarship document completion", "Interview preparation", "LoA evidence filing", "Cleaner documentation, stronger scholarship narrative, and faster operational follow-up"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Mechanical Engineering", "Electrical Engineering", "Applied Physics", "Hong Kong, Australia, South Korea, Russia"]],
        },
      },
      {
        academicYear: "2024/2025",
        submissionDate: "Jul 30, 2024",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "Use Grade 11 to confirm university list, increase standardized test readiness, and strengthen competition or leadership evidence before final-year applications.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "90 - 94", "90 - 94", "90 - 94", "90 - 94", "6.0", "651 - 700", "551 - 600"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Join one higher-level science competition", "Draft CV", "Start university shortlist", "Earlier preparation for applications, tests, and scholarship planning"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Mechanical Engineering", "Physics", "Data Science", "Hong Kong, Australia, Singapore"]],
        },
      },
    ],
    importantLinks: [
      {
        semester: "1",
        links: {
          midTerm: [{ label: "CV", href: "https://example.com/cv-akhsanta", helper: "Latest reviewed version" }],
          finalTerm: [{ label: "Essay", href: "https://example.com/essay-akhsanta", helper: "Shared draft folder" }],
          learningPlan: [{ label: "Learning Plan", href: "https://example.com/lp-akhsanta", helper: "Current counselor plan" }],
        },
      },
      {
        semester: "2",
        links: {
          flaggingStatus: [{ label: "LoA Folder", href: "https://example.com/loa-akhsanta", helper: "Offer letters and evidence" }],
          missingAssignment: [
            { label: "Missing Assignment - Physics Lab", href: "https://example.com/akhsanta-missing-physics", helper: "Teacher follow-up for lab report" },
            { label: "Missing Assignment - Economics Reflection", href: "https://example.com/akhsanta-missing-econ", helper: "Pending resubmission with counselor note" },
          ],
        },
      },
    ],
    achievements: {
      title: "Achievements",
      columns: ["Event's Name", "Organizer", "Event Type", "Team or Individual", "Level", "Achievement", "Brief Desc of the Achievement", "Start Date Event", "End Date Event"],
      rows: [[
        "KESAN Olimpiade Fisika SMA Puskanas 2024",
        "PUSKANAS",
        "Competition",
        "Individual",
        "National",
        "Gold Medal",
        "Competed in the national physics olympiad round and secured a gold medal through high problem-solving accuracy and strong timing in the final stage.",
        "Nov 22, 2024",
        "Nov 24, 2024",
      ], [
        "ASEAN STEM Video Challenge 2025",
        "ASEAN Youth STEM Network",
        "Competition",
        "Team",
        "International",
        "Finalist",
        "Co-produced a short engineering explainer video and led the technical content section for the regional submission round.",
        "Aug 18, 2025",
        "Aug 30, 2025",
      ], [
        "Mechanical Design Sprint 2026",
        "Future Engineers Indonesia",
        "Competition",
        "Individual",
        "National",
        "Top 10",
        "Submitted a rapid concept design for an accessible mobility device and received recognition for design clarity and feasibility.",
        "Feb 6, 2026",
        "Feb 8, 2026",
      ]],
    },
    inboundIssues: {
      title: "Inbound Issue / Hotline",
      columns: ["Level", "Date", "Category", "Type of Tickets", "Chat", "Tanggapan CX", "Status"],
      rows: [
        ["Grade 12", "May 18, 2026", "Student Affairs", "Request", "Parent and student were reminded to complete yearbook submission.", "CX logged confirmation and shared the reminder outcome.", "Closed"],
        ["Grade 12", "May 10, 2026", "Attendance Risk", "Complaints", "Parent raised concern about attendance risk affecting application readiness.", "CX escalated concern to counselor and homeroom for follow-up.", "On Going"],
        ["Grade 12", "Apr 24, 2026", "Documents", "Request", "Student requested confirmation that official score reports were already complete.", "Counselor confirmed which reports were already filed.", "Resolved"],
        ["Grade 12", "Mar 29, 2026", "Scholarship Follow-up", "Complaints", "Family wanted clearer scholarship deadline reminders across multiple applications.", "CX aligned timeline reminder with counselor review.", "Closed"],
        ["Grade 12", "Feb 16, 2026", "Admissions", "Request", "Question about LoA status differences across institutions.", "Advisor clarified conditional versus confirmed offer status.", "Resolved"],
        ["Grade 12", "Jan 22, 2026", "Documents", "Request", "Student asked whether one scholarship form still needed a translated supporting file.", "CX confirmed the missing supporting document requirement.", "Resolved"],
        ["Grade 12", "Dec 18, 2025", "Attendance Risk", "Complaints", "Parent wanted earlier notice when attendance dipped again during application season.", "CX documented concern and aligned follow-up with homeroom.", "Closed"],
      ],
    },
    nps: {
      title: "NPS",
      columns: ["Date", "Score", "Result", "Responses"],
      rows: [
        ["May 3, 2026", "8", "Passive", "Application tracking is useful, but reminders need to be stronger."],
        ["Apr 3, 2026", "7", "Passive", "The document view helps, though attendance follow-up still feels stressful."],
        ["Mar 7, 2026", "8", "Passive", "The application status summary is clear and practical."],
        ["Feb 14, 2026", "6", "Detractor", "Scholarship updates felt slower than expected."],
        ["Nov 3, 2025", "10", "Promoter", "Advisor support is fast and concrete during application season."],
      ],
    },
    gradeSection: {
      title: "Study Abroad Preparation",
      description: "Grade 12 prep brings application status, testing, document readiness, scholarships, and offer tracking into one operational view.",
      columns: ["Status", "SA Prep Status", "Preparation Status", "Language Test", "IELTS Score", "Standardized Test", "Official Standardized Score", "Notes", "Update"],
      rows: [[
        "Active",
        "All Good",
        "Completed",
        "IELTS",
        "6.5",
        "SAT",
        "SAT 1450",
        "Main operational risk remains attendance, while application paperwork and scholarship follow-up are active across several destinations.",
        "28 Apr 2026: Marked update to revisit self-funded options and double-check scholarship deadlines.\n27 Apr 2026: Final decision around Russian Government Scholarship was still pending while LoA and acceptance documents were being collected.\n07 Apr 2026: Planned re-check for PolyU self-funded path and remaining acceptance requirements.",
      ]],
    },
    gradeSectionSupplementary: [
      {
        title: "Study Abroad Preparation - Documents",
        columns: ["Official IELTS Score", "Official Standardized Score", "CV", "Essay", "Learning Plan"],
        rows: [[
          "British Council TRF|https://example.com/akhsanta-ielts-score",
          "Official SAT Report|https://example.com/akhsanta-sat-report",
          "CV - Latest Version|https://example.com/cv-akhsanta",
          "Essay Folder|https://example.com/essay-akhsanta",
          "Learning Plan|https://example.com/lp-akhsanta",
        ]],
      },
      {
        title: "Study Abroad Preparation - University Progress",
        columns: ["Major Preferences", "Uni Application", "Progress", "Accepted Uni"],
        rows: [[
          "Mechanical Engineering",
          "PolyUHK\nCityUHK\nANU Chancellor's Scholarship\nMonash",
          "Accepted\nVerification\nAccepted\nAccepted",
          "PolyUHK\nANU Chancellor's Scholarship\nMonash (Conditional Offer)",
        ]],
      },
      {
        title: "Study Abroad Preparation - Scholarship Progress",
        columns: ["Applied Scholarship", "Progress", "Scholarship Received"],
        rows: [[
          "Russian House\nOpen Doors\nASEAN NTU\nAlberta Scholarship\nTurkey Burslari\nBeasiswa Garuda\nRomanian Government Scholarship\nHydar Aliyev International Education Grant Program",
          "Accepted (First Stage)\nRejected\nVerification\nVerification\nVerification\nOn Going\nOn Going\nOn Going",
          "Russian House (Accepted, fully funded)",
        ]],
      },
      {
        title: "Study Abroad Preparation - Next Plan",
        columns: ["Next Plan"],
        rows: [[
          "Finalize LoA and acceptance document filing.\nConfirm scholarship follow-up deadlines for each active pathway.\nPush attendance recovery plan so operational risk does not overshadow application readiness.",
        ]],
      },
      {
        title: "Study Abroad Preparation - LoA",
        columns: ["LoA"],
        rows: [[
          "PolyUHK Offer Letter|https://example.com/akhsanta-loa-polyuhk\nMonash Conditional Offer|https://example.com/akhsanta-loa-monash\nRussian House Acceptance|https://example.com/akhsanta-loa-russian-house",
        ]],
      },
    ],
  },
  {
    id: "std-g12-02",
    name: "Mireya Nathania Soewarno",
    email: "mireya@student.demo",
    parentEmail: "mireya.parent@demo.mail",
    nis: "2302019",
    nisn: "0093530688",
    gradeLabel: "Grade 12",
    template: "grade12",
    major: "social_science",
    program: "SMA International - Hybrid",
    school: "Alta Global School",
    campusGroup: "SMA",
    academicYears: ["2025/2026", "2024/2025", "2023/2024"],
    summary: [
      { label: "Email", value: "mireya@student.demo / mireya.parent@demo.mail" },
      { label: "NIS", value: "2302019" },
      { label: "NISN", value: "0093530688" },
      { label: "Grade", value: "12" },
      { label: "Major", value: "Social Science" },
      { label: "Program", value: "SMA International - Hybrid" },
    ],
    metrics: [
      { label: "Current Average", value: "89.7" },
      { label: "Attendance", value: "93%", tone: "positive" },
      { label: "Applications Active", value: "3" },
      { label: "Scholarship Status", value: "Under Review", tone: "warning" },
    ],
    academicRecord: {
      title: "Academic Record",
      description: "Second Grade 12 profile for admin testing with a more balanced academic and admissions picture.",
      columns: ["Semester", "Academic Year", "Religion", "Civics", "Indonesian", "Mathematics", "History", "English", "Art & Culture", "Sports", "Craft & Entrepreneurship", "Computer Science", "Science", "Social Science", "Local Language", "Arabic", "Economics", "Geography", "Sociology", "Biology", "Chemistry", "Physics", "Life Skills Project", "Average Score"],
      rows: [
        ["1", "2023/2024", "85", "86", "90", "88", "87", "91", "89", "88", "87", "86", "-", "-", "84", "-", "90", "89", "88", "-", "-", "-", "91", "87.4"],
        ["2", "2023/2024", "86", "87", "91", "89", "88", "92", "90", "89", "88", "87", "-", "-", "85", "-", "91", "90", "89", "-", "-", "-", "92", "88.3"],
        ["3", "2024/2025", "87", "88", "92", "90", "89", "93", "91", "90", "89", "88", "-", "-", "86", "-", "92", "91", "90", "-", "-", "-", "93", "89.2"],
        ["4", "2024/2025", "87.5", "88.5", "92.5", "90.5", "89.5", "93.5", "91.5", "90.5", "89.5", "88.5", "-", "-", "86.5", "-", "92.5", "91.5", "90.5", "-", "-", "-", "93.5", "89.7"],
        ["5", "2025/2026", "88", "89", "93", "91", "90", "94", "92", "91", "90", "89", "-", "-", "87", "-", "93", "92", "91", "-", "-", "-", "94", "90.2"],
        ["6", "2025/2026", "89", "90", "94", "92", "91", "95", "93", "92", "91", "90", "-", "-", "88", "-", "94", "93", "92", "-", "-", "-", "95", "91.0"],
      ],
    },
    attendance: {
      metrics: [
        { label: "Total Sessions", value: "294" },
        { label: "Hadir", value: "273", tone: "positive" },
        { label: "Izin", value: "12", tone: "warning" },
        { label: "Alfa", value: "9", tone: "critical" },
      ],
      table: {
        title: "Attendance Report",
        columns: ["Date", "Class", "Joined", "Start", "End", "Status", "Type"],
        rows: buildAttendanceRows([
          ["May 29, 2026", "ENG-12 [Hybrid]", "07:28", "07:30", "08:30", "Hadir", "MT"],
          ["May 28, 2026", "MTH-12 [Hybrid]", "09:39", "09:40", "10:40", "Hadir", "TA"],
          ["May 26, 2026", "ECO-12 [Hybrid]", "11:58", "12:00", "13:00", "Hadir", "TA"],
          ["May 24, 2026", "GEO-12 [Hybrid]", "08:29", "08:30", "09:30", "Hadir", "MT"],
          ["May 22, 2026", "SOC-12 [Hybrid]", "10:00", "10:00", "11:00", "Hadir", "TA"],
          ["May 20, 2026", "ENG-12 [Workshop]", "07:31", "07:30", "08:30", "Terlambat", "Workshop"],
          ["May 18, 2026", "MTH-12 [Hybrid]", "-", "09:40", "10:40", "Izin", "TA"],
          ["May 15, 2026", "IND-12 [Hybrid]", "12:59", "13:00", "14:00", "Hadir", "MT"],
          ["May 13, 2026", "CIV-12 [Online]", "08:30", "08:30", "09:30", "Hadir", "Online"],
          ["May 10, 2026", "HIS-12 [Online]", "-", "10:00", "11:00", "Sakit", "Online"],
          ["May 7, 2026", "ENG-12 [Hybrid]", "07:30", "07:30", "08:30", "Hadir", "MT"],
          ["May 4, 2026", "ECO-12 [TA]", "-", "11:00", "12:00", "Alfa", "TA"],
        ]),
      },
    },
    studentStatus: [
      { label: "Academic", value: "Green Flag B", tone: "blue" },
      { label: "Portfolio", value: "Green Flag A", tone: "green" },
      { label: "Behaviour Conduct", value: "Green Flag A", tone: "green" },
      { label: "Well Being", value: "Green Flag B", tone: "blue" },
      { label: "Study Abroad", value: "Yellow Flag A", tone: "amber" },
      { label: "Overall", value: "Green Flag A", tone: "green" },
    ],
    categoryNote: "Issue / Important Notes",
    issueNote: "Mireya is operationally stable and close to application-ready. The main follow-up is scholarship documentation completeness across two target universities.",
    goalSettings: [
      {
        academicYear: "2025/2026",
        submissionDate: "Jul 27, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "Refine major-country fit, strengthen scholarship narratives, and gather complete financial and recommendation documents before final submission deadlines.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Economics", "Geography", "Sociology", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "95 - 99", "95 - 99", "90 - 94", "90 - 94", "7.0", "7.0", "7.0", "7.0", "7.0", "601 - 700", "601 - 700"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Complete personal statement", "Update activity list", "Finalize scholarship evidence folder", "Writing clarity, interview preparation, volunteering evidence, and leadership positioning"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Business", "Communication", "International Relations", "Australia, Singapore, UK, Canada"]],
        },
      },
      {
        academicYear: "2025/2026",
        submissionDate: "Sep 22, 2025",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "Keep the university direction steady, but improve the strength of scholarship-specific storytelling and supporting evidence before final submission windows close.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Economics", "Geography", "Sociology", "IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["90 - 94", "95 - 99", "95 - 99", "90 - 94", "90 - 94", "7.0", "7.0", "7.0", "7.0", "7.0", "651 - 700", "601 - 700"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Scholarship essay revision", "Reference follow-up", "Interview response prep", "Stronger narrative consistency, document completeness, and admissions readiness"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Business", "Communication", "International Relations", "Australia, Singapore, UK, Canada"]],
        },
      },
      {
        academicYear: "2024/2025",
        submissionDate: "Aug 1, 2024",
        parentDiscussion: "Yes, discussed with parents",
        majorDecision: "Yes, decided",
        explorationPlan: "Use Grade 11 to confirm country fit, test scholarship feasibility, and improve the profile through stronger leadership and clearer writing.",
        academicTargets: {
          title: "Academic & Test Targets",
          columns: ["Mathematics", "English", "Economics", "Geography", "Sociology", "IELTS Overall", "SAT Math", "SAT Reading & Writing"],
          rows: [["85 - 89", "90 - 94", "90 - 94", "85 - 89", "85 - 89", "6.5", "551 - 600", "551 - 600"]],
        },
        portfolioPlan: {
          title: "Portfolio & Activity Goals",
          columns: ["Portfolio Goal 1", "Portfolio Goal 2", "Portfolio Goal 3", "Portfolio Improvements"],
          rows: [["Activity list draft", "Essay brainstorming", "Scholarship search sheet", "Better self-positioning, early planning, and clearer long-term study narrative"]],
        },
        pathwayPlan: {
          title: "Pathway Interests",
          columns: ["Major Option 1", "Major Option 2", "Major Option 3", "Interested Country"],
          rows: [["Business", "Communication", "International Relations", "Australia, Singapore, UK"]],
        },
      },
    ],
    importantLinks: [
      {
        semester: "1",
        links: {
          midTerm: [{ label: "Personal Statement Draft", href: "https://example.com/mireya-ps", helper: "Counselor-reviewed draft v3" }],
          finalTerm: [{ label: "Activity List", href: "https://example.com/mireya-activity-list", helper: "Leadership and competition recap" }],
        },
      },
      {
        semester: "2",
        links: {
          missingAssignment: [
            { label: "Missing Assignment - Biology Case Study", href: "https://example.com/mireya-missing-bio", helper: "Awaiting final upload" },
            { label: "Missing Assignment - Math Practice Set", href: "https://example.com/mireya-missing-math", helper: "Teacher requested corrections before grading" },
          ],
          flaggingStatus: [
            { label: "University Tracker", href: "https://example.com/mireya-university-tracker", helper: "Submission status across target universities" },
            { label: "Scholarship Folder", href: "https://example.com/mireya-scholarship-folder", helper: "Financial aid forms and evidence" },
          ],
        },
      },
    ],
    achievements: {
      title: "Achievements",
      columns: ["Event's Name", "Organizer", "Event Type", "Team or Individual", "Level", "Achievement", "Brief Desc of the Achievement", "Start Date Event", "End Date Event"],
      rows: [[
        "National Young Founder Challenge 2026",
        "Startup Youth Indonesia",
        "Competition",
        "Team",
        "National",
        "Finalist",
        "Worked on the business pitch, market validation, and final presentation deck for a youth entrepreneurship challenge with national-level participants.",
        "Feb 15, 2026",
        "Feb 18, 2026",
      ], [
        "Youth Policy Forum 2025",
        "Civic Future Network",
        "Conference",
        "Individual",
        "National",
        "Speaker",
        "Presented student research on community engagement and represented the school in a policy-focused youth forum session.",
        "Nov 7, 2025",
        "Nov 9, 2025",
      ], [
        "Business Case League 2026",
        "Scholars Business Collective",
        "Competition",
        "Team",
        "Regional",
        "Best Presentation",
        "Helped structure the final deck and oral delivery for a business case challenge centered on social enterprise growth.",
        "Mar 21, 2026",
        "Mar 23, 2026",
      ]],
    },
    inboundIssues: {
      title: "Inbound Issue / Hotline",
      columns: ["Level", "Date", "Category", "Type of Tickets", "Chat", "Tanggapan CX", "Status"],
      rows: [
        ["Grade 12", "May 15, 2026", "Scholarship Docs", "Request", "Parent asked for checklist before final submission.", "CX shared latest scholarship checklist and expected next follow-up.", "On Going"],
        ["Grade 12", "May 2, 2026", "Scholarship Tracking", "Complaints", "Family requested clearer tracking for scholarship document completeness.", "CX escalated concern and logged counselor review timeline.", "On Going"],
        ["Grade 12", "Apr 19, 2026", "University Application", "Request", "Student asked for confirmation of submitted application stages.", "Counselor confirmed submitted and pending stages.", "Resolved"],
        ["Grade 12", "Mar 25, 2026", "Scholarship Narrative", "Complaints", "Parent wanted a more explicit follow-up plan on scholarship narrative revision.", "CX documented concern and assigned counselor follow-up.", "Closed"],
        ["Grade 12", "Feb 12, 2026", "Interview Prep", "Request", "Student requested practice support before upcoming interviews.", "Advisor shared mock interview plan and prep schedule.", "Resolved"],
        ["Grade 12", "Jan 29, 2026", "University Application", "Request", "Student asked if one university status still required counselor re-confirmation.", "Counselor rechecked the stage and shared the updated status note.", "Resolved"],
        ["Grade 12", "Dec 17, 2025", "Scholarship Tracking", "Complaints", "Family wanted earlier visibility into which scholarship documents were still incomplete.", "CX logged concern and aligned the next review reminder with counselor notes.", "Closed"],
      ],
    },
    nps: {
      title: "NPS",
      columns: ["Date", "Score", "Result", "Responses"],
      rows: [
        ["May 6, 2026", "9", "Promoter", "Application planning feels organized and easy to follow."],
        ["Apr 6, 2026", "8", "Passive", "The scholarship process is clearer, but some follow-up still feels manual."],
        ["Mar 6, 2026", "9", "Promoter", "The document checklist makes the process much less stressful."],
        ["Feb 9, 2026", "7", "Passive", "Strong support overall, though progress updates could arrive faster."],
        ["Jan 11, 2026", "8", "Passive", "The planning feels practical and keeps priorities visible."],
      ],
    },
    gradeSection: {
      title: "Study Abroad Preparation",
      description: "Grade 12 prep brings application status, testing, document readiness, scholarships, and offer tracking into one operational view.",
      columns: ["Status", "SA Prep Status", "Preparation Status", "Language Test", "IELTS Score", "Standardized Test", "Official Standardized Score", "Notes", "Update"],
      rows: [[
        "Active",
        "Application Ready",
        "In Review",
        "IELTS",
        "7.0",
        "SAT Optional",
        "SAT 1320",
        "Application materials are solid, with the main remaining focus on scholarship narrative quality and document completeness across priority universities.",
        "16 May 2026: Parent asked for a final scholarship document checklist.\n09 May 2026: Counselor reviewed personal statement and references before final university submission.\n02 May 2026: Confirmed target universities and aid priorities for the last application cycle.",
      ]],
    },
    gradeSectionSupplementary: [
      {
        title: "Study Abroad Preparation - Documents",
        columns: ["Official IELTS Score", "Official Standardized Score", "CV", "Essay", "Learning Plan"],
        rows: [[
          "IELTS Test Report Form|https://example.com/mireya-ielts-score",
          "SAT Student Score Report|https://example.com/mireya-sat-report",
          "CV - University Version|https://example.com/mireya-cv",
          "Personal Statement Draft|https://example.com/mireya-essay",
          "Counselor Learning Plan|https://example.com/mireya-learning-plan",
        ]],
      },
      {
        title: "Study Abroad Preparation - University Progress",
        columns: ["Major Preferences", "Uni Application", "Progress", "Accepted Uni"],
        rows: [[
          "Business, Communication, International Relations",
          "Monash\nUniversity of Queensland\nUNSW",
          "Submitted\nInterview Pending\nUnder Review",
          "Monash (conditional review stage)",
        ]],
      },
      {
        title: "Study Abroad Preparation - Scholarship Progress",
        columns: ["Applied Scholarship", "Progress", "Scholarship Received"],
        rows: [[
          "Monash Merit Scholarship\nUQ International Student Award\nPrivate Foundation Grant",
          "Under Review\nUnder Review\nDocument Completion",
          "-",
        ]],
      },
      {
        title: "Study Abroad Preparation - Next Plan",
        columns: ["Next Plan"],
        rows: [[
          "Finalize scholarship narrative and counselor references.\nSubmit remaining financial support documents.\nPrepare for any interview or clarification request from target universities.",
        ]],
      },
      {
        title: "Study Abroad Preparation - LoA",
        columns: ["LoA"],
        rows: [[
          "Monash Application Update|https://example.com/mireya-loa-monash\nUQ Application Status|https://example.com/mireya-loa-uq",
        ]],
      },
    ],
  },
];

export function getStudentById(id: string) {
  return STUDENTS.find((student) => student.id === id);
}

export function getStudentsByTemplate(template: TemplateKey) {
  return STUDENTS.filter((student) => student.template === template);
}

export function getDefaultStudentForTemplate(template: TemplateKey) {
  return getStudentsByTemplate(template)[0];
}

function tweakNumericToken(token: string, amount: number) {
  const parsed = Number(token);

  if (Number.isNaN(parsed)) {
    return token;
  }

  const next = Math.max(0, parsed + amount);
  return token.includes(".") ? next.toFixed(1) : String(Math.round(next));
}

function tweakValue(value: string, amount: number) {
  return value.replace(/\d+(?:\.\d+)?/, (match) => tweakNumericToken(match, amount));
}

function tweakTableRows(rows: string[][], amount: number) {
  return rows.map((row) => row.map((cell) => tweakValue(cell, amount)));
}

function filterAcademicRecordRows(student: StudentRecord, selectedYear: string) {
  const academicYearIndex = student.academicRecord.columns.indexOf("Academic Year");

  if (academicYearIndex === -1 || selectedYear === "all") {
    return student.academicRecord.rows;
  }

  return student.academicRecord.rows.filter((row) => row[academicYearIndex] === selectedYear);
}

function filterGoalSettings(student: StudentRecord, selectedYear: string) {
  const goalSettings = [...student.goalSettings].sort((left, right) => {
    const yearDiff = getAcademicYearStart(right.academicYear) - getAcademicYearStart(left.academicYear);

    if (yearDiff !== 0) {
      return yearDiff;
    }

    return new Date(right.submissionDate).getTime() - new Date(left.submissionDate).getTime();
  });

  if (selectedYear === "all") {
    return goalSettings;
  }

  return goalSettings.filter((submission) => submission.academicYear === selectedYear);
}

function getAcademicYearStart(value: string) {
  return Number(value.split("/")[0]);
}

function normalizeAcademicRecordRows(student: StudentRecord) {
  const semesterIndex = student.academicRecord.columns.indexOf("Semester");
  const academicYearIndex = student.academicRecord.columns.indexOf("Academic Year");

  if (semesterIndex === -1 || academicYearIndex === -1) {
    return student.academicRecord.rows;
  }

  const orderedAcademicYears = [...new Set(student.academicRecord.rows.map((row) => row[academicYearIndex]))].sort(
    (left, right) => getAcademicYearStart(left) - getAcademicYearStart(right),
  );

  const yearRowCounts = new Map<string, number>();

  return student.academicRecord.rows.map((row) => {
    const academicYear = row[academicYearIndex];
    const rowCountForYear = yearRowCounts.get(academicYear) ?? 0;
    const yearIndex = orderedAcademicYears.indexOf(academicYear);
    const derivedSemester = String(yearIndex * 2 + rowCountForYear + 1);

    yearRowCounts.set(academicYear, rowCountForYear + 1);

    return row.map((cell, index) => (index === semesterIndex ? derivedSemester : cell));
  });
}

export function getStudentRecordForYear(student: StudentRecord, selectedYear: string) {
  const primaryYear = student.academicYears[0];
  const normalizedAcademicRows = normalizeAcademicRecordRows(student);
  const studentWithNormalizedAcademicRows = {
    ...student,
    academicRecord: {
      ...student.academicRecord,
      rows: normalizedAcademicRows,
    },
    goalSettings: filterGoalSettings(student, selectedYear),
  };
  const filteredAcademicRows = filterAcademicRecordRows(studentWithNormalizedAcademicRows, selectedYear);

  if (selectedYear === "all") {
    return {
      ...studentWithNormalizedAcademicRows,
      academicRecord: {
        ...studentWithNormalizedAcademicRows.academicRecord,
        rows: filteredAcademicRows,
      },
    };
  }

  if (selectedYear === primaryYear) {
    return {
      ...studentWithNormalizedAcademicRows,
      academicRecord: {
        ...studentWithNormalizedAcademicRows.academicRecord,
        description: `${studentWithNormalizedAcademicRows.academicRecord.description} Showing values for ${selectedYear}.`,
        rows: filteredAcademicRows,
      },
    };
  }

  const amount = -1;

  return {
    ...studentWithNormalizedAcademicRows,
    metrics: student.metrics.map((metric, index) => ({
      ...metric,
      value: index === 1 && metric.value.includes("%") ? tweakValue(metric.value, amount) : tweakValue(metric.value, amount),
    })),
    academicRecord: {
      ...studentWithNormalizedAcademicRows.academicRecord,
      description: `${studentWithNormalizedAcademicRows.academicRecord.description} Showing values for ${selectedYear}.`,
      rows: filteredAcademicRows,
    },
    attendance: {
      metrics: student.attendance.metrics.map((metric) => ({
        ...metric,
        value: tweakValue(metric.value, amount),
      })),
      table: {
        ...student.attendance.table,
        rows: student.attendance.table.rows.map((row) => row.map((cell) => cell.replace(/2026|2025/g, (year) => String(Number(year) - 1)))),
      },
    },
    issueNote: `${student.issueNote} Historical view selected for ${selectedYear}.`,
    achievements: {
      ...student.achievements,
      rows: student.achievements.rows.map((row) => row.map((cell) => cell.replace(/2026|2025|2024/g, (year) => String(Number(year) - 1)))),
    },
    inboundIssues: {
      ...student.inboundIssues,
      rows: student.inboundIssues.rows.map((row) => row.map((cell) => cell.replace(/2026|2025|2024/g, (year) => String(Number(year) - 1)))),
    },
    nps: {
      ...student.nps,
      rows: student.nps.rows.map((row) => row.map((cell) => cell.replace(/2026|2025|2024/g, (year) => String(Number(year) - 1)))),
    },
    gradeSection: student.gradeSection
      ? {
        ...student.gradeSection,
        rows: tweakTableRows(student.gradeSection.rows, amount),
      }
      : undefined,
  };
}
