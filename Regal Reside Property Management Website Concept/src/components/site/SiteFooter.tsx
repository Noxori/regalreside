import { Link } from "@tanstack/react-router";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#333333] text-white/80">
      <div className="container-lux grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-gold text-gold-foreground">
              <Building2 className="h-5 w-5" />
            </span>
            <span className="font-heading text-lg font-bold text-white">Regal Reside</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            White-glove property management for discerning residents. Simplifying leasing with
            transparency, care, and a human touch.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/listings" className="transition-colors hover:text-gold">Listings</Link></li>
            <li><Link to="/apply" className="transition-colors hover:text-gold">Apply Now</Link></li>
            <li><Link to="/status" className="transition-colors hover:text-gold">Application Status</Link></li>
            <li><Link to="/portal" className="transition-colors hover:text-gold">Tenant Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/about" className="transition-colors hover:text-gold">About Us</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-gold">Contact</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-gold">Services</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-gold" /> (203) 555-0182
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-gold" /> hello@boutiqueestates.com
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" /> 42 Harbor Way, Greenwich, CT 06830
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lux flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} Regal Reside. All rights reserved.</p>
          <p>Equal Housing Opportunity · Licensed Property Management</p>
        </div>
      </div>
    </footer>
  );
}
