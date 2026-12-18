import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo, WhatsAppIcon } from "./Brand";
import { destinations, packages } from "@/lib/data";
import { mailHref, mapsHref, site, telHref, whatsappHref } from "@/lib/site";

const heading = "text-xs font-bold uppercase tracking-[0.16em] text-saffron-300";
const link = "text-sm text-pine-100/85 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="contours bg-pine-950 text-pine-100">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 md:pb-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-pine-100/80">
              A Dehradun-based travel agency and cab service for Uttarakhand, Char Dham, Kashmir,
              Himachal Pradesh, Delhi and Agra. {site.tagline}.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={telHref} className="flex items-center gap-3 font-semibold text-white">
                  <Phone className="size-4 text-saffron-400" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white"
                >
                  <WhatsAppIcon className="size-4 text-saffron-400" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={mailHref} className="flex items-center gap-3 hover:text-white">
                  <Mail className="size-4 text-saffron-400" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-white"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-saffron-400" aria-hidden="true" />
                  <address className="not-italic">{site.address.full}</address>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 text-saffron-400" aria-hidden="true" />
                {site.hours}
              </li>
            </ul>
          </div>

          <nav aria-label="Tour packages">
            <p className={heading}>Tour Packages</p>
            <ul className="mt-4 space-y-2.5">
              {packages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/tour-packages/${p.slug}`} className={link}>
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Destinations">
            <p className={heading}>Destinations</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {destinations.map((d) => (
                <li key={d.slug}>
                  <Link href={`/destinations/${d.slug}`} className={link}>
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className={heading}>Company</p>
            <ul className="mt-4 space-y-2.5">
              {[
                ["Home", "/"],
                ["All Tour Packages", "/tour-packages"],
                ["All Destinations", "/destinations"],
                ["Taxi Service in Dehradun", "/taxi-service"],
                ["About Us", "/about"],
                ["Contact Us", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className={link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={`${heading} mt-8`}>Our Fleet</p>
            <p className="mt-3 text-sm leading-relaxed text-pine-100/80">
              Sedan · Ertiga · Innova Crysta · SUV · Tempo Traveller
            </p>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-pine-100/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <p>Travel Agency · Tour Operator · Taxi Service — Dehradun, Uttarakhand</p>
        </div>
      </div>
    </footer>
  );
}
