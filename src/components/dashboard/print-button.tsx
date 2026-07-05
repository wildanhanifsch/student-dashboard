"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full bg-[color:var(--brand-navy)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--brand-blue)]"
    >
      Export PDF
    </button>
  );
}
