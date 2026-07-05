import { redirect } from "next/navigation";

import { LoginForm } from "@/components/auth/login-form";
import { getSession } from "@/lib/auth";

export default async function LoginPage() {
  const session = await getSession();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-dvh items-center bg-[radial-gradient(circle_at_top_left,_rgba(46,181,192,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(18,80,116,0.16),_transparent_26%),linear-gradient(135deg,#f4f7fb_0%,#edf4fb_45%,#f8fbfd_100%)] px-6 py-4 text-slate-900 lg:overflow-hidden lg:py-4">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="flex flex-col justify-between rounded-[2rem] border border-white/70 bg-[linear-gradient(150deg,#031f28_0%,#062c33_52%,#125074_100%)] px-8 py-7 text-white shadow-[0_30px_80px_rgba(3,31,40,0.22)] lg:px-10 lg:py-8">
          <div className="space-y-7">
            <div className="space-y-2">
              <div className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100">
                Alta Global School
              </div>
              <h1 className="font-[family-name:var(--font-heading)] mb-2 text-4xl leading-tight tracking-tight sm:text-[3.35rem] lg:text-[3.8rem]">
                Student progress, academic signals, and school support in one place.
              </h1>
              <p className="max-w-2xl text-base mb-4 leading-7 text-slate-200 sm:text-[1.05rem]">
                Sign in to review academic performance, attendance, student status, achievements, and grade-level milestones across the school journey.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
              <p className="text-sm text-slate-300">Academic view</p>
              <p className="mt-2 text-base font-semibold lg:text-[1.05rem]">Grades, attendance, and progress overview</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
              <p className="text-sm text-slate-300">Student support</p>
              <p className="mt-2 text-base font-semibold lg:text-[1.05rem]">Status notes, links, and milestone tracking</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
              <p className="text-sm text-slate-300">Access</p>
              <p className="mt-2 text-base font-semibold lg:text-[1.05rem]">Secure sign-in for students and admins</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 self-center">
          <LoginForm />
          <div className="rounded-[2rem] border border-[var(--border)] bg-[color:var(--surface)]/92 p-5 shadow-[0_25px_80px_rgba(3,31,40,0.08)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]">Access guidance</p>
            <div className="mt-3 space-y-2 text-sm leading-6 text-[color:var(--brand-text-muted)]">
              <p>Use your registered school email address and password to continue.</p>
              <p>If you need help accessing your account, please contact the school operations or system administrator.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
