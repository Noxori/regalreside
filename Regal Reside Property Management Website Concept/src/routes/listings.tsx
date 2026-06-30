import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/site/PropertyCard";

export const Route = createFileRoute("/listings")({
  head: () => ({
    meta: [
      { title: "Listings | Regal Reside Luxury Rentals" },
      {
        name: "description",
        content:
          "Browse curated luxury rental homes from Regal Reside. Filter by price, bedrooms, bathrooms, and property type to find your perfect residence.",
      },
      { property: "og:title", content: "Listings | Regal Reside" },
      { property: "og:description", content: "Browse curated luxury rental homes. Filter by price, beds, baths, and type." },
    ],
  }),
  component: Listings,
});

const PAGE_SIZE = 4;

function Listings() {
  const [maxPrice, setMaxPrice] = useState("any");
  const [beds, setBeds] = useState("any");
  const [baths, setBaths] = useState("any");
  const [type, setType] = useState("any");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (maxPrice !== "any" && p.price > Number(maxPrice)) return false;
      if (beds !== "any" && p.beds < Number(beds)) return false;
      if (baths !== "any" && p.baths < Number(baths)) return false;
      if (type !== "any" && p.type !== type) return false;
      return true;
    });
  }, [maxPrice, beds, baths, type]);

  const shown = filtered.slice(0, visible);

  const selectCls =
    "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

  return (
    <>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="container-lux py-14">
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">Available Homes</h1>
          <p className="mt-2 max-w-xl text-white/80">
            {filtered.length} curated {filtered.length === 1 ? "residence" : "residences"} ready for
            you to call home.
          </p>
        </div>
      </section>

      <section className="container-lux py-10">
        {/* Filter bar */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-primary">
            <SlidersHorizontal className="h-4 w-4 text-gold" /> Filter listings
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Max price</label>
              <select className={selectCls} value={maxPrice} onChange={(e) => { setMaxPrice(e.target.value); setVisible(PAGE_SIZE); }}>
                <option value="any">Any price</option>
                <option value="4000">Up to $4,000</option>
                <option value="5000">Up to $5,000</option>
                <option value="6000">Up to $6,000</option>
                <option value="8000">Up to $8,000</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Bedrooms</label>
              <select className={selectCls} value={beds} onChange={(e) => { setBeds(e.target.value); setVisible(PAGE_SIZE); }}>
                <option value="any">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Bathrooms</label>
              <select className={selectCls} value={baths} onChange={(e) => { setBaths(e.target.value); setVisible(PAGE_SIZE); }}>
                <option value="any">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Property type</label>
              <select className={selectCls} value={type} onChange={(e) => { setType(e.target.value); setVisible(PAGE_SIZE); }}>
                <option value="any">All types</option>
                <option value="Apartment">Apartment</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Condo">Condo</option>
                <option value="House">House</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {shown.length > 0 ? (
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-xl border border-dashed border-border bg-card py-16 text-center">
            <p className="font-heading text-lg font-semibold text-primary">No homes match those filters</p>
            <p className="mt-1 text-sm text-muted-foreground">Try widening your search criteria.</p>
          </div>
        )}

        {visible < filtered.length && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-md border border-primary px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Load more homes
            </button>
          </div>
        )}
      </section>
    </>
  );
}
