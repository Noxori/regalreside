import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Regal Reside" },
      {
        name: "description",
        content:
          "Get in touch with Regal Reside. Call, email, or visit our Greenwich office — our team responds within one business day.",
      },
      { property: "og:title", content: "Contact | Regal Reside" },
      { property: "og:description", content: "Reach our team by phone, email, or at our Greenwich office." },
    ],
  }),
  component: Contact,
});

const inputCls =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="container-lux py-14">
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">Contact Us</h1>
          <p className="mt-2 max-w-xl text-white/80">
            Questions about a listing or your lease? We're here and we'll reply within one business day.
          </p>
        </div>
      </section>

      <section className="container-lux grid gap-10 py-12 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-14 w-14 text-primary" />
              <h2 className="mt-4 font-heading text-xl font-bold text-primary">Message sent!</h2>
              <p className="mt-2 text-sm text-muted-foreground">Thank you for reaching out. We'll be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label className="mb-1.5 block text-sm font-medium text-foreground">Name</label><input className={inputCls} placeholder="Jane Doe" required /></div>
                <div><label className="mb-1.5 block text-sm font-medium text-foreground">Phone</label><input className={inputCls} placeholder="(555) 123-4567" /></div>
              </div>
              <div><label className="mb-1.5 block text-sm font-medium text-foreground">Email</label><input type="email" className={inputCls} placeholder="jane@email.com" required /></div>
              <div><label className="mb-1.5 block text-sm font-medium text-foreground">Message</label><textarea rows={5} className={inputCls} placeholder="How can we help?" required /></div>
              <button type="submit" className="w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info + map */}
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-1">
            <InfoRow icon={Phone} label="Phone" value="(203) 555-0182" />
            <InfoRow icon={Mail} label="Email" value="hello@regalreside.com" />
            <InfoRow icon={MapPin} label="Office" value="42 Harbor Way, Greenwich, CT 06830" />
          </div>
          <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
            <iframe
              title="Regal Reside office location"
              src="https://www.google.com/maps?q=Greenwich,CT&output=embed"
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof Phone; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-soft">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}
