import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Wrench, FileText, Users } from "lucide-react";
import aboutImage from "@/assets/property-1.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Regal Reside" },
      {
        name: "description",
        content:
          "Regal Reside simplifies property management with transparency and care. Learn our story, mission, and the services that set us apart.",
      },
      { property: "og:title", content: "About | Regal Reside" },
      { property: "og:description", content: "Simplifying property management with transparency and care." },
      { property: "og:image", content: aboutImage },
      { name: "twitter:image", content: aboutImage },
    ],
  }),
  component: About,
});

const services = [
  { icon: ShieldCheck, title: "Tenant Screening", desc: "Thorough, fair, and fast — we match the right residents to the right homes." },
  { icon: Wrench, title: "Maintenance", desc: "24/7 coordinated repairs with trusted, vetted local professionals." },
  { icon: FileText, title: "Lease Management", desc: "Transparent terms, digital signing, and clear communication at every step." },
];

const team = [
  { initials: "AR", name: "Amara Reyes", role: "Founder & Principal" },
  { initials: "JC", name: "James Cole", role: "Head of Residences" },
  { initials: "NP", name: "Nadia Patel", role: "Resident Experience" },
];

function About() {
  return (
    <>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="container-lux py-16">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-gold">Our Story</p>
          <h1 className="mt-3 max-w-2xl font-heading text-3xl font-bold text-white sm:text-4xl text-balance">
            Property management, made personal.
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/80">
            Regal Reside began with a simple belief: renting a home should feel as considered as
            buying one. We pair the warmth of a dedicated team with the reliability of a seasoned
            operator — managing every detail so our residents can simply live well.
          </p>
        </div>
      </section>

      <section className="container-lux grid items-center gap-10 py-16 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl shadow-card">
          <img src={aboutImage} alt="A bright, welcoming living space" width={1024} height={768} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div>
          <h2 className="font-heading text-2xl font-bold text-primary">Our mission</h2>
          <p className="mt-4 text-lg font-medium text-foreground">
            “Simplifying property management with transparency.”
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            No hidden fees. No automated runaround. Just clear answers, beautiful homes, and a team
            that treats every resident like a guest. We measure our success in renewed leases and
            the relationships behind them.
          </p>
          <Link to="/listings" className="mt-7 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            Explore our homes
          </Link>
        </div>
      </section>

      <section className="bg-card">
        <div className="container-lux py-16">
          <h2 className="text-center font-heading text-2xl font-bold text-primary sm:text-3xl">What we do</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-xl border border-border bg-background p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-lux py-16">
        <div className="flex items-center gap-2 text-gold">
          <Users className="h-5 w-5" />
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.18em]">The Team</p>
        </div>
        <h2 className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl">People behind the keys</h2>
        <div className="mt-10 grid gap-7 sm:grid-cols-3">
          {team.map((m) => (
            <div key={m.name} className="rounded-xl border border-border bg-card p-7 text-center shadow-soft">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-primary-foreground">
                {m.initials}
              </span>
              <h3 className="mt-4 font-heading text-base font-semibold text-foreground">{m.name}</h3>
              <p className="text-sm text-gold">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
