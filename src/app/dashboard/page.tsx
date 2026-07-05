import { redirect } from "next/navigation";

type DashboardIndexPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function toSingle(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function DashboardIndexPage({ searchParams }: DashboardIndexPageProps) {
  const params = await searchParams;
  const query = new URLSearchParams();

  const template = toSingle(params.template);
  const student = toSingle(params.student);
  const year = toSingle(params.year);

  if (template) query.set("template", template);
  if (student) query.set("student", student);
  if (year) query.set("year", year);

  const suffix = query.toString() ? `?${query.toString()}` : "";
  redirect(`/dashboard/overview${suffix}`);
}
