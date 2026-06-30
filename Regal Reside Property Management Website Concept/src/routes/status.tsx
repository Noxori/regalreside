import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clock, FileSignature, CreditCard, KeyRound } from "lucide-react";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Application Status | Regal Reside" },
      {
        name: "description",
        content:
          "Track your rental application status with Regal Reside — from received to approved — and view your next steps.",
      },
      { property: "og:title", content: "Application Status | Regal Reside" },
      { property: "og:description", content: "Track your rental application and next steps." },
    ],
  }),
  component: Status,
});

const timeline = [
  { label: "Application Received", desc: "We've got your application.", done: true },
  { label: "Under Review", desc: "Our team is verifying your details.", done: true, current: true },
  { label: "Background & Credit", desc: "Screening in progress.", done: false },
  { label: "Approved", desc: "Welcome home!", done: false },
];

const nextSteps = [
  { icon: FileSignature, label: "Sign your lease", note: "Once approved, e-sign in the portal." },
  { icon: CreditCard, label: "Pay your deposit", note: "Secure your move-in date." },
  { icon: KeyRound, label: "Collect your keys", note: "Schedule your move-in walkthrough." },
];

function Status() {
  return (
    <>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="container-lux py-14">
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">Application Status</h1>
          <p className="mt-2 text-white/80">Application #BE-2026-0482 · The Monroe Residence</p>
        </div>
      </section>

      <section className="container-lux grid gap-10 py-12 lg:grid-cols-3">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <h2 className="font-heading text-xl font-bold text-primary">Progress tracker</h2>
          <ol className="mt-8 space-y-0">
            {timeline.map((t, i) => (
              <li key={t.label} className="relative flex gap-5 pb-8 last:pb-0">
                {i < timeline.length - 1 && (
                  <span className={`absolute left-[1.15rem] top-9 h-full w-0.5 ${t.done ? "bg-gold" : "bg-border"}`} />
                )}
                <span
                  className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                    t.done
                      ? "border-gold bg-gold text-gold-foreground"
                      : t.current
                        ? "border-gold bg-card text-gold"
                        : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  {t.done ? <Check className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                </span>
                <div className="pt-1">
                  <p className={`font-heading text-sm font-semibold ${t.current ? "text-gold" : "text-foreground"}`}>
                    {t.label} {t.current && <span className="ml-1 rounded-full bg-secondary px-2 py-0.5 text-[0.65rem] font-medium text-primary">In progress</span>}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Next steps */}
        <aside>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-heading text-lg font-bold text-primary">Your next steps</h2>
            <ul className="mt-5 space-y-4">
              {nextSteps.map((s) => (
                <li key={s.label} className="flex gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-foreground">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/portal" className="mt-6 block rounded-md bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Go to Tenant Portal
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
