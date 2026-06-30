import { Link } from "@tanstack/react-router";
import { BedDouble, Bath, Maximize, MapPin } from "lucide-react";
import { type Property, formatPrice } from "@/data/properties";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link to="/property/$id" params={{ id: property.id }} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.image}
            alt={`${property.name} in ${property.city}`}
            loading="lazy"
            width={1024}
            height={768}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground shadow-soft">
            {property.available}
          </span>
          <span className="absolute right-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
            {property.type}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <p className="font-heading text-xl font-bold text-primary">{formatPrice(property.price)}</p>
        <Link to="/property/$id" params={{ id: property.id }}>
          <h3 className="mt-1 font-heading text-base font-semibold text-foreground transition-colors hover:text-primary">
            {property.name}
          </h3>
        </Link>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-gold" /> {property.address}, {property.city}
        </p>

        <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4 text-primary" /> {property.beds} bd</span>
          <span className="flex items-center gap-1.5"><Bath className="h-4 w-4 text-primary" /> {property.baths} ba</span>
          <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4 text-primary" /> {property.sqft.toLocaleString()} sqft</span>
        </div>

        <Link
          to="/apply"
          search={{ property: property.id }}
          className="mt-4 block rounded-md border border-primary px-4 py-2 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Apply Now
        </Link>
      </div>
    </article>
  );
}
