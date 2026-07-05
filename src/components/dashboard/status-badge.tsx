import { StatusItem } from "@/lib/types";

const toneMap: Record<NonNullable<StatusItem["tone"]>, string> = {
  green: "bg-[color:var(--brand-sky-soft)] text-[color:var(--brand-blue)] ring-[color:var(--brand-sky)]/25",
  blue: "bg-[color:var(--brand-ice)] text-[color:var(--brand-blue)] ring-[color:var(--brand-blue)]/18",
  amber: "bg-[#fff6df] text-[#8a5b00] ring-[#e0b44c]/30",
  rose: "bg-rose-50 text-rose-700 ring-rose-200",
};

const flagValueMap: Record<string, string> = {
  "Green Flag A": "bg-[#dff7e6] text-[#166534] ring-[#86efac]/60",
  "Green Flag B": "bg-[#edf9ef] text-[#2f6f43] ring-[#bbf7d0]/70",
  "Yellow Flag A": "bg-[#fff3c4] text-[#9a6700] ring-[#f6cf6b]/60",
  "Yellow Flag B": "bg-[#fff8df] text-[#ad7a00] ring-[#f4de95]/70",
  "Red Flag A": "bg-[#ffe0e0] text-[#b42318] ring-[#fda4af]/65",
  "Red Flag B": "bg-[#fff0f0] text-[#c2410c] ring-[#fdc4c4]/70",
  "Black Flag": "bg-[#1f2937] text-white ring-[#4b5563]/70",
};

export function StatusBadge({ label, value, tone = "blue" }: StatusItem) {
  const badgeClass = flagValueMap[value] ?? toneMap[tone];

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[color:var(--surface-soft)] p-4">
      <p className="text-sm font-medium text-[color:var(--brand-text-muted)]">{label}</p>
      <p className={`mt-3 inline-flex rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ${badgeClass}`}>
        {value}
      </p>
    </div>
  );
}
