import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Clock, TrendingUp, Quote, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/site/PropertyCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Regal Reside | Luxury Property Management & Rentals" },
      {
        name: "description",
        content:
          "Discover curated luxury rentals managed with white-glove care. $2.4B+ assets managed, 99.4% tenant retention, 24/7 support. Browse listings and apply online.",
      },
      { property: "og:title", content: "Regal Reside | Luxury Property Management" },
      {
        property: "og:description",
        content: "Curated luxury rentals managed with white-glove care. Browse listings and apply online.",
      },
      { property: "og:image", content: heroImage },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: Home,
});

const metrics = [
  { icon: TrendingUp, value: "$2.4B+", label: "Assets Managed" },
  { icon: ShieldCheck, value: "99.4%", label: "Tenant Retention" },
  { icon: Clock, value: "24/7", label: "Resident Support" },
];

const testimonials = [
  {
    quote:
      "From the first tour to move-in day, everything felt effortless. It's rare to find a management team that treats you like a guest, not a transaction.",
    name: "Eleanor V.",
    role: "Resident · The Monroe",
  },
  {
    quote:
      "Maintenance requests are handled within hours, and the portal makes paying rent a non-event. Genuinely the most professional landlord I've had.",
    name: "Marcus T.",
    role: "Resident · Harbor Townhomes",
  },
  {
    quote:
      "They were transparent about every cost up front. No surprises, no fine print — just a beautiful home and people who actually pick up the phone.",
    name: "Priya N.",
    role: "Resident · Skyline Terrace",
  },
];

function Home() {
  const featured = properties.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Luxury residence at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        <div className="container-lux flex min-h-[88vh] flex-col justify-center py-24">
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> Luxury Living, Simply Managed
          </span>
          <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white text-balance sm:text-5xl lg:text-6xl">
            Beautifully managed homes for the way you want to live.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Curated residences, transparent leasing, and a team that answers the phone. Discover a
            higher standard of property management.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/listings"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-gold transition-transform duration-300 hover:scale-[1.03]"
            >
              Browse Listings <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="border-b border-border bg-card">
        <div className="container-lux grid gap-8 py-12 sm:grid-cols-3">
          {metrics.map((m) => (
            <div key={m.label} className="flex items-center justify-center gap-4 text-center sm:text-left">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <m.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-heading text-2xl font-bold text-primary">{m.value}</p>
                <p className="text-sm text-muted-foreground">{m.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="container-lux py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Handpicked Homes
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">
              Featured Listings
            </h2>
          </div>
          <Link
            to="/listings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-gold"
          >
            View all listings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <div key={p.id} className={i % 2 === 1 ? "lg:mt-8" : ""}>
              <PropertyCard property={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-lux py-20">
          <div className="text-center">
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Resident Voices
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
              Loved by the people who live here
            </h2>
          </div>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
              >
                <Quote className="h-8 w-8 text-gold" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/85">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-heading text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gold">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-lux py-20">
        <div className="rounded-2xl bg-card p-10 text-center shadow-card sm:p-16">
          <h2 className="font-heading text-3xl font-bold text-primary sm:text-4xl text-balance">
            Ready to find your next home?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Browse our curated listings or start your secure application in minutes. Our concierge is
            here to help every step of the way.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/listings"
              className="rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Browse Listings
            </Link>
            <Link
              to="/apply"
              className="rounded-md border border-primary px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Start Application
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
