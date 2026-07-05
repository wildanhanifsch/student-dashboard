"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { StudentRecord, TemplateKey } from "@/lib/types";

type FilterPanelProps = {
  role: "admin" | "student";
  currentTemplate: TemplateKey;
  activeStudentId: string;
  templateStudents: StudentRecord[];
  academicYears: string[];
  selectedYear: string;
};

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`h-4 w-4 text-[color:var(--brand-blue)] transition ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 7.5 10 12.5 15 7.5" />
    </svg>
  );
}

function useOutsideClose<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) {
        onClose();
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  return ref;
}

function DropdownField({
  label,
  value,
  options,
  open,
  onToggle,
  onSelect,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  open: boolean;
  onToggle: () => void;
  onSelect: (value: string) => void;
}) {
  const ref = useOutsideClose<HTMLDivElement>(open, onToggle);

  return (
    <div ref={ref} className="relative min-w-0 space-y-1 text-sm">
      <span className="font-medium text-[color:var(--brand-blue)]">{label}</span>
      <button
        type="button"
        onClick={onToggle}
        className="flex h-14 w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-white px-5 text-left text-base text-[color:var(--brand-navy)] shadow-sm transition hover:border-[color:var(--brand-sky)] focus:border-[color:var(--brand-sky)] focus:outline-none"
      >
        <span className="truncate pr-4">{value}</span>
        <ChevronIcon open={open} />
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-[calc(100%+0.55rem)] z-20 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[0_18px_42px_rgba(3,31,40,0.14)]">
          <div className="max-h-72 overflow-y-auto py-2">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onSelect(option.value)}
                className={`flex w-full items-center px-5 py-3 text-left text-base transition ${
                  option.label === value
                    ? "bg-[color:var(--brand-blue)] text-white"
                    : "text-[color:var(--brand-navy)] hover:bg-[color:var(--surface-soft)]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function formatAcademicYearLabel(selectedYear: string) {
  return selectedYear === "all" ? "All academic years" : selectedYear;
}

export function FilterPanel({ role, currentTemplate, activeStudentId, templateStudents, academicYears, selectedYear }: FilterPanelProps) {
  const router = useRouter();
  const [studentId, setStudentId] = useState(activeStudentId);
  const [year, setYear] = useState(selectedYear);
  const [openMenu, setOpenMenu] = useState<null | "student" | "year">(null);

  const studentOptions = useMemo(
    () => templateStudents.map((student) => ({ value: student.id, label: student.name })),
    [templateStudents],
  );

  const yearOptions = useMemo(
    () => [{ value: "all", label: "All academic years" }, ...academicYears.map((value) => ({ value, label: value }))],
    [academicYears],
  );

  const selectedStudentLabel = studentOptions.find((option) => option.value === studentId)?.label ?? templateStudents[0]?.name ?? "";
  const selectedYearLabel = formatAcademicYearLabel(year);

  function applyFilters() {
    const params = new URLSearchParams({ template: currentTemplate, year });

    if (role === "admin") {
      params.set("student", studentId);
    } else {
      params.set("student", activeStudentId);
    }

    router.push(`/dashboard?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-4 rounded-[1.5rem] bg-[color:var(--surface-soft)] p-4">
      {role === "admin" ? (
        <div className="grid gap-3 md:items-end md:grid-cols-[minmax(0,1.8fr)_minmax(0,1.05fr)_168px]">
          <DropdownField
            label="Student"
            value={selectedStudentLabel}
            options={studentOptions}
            open={openMenu === "student"}
            onToggle={() => setOpenMenu((current) => (current === "student" ? null : "student"))}
            onSelect={(value) => {
              setStudentId(value);
              setOpenMenu(null);
            }}
          />
          <DropdownField
            label="Academic Year"
            value={selectedYearLabel}
            options={yearOptions}
            open={openMenu === "year"}
            onToggle={() => setOpenMenu((current) => (current === "year" ? null : "year"))}
            onSelect={(value) => {
              setYear(value);
              setOpenMenu(null);
            }}
          />
          <button
            type="button"
            onClick={applyFilters}
            className="h-14 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm font-semibold text-[color:var(--brand-blue)] shadow-sm transition hover:bg-[color:var(--surface-muted)]"
          >
            Apply
          </button>
        </div>
      ) : (
        <div className="grid gap-3 md:items-end md:grid-cols-[minmax(0,1fr)_168px]">
          <DropdownField
            label="Academic Year"
            value={selectedYearLabel}
            options={yearOptions}
            open={openMenu === "year"}
            onToggle={() => setOpenMenu((current) => (current === "year" ? null : "year"))}
            onSelect={(value) => {
              setYear(value);
              setOpenMenu(null);
            }}
          />
          <button
            type="button"
            onClick={applyFilters}
            className="h-14 rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm font-semibold text-[color:var(--brand-blue)] shadow-sm transition hover:bg-[color:var(--surface-muted)]"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}
