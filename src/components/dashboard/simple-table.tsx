import { TableSection } from "@/lib/types";

function renderCell(cell: string) {
  const lines = cell.split("\n").filter((line) => line.trim().length > 0);

  if (lines.length === 0) {
    return cell;
  }

  const hasLinkLikeContent = lines.some((line) => line.includes("http://") || line.includes("https://"));

  if (!hasLinkLikeContent) {
    return cell;
  }

  return (
    <div className="space-y-2">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        const separatorIndex = trimmed.indexOf("|");
        const hasLabeledLink = separatorIndex > 0 && /^https?:\/\//.test(trimmed.slice(separatorIndex + 1).trim());

        if (hasLabeledLink) {
          const label = trimmed.slice(0, separatorIndex).trim();
          const href = trimmed.slice(separatorIndex + 1).trim();

          return (
            <a
              key={`${label}-${index}`}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl border border-[var(--border)] bg-[color:var(--surface-soft)] px-3 py-2 text-sm font-medium text-[color:var(--brand-blue)] transition hover:bg-white hover:shadow-sm"
            >
              {label}
            </a>
          );
        }

        if (/^https?:\/\//.test(trimmed)) {
          return (
            <a
              key={`${trimmed}-${index}`}
              href={trimmed}
              target="_blank"
              rel="noreferrer"
              className="block break-all rounded-2xl border border-[var(--border)] bg-[color:var(--surface-soft)] px-3 py-2 text-sm font-medium text-[color:var(--brand-blue)] transition hover:bg-white hover:shadow-sm"
            >
              {trimmed}
            </a>
          );
        }

        return <div key={`${trimmed}-${index}`}>{trimmed}</div>;
      })}
    </div>
  );
}

export function SimpleTable({ title, description, columns, rows, compact, showHeader = true }: TableSection) {
  return (
    <div className="space-y-4">
      {showHeader ? (
        <div>
          <h3 className="text-lg font-semibold text-[color:var(--brand-navy)]">{title}</h3>
          {description ? <p className="mt-1 text-sm text-[color:var(--brand-text-muted)]">{description}</p> : null}
        </div>
      ) : null}
      <div className="overflow-hidden rounded-[1.5rem] border border-[var(--border)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left">
            <thead className="bg-[color:var(--brand-navy)] text-xs text-white sm:text-sm">
              <tr>
                {columns.map((column) => (
                  <th key={column} className="px-4 py-3 font-semibold leading-tight">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={`${title}-${rowIndex}`} className="border-t border-[var(--border)] bg-white align-top even:bg-[color:var(--surface-soft)]">
                  {row.map((cell, cellIndex) => (
                    <td key={`${title}-${rowIndex}-${cellIndex}`} className={`px-4 whitespace-pre-line leading-6 text-[color:var(--brand-text-muted)] ${compact ? "py-2.5 text-sm" : "py-3 text-sm"}`}>
                      {renderCell(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
