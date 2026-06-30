import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  CreditCard,
  Wrench,
  FileText,
  Mic,
  Home,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const Route = createFileRoute("/portal")({
  head: () => ({
    meta: [
      { title: "Tenant Portal | Regal Reside" },
      {
        name: "description",
        content:
          "Your Regal Reside tenant dashboard — view your rent balance, submit maintenance requests, manage documents, and pay rent securely.",
      },
      { property: "og:title", content: "Tenant Portal | Regal Reside" },
      { property: "og:description", content: "Pay rent, submit requests, and manage your lease." },
    ],
  }),
  component: Portal,
});

const nav = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "pay", label: "Pay Rent", icon: CreditCard },
  { id: "request", label: "Submit Request", icon: Wrench },
  { id: "documents", label: "Documents", icon: FileText },
] as const;

function Portal() {
  const [active, setActive] = useState<(typeof nav)[number]["id"]>("dashboard");

  return (
    <section className="container-lux grid gap-8 py-10 lg:grid-cols-[16rem_1fr]">
      {/* Sidebar */}
      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground">EV</span>
            <div>
              <p className="font-heading text-sm font-semibold text-foreground">Eleanor Vance</p>
              <p className="text-xs text-muted-foreground">The Monroe · Unit 4B</p>
            </div>
          </div>
          <nav className="mt-4 space-y-1">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => setActive(n.id)}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active === n.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <n.icon className="h-4 w-4" /> {n.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 rounded-lg bg-secondary p-3.5">
            <p className="flex items-center gap-2 font-heading text-xs font-semibold text-primary">
              <Mic className="h-4 w-4 text-gold" /> Voice Assistant
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Ask about your lease or payments using the mic in the corner.</p>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div>
        {active === "dashboard" && <Dashboard />}
        {active === "pay" && <PayRent />}
        {active === "request" && <SubmitRequest />}
        {active === "documents" && <Documents />}
      </div>
    </section>
  );
}

function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-primary">Welcome back, Eleanor</h1>
      <div className="grid gap-5 sm:grid-cols-3">
        <Stat label="Current balance" value="$0.00" note="Paid through July" tone="good" />
        <Stat label="Next rent due" value="$4,200" note="Aug 1, 2026" tone="info" />
        <Stat label="Lease status" value="Active" note="Renews Apr 2027" tone="good" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h2 className="font-heading text-lg font-semibold text-primary">Open maintenance requests</h2>
        <ul className="mt-4 divide-y divide-border">
          <li className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-foreground">Kitchen faucet drip</p>
              <p className="text-xs text-muted-foreground">Submitted June 24 · Plumbing</p>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary">Scheduled</span>
          </li>
          <li className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-foreground">Replace hallway bulb</p>
              <p className="text-xs text-muted-foreground">Submitted June 20 · Electrical</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary"><CheckCircle2 className="h-3.5 w-3.5" /> Completed</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Stat({ label, value, note, tone }: { label: string; value: string; note: string; tone: "good" | "info" }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-2xl font-bold text-primary">{value}</p>
      <p className={`mt-1 text-xs ${tone === "good" ? "text-primary" : "text-muted-foreground"}`}>{note}</p>
    </div>
  );
}

function PayRent() {
  const [paid, setPaid] = useState(false);
  return (
    <div className="max-w-lg space-y-6">
      <h1 className="font-heading text-2xl font-bold text-primary">Pay Rent</h1>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        {paid ? (
          <div className="text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <p className="mt-3 font-heading text-lg font-semibold text-primary">Payment scheduled</p>
            <p className="mt-1 text-sm text-muted-foreground">A confirmation has been sent to your email.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
              <span className="text-sm text-muted-foreground">Amount due (Aug 1)</span>
              <span className="font-heading text-xl font-bold text-primary">$4,200.00</span>
            </div>
            <label className="mt-5 block text-sm font-medium text-foreground">Payment method</label>
            <select className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none">
              <option>Visa ending •••• 4242</option>
              <option>Bank account •••• 8810</option>
            </select>
            <button onClick={() => setPaid(true)} className="mt-5 w-full rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Pay $4,200.00
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function SubmitRequest() {
  const [sent, setSent] = useState(false);
  const inputCls = "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";
  return (
    <div className="max-w-lg space-y-6">
      <h1 className="font-heading text-2xl font-bold text-primary">Submit a Maintenance Request</h1>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        {sent ? (
          <div className="text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <p className="mt-3 font-heading text-lg font-semibold text-primary">Request submitted</p>
            <p className="mt-1 text-sm text-muted-foreground">Our team will reach out within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Category</label>
              <select className={inputCls}>
                <option>Plumbing</option><option>Electrical</option><option>HVAC</option><option>Appliance</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Describe the issue</label>
              <textarea rows={4} className={inputCls} placeholder="Tell us what's going on…" />
            </div>
            <p className="flex items-center gap-2 text-xs text-muted-foreground"><AlertCircle className="h-3.5 w-3.5 text-gold" /> For emergencies, call our 24/7 line: (203) 555-0182.</p>
            <button type="submit" className="w-full rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Submit Request</button>
          </form>
        )}
      </div>
    </div>
  );
}

function Documents() {
  const docs = ["Lease Agreement — The Monroe 4B.pdf", "Move-in Inspection Report.pdf", "Renter's Insurance Policy.pdf", "House Rules & Amenities Guide.pdf"];
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-primary">Documents</h1>
      <div className="rounded-2xl border border-border bg-card p-2 shadow-soft">
        <ul className="divide-y divide-border">
          {docs.map((d) => (
            <li key={d} className="flex items-center justify-between px-4 py-3.5">
              <span className="flex items-center gap-3 text-sm text-foreground"><FileText className="h-4 w-4 text-gold" /> {d}</span>
              <button className="text-sm font-semibold text-primary hover:text-gold">Download</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
