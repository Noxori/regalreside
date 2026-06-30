import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Lock, ArrowLeft, ArrowRight, PartyPopper } from "lucide-react";
import { getProperty } from "@/data/properties";

type ApplySearch = { property?: string };

export const Route = createFileRoute("/apply")({
  validateSearch: (search: Record<string, unknown>): ApplySearch => ({
    property: typeof search.property === "string" ? search.property : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Rental Application | Regal Reside" },
      {
        name: "description",
        content:
          "Apply for your next home with Regal Reside. A secure, encrypted 4-step application — personal details, employment, references, and review.",
      },
      { property: "og:title", content: "Rental Application | Regal Reside" },
      { property: "og:description", content: "Secure, encrypted 4-step rental application." },
    ],
  }),
  component: Apply,
});

const steps = ["Personal Info", "Employment", "References", "Review"] as const;

const inputCls =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";
const labelCls = "mb-1.5 block text-sm font-medium text-foreground";

function Apply() {
  const { property: propertyId } = Route.useSearch();
  const property = propertyId ? getProperty(propertyId) : undefined;

  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", moveIn: "",
    employer: "", jobTitle: "", income: "", employmentLength: "",
    ref1Name: "", ref1Phone: "", ref2Name: "", ref2Phone: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  if (submitted) {
    return (
      <div className="container-lux flex min-h-[70vh] items-center justify-center py-16">
        <div className="max-w-md rounded-2xl border border-border bg-card p-10 text-center shadow-card">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
            <PartyPopper className="h-8 w-8" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-bold text-primary">Application submitted!</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Thank you, {form.firstName || "applicant"}. We've received your application
            {property ? ` for ${property.name}` : ""}. You can track your progress anytime.
          </p>
          <Link to="/status" className="mt-7 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            View Application Status
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="container-lux max-w-3xl py-12">
      <h1 className="font-heading text-3xl font-bold text-primary">Rental Application</h1>
      {property && (
        <p className="mt-2 text-muted-foreground">
          Applying for <span className="font-semibold text-foreground">{property.name}</span> · {property.city}
        </p>
      )}

      {/* Progress */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between text-xs font-medium text-muted-foreground">
          <span>Step {step + 1} of {steps.length}: {steps[step]}</span>
          <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="flex gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-gold" : "bg-border"}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={labelCls}>First name</label><input className={inputCls} value={form.firstName} onChange={set("firstName")} placeholder="Jane" /></div>
            <div><label className={labelCls}>Last name</label><input className={inputCls} value={form.lastName} onChange={set("lastName")} placeholder="Doe" /></div>
            <div><label className={labelCls}>Email</label><input type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="jane@email.com" /></div>
            <div><label className={labelCls}>Phone</label><input className={inputCls} value={form.phone} onChange={set("phone")} placeholder="(555) 123-4567" /></div>
            <div className="sm:col-span-2"><label className={labelCls}>Desired move-in date</label><input type="date" className={inputCls} value={form.moveIn} onChange={set("moveIn")} /></div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={labelCls}>Employer</label><input className={inputCls} value={form.employer} onChange={set("employer")} placeholder="Acme Co." /></div>
            <div><label className={labelCls}>Job title</label><input className={inputCls} value={form.jobTitle} onChange={set("jobTitle")} placeholder="Designer" /></div>
            <div><label className={labelCls}>Annual income</label><input className={inputCls} value={form.income} onChange={set("income")} placeholder="$120,000" /></div>
            <div><label className={labelCls}>Years employed</label><input className={inputCls} value={form.employmentLength} onChange={set("employmentLength")} placeholder="3 years" /></div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={labelCls}>Reference 1 — Name</label><input className={inputCls} value={form.ref1Name} onChange={set("ref1Name")} placeholder="Full name" /></div>
            <div><label className={labelCls}>Reference 1 — Phone</label><input className={inputCls} value={form.ref1Phone} onChange={set("ref1Phone")} placeholder="(555) 000-0000" /></div>
            <div><label className={labelCls}>Reference 2 — Name</label><input className={inputCls} value={form.ref2Name} onChange={set("ref2Name")} placeholder="Full name" /></div>
            <div><label className={labelCls}>Reference 2 — Phone</label><input className={inputCls} value={form.ref2Phone} onChange={set("ref2Phone")} placeholder="(555) 000-0000" /></div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-heading text-lg font-semibold text-primary">Review your details</h2>
            <ReviewGroup title="Personal" rows={[["Name", `${form.firstName} ${form.lastName}`], ["Email", form.email], ["Phone", form.phone], ["Move-in", form.moveIn]]} />
            <ReviewGroup title="Employment" rows={[["Employer", form.employer], ["Title", form.jobTitle], ["Income", form.income], ["Years", form.employmentLength]]} />
            <ReviewGroup title="References" rows={[["Reference 1", `${form.ref1Name} · ${form.ref1Phone}`], ["Reference 2", `${form.ref2Name} · ${form.ref2Phone}`]]} />
          </div>
        )}

        {/* Nav */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 rounded-md border border-input px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => setSubmitted(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-gold px-6 py-2.5 text-sm font-semibold text-gold-foreground transition-transform hover:scale-[1.02]"
            >
              Submit Application <Check className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5 text-primary" /> Your data is encrypted and secured with SSL.
      </p>
    </section>
  );
}

function ReviewGroup({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <h3 className="font-heading text-sm font-semibold text-gold">{title}</h3>
      <dl className="mt-2 space-y-1.5 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-right font-medium text-foreground">{v || "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
