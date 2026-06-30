import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Check,
  PawPrint,
  FileText,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { getProperty, formatPrice, properties } from "@/data/properties";

export const Route = createFileRoute("/property/$id")({
  loader: ({ params }) => {
    const property = getProperty(params.id);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.property;
    return {
      meta: [
        { title: p ? `${p.name} | Regal Reside` : "Property | Regal Reside" },
        {
          name: "description",
          content: p
            ? `${p.name} — ${p.beds} bed, ${p.baths} bath in ${p.city}. ${formatPrice(p.price)}. ${p.description.slice(0, 90)}`
            : "View this luxury rental property.",
        },
        { property: "og:title", content: p ? `${p.name} | Regal Reside` : "Property" },
        { property: "og:description", content: p?.description ?? "" },
        ...(p ? [{ property: "og:image", content: p.image }, { name: "twitter:image", content: p.image }] : []),
      ],
    };
  },
  component: PropertyDetails,
  notFoundComponent: () => (
    <div className="container-lux py-24 text-center">
      <h1 className="font-heading text-2xl font-bold text-primary">Property not found</h1>
      <p className="mt-2 text-muted-foreground">This listing may no longer be available.</p>
      <Link to="/listings" className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
        Back to listings
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container-lux py-24 text-center">
      <h1 className="font-heading text-2xl font-bold text-primary">Something went wrong</h1>
      <Link to="/listings" className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
        Back to listings
      </Link>
    </div>
  ),
});

function PropertyDetails() {
  const { property } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const gallery = property.gallery;

  const prev = () => setActive((a) => (a - 1 + gallery.length) % gallery.length);
  const next = () => setActive((a) => (a + 1) % gallery.length);

  const related = properties.filter((p) => p.id !== property.id).slice(0, 3);

  return (
    <>
      <div className="container-lux pt-8">
        <Link to="/listings" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to listings
        </Link>
      </div>

      {/* Gallery */}
      <section className="container-lux pt-6">
        <div className="relative overflow-hidden rounded-2xl shadow-card">
          <div className="relative aspect-[16/9] w-full">
            <img
              src={gallery[active]}
              alt={`${property.name} — view ${active + 1}`}
              width={1024}
              height={576}
              className="h-full w-full object-cover"
            />
            <button onClick={prev} aria-label="Previous image" className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/85 text-primary shadow-soft backdrop-blur-sm transition hover:bg-background">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={next} aria-label="Next image" className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/85 text-primary shadow-soft backdrop-blur-sm transition hover:bg-background">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          {gallery.map((img: string, i: number) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-16 w-24 overflow-hidden rounded-md border-2 transition ${i === active ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <img src={img} alt={`Thumbnail ${i + 1}`} width={96} height={64} loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Body */}
      <section className="container-lux grid gap-10 py-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">{property.available}</span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-primary sm:text-4xl">{property.name}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="h-4 w-4 text-gold" /> {property.address}, {property.city}
          </p>

          <div className="mt-6 flex flex-wrap gap-6 border-y border-border py-5 text-sm">
            <span className="flex items-center gap-2"><BedDouble className="h-5 w-5 text-primary" /> {property.beds} Bedrooms</span>
            <span className="flex items-center gap-2"><Bath className="h-5 w-5 text-primary" /> {property.baths} Bathrooms</span>
            <span className="flex items-center gap-2"><Maximize className="h-5 w-5 text-primary" /> {property.sqft.toLocaleString()} sqft</span>
            <span className="flex items-center gap-2 font-medium text-primary">{property.type}</span>
          </div>

          <div className="mt-8">
            <h2 className="font-heading text-xl font-bold text-primary">About this home</h2>
            <p className="mt-3 leading-relaxed text-foreground/90">{property.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="font-heading text-xl font-bold text-primary">Amenities</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((a: string) => (
                <span key={a} className="flex items-center gap-2.5 text-sm text-foreground/90">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {a}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-primary">
                <PawPrint className="h-4 w-4 text-gold" /> Pet Policy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{property.petPolicy}</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-primary">
                <FileText className="h-4 w-4 text-gold" /> Lease Terms
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{property.leaseTerms}</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 rounded-2xl border border-border bg-card p-6 shadow-card">
            <p className="font-heading text-3xl font-bold text-primary">{formatPrice(property.price)}</p>
            <p className="mt-1 text-sm text-muted-foreground">{property.available}</p>

            <div className="mt-5 space-y-2.5 border-y border-border py-5 text-sm">
              <h3 className="font-heading text-sm font-semibold text-primary">Estimated move-in costs</h3>
              <div className="flex justify-between text-muted-foreground"><span>First month's rent</span><span className="text-foreground">{formatPrice(property.price).replace("/mo", "")}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Security deposit</span><span className="text-foreground">${property.price.toLocaleString()}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Application fee</span><span className="text-foreground">$75</span></div>
              <div className="flex justify-between border-t border-border pt-2.5 font-semibold text-primary"><span>Due at signing</span><span>${(property.price * 2 + 75).toLocaleString()}</span></div>
            </div>

            <Link
              to="/apply"
              search={{ property: property.id }}
              className="mt-5 block rounded-md bg-primary px-6 py-3.5 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Apply Now
            </Link>
            <Link
              to="/contact"
              className="mt-3 block rounded-md border border-primary px-6 py-3.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Schedule a Tour
            </Link>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Have a question? Ask our concierge chat in the corner.
            </p>
          </div>
        </aside>
      </section>

      {/* Related */}
      <section className="container-lux border-t border-border py-14">
        <h2 className="font-heading text-2xl font-bold text-primary">You may also like</h2>
        <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <PropertyCardMini key={p.id} id={p.id} name={p.name} city={p.city} image={p.image} price={p.price} />
          ))}
        </div>
      </section>
    </>
  );
}

function PropertyCardMini({ id, name, city, image, price }: { id: string; name: string; city: string; image: string; price: number }) {
  return (
    <Link to="/property/$id" params={{ id }} className="group overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={image} alt={name} width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-4">
        <p className="font-heading text-lg font-bold text-primary">{formatPrice(price)}</p>
        <p className="mt-0.5 font-heading text-sm font-semibold text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground">{city}</p>
      </div>
    </Link>
  );
}
