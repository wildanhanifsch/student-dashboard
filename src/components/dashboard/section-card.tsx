import { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function SectionCard({ title, description, children, className }: SectionCardProps) {
  return (
    <section className={`rounded-[1.75rem] border border-[var(--border)] bg-[color:var(--surface)] p-5 shadow-[0_16px_40px_rgba(3,31,40,0.06)] sm:p-6 ${className ?? ""}`}>
      <div className="mb-5 flex flex-col gap-1.5">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl tracking-tight text-[color:var(--brand-navy)]">{title}</h2>
        {description ? <p className="max-w-4xl text-sm leading-6 text-[color:var(--brand-text-muted)]">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
