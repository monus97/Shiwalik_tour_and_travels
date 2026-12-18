import Link from "next/link";
import { ChevronDown, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Brand";
import { MobileMenu } from "./MobileMenu";
import { categories, destinations, packages, regions } from "@/lib/data";
import { mailHref, site, telHref } from "@/lib/site";

const navLink =
  "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.94rem] font-semibold text-pine-900 transition-colors hover:bg-pine-50 hover:text-pine-700";

const megaPanel =
  "invisible absolute left-1/2 top-full z-50 w-[min(64rem,calc(100vw-2rem))] -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100";

export function Header() {
  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="bg-pine-950 text-[0.8rem] text-pine-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <p className="flex items-center gap-2 truncate">
            <MapPin className="size-3.5 shrink-0 text-saffron-400" aria-hidden="true" />
            <span className="truncate">{site.address.full}</span>
          </p>
          <div className="hidden items-center gap-5 md:flex">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-saffron-400" aria-hidden="true" />
              24×7 Support
            </span>
            <a href={mailHref} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="size-3.5 text-saffron-400" aria-hidden="true" />
              {site.email}
            </a>
          </div>
          <a href={telHref} className="flex shrink-0 items-center gap-1.5 font-semibold text-white md:hidden">
            <Phone className="size-3.5 text-saffron-400" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-cream/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              <li>
                <Link href="/" className={navLink}>
                  Home
                </Link>
              </li>

              <li className="group static -my-3.5 py-3.5">
                <Link href="/tour-packages" className={navLink} aria-haspopup="true">
                  Tour Packages
                  <ChevronDown className="size-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
                </Link>
                <div className={megaPanel}>
                  <div className="grid grid-cols-4 gap-x-8 gap-y-6 rounded-2xl border border-line bg-white p-7 shadow-xl shadow-pine-950/10">
                    {categories.map((c) => (
                        <div key={c.id}>
                          <Link
                            href={`/tour-packages#${c.id}`}
                            className="text-xs font-bold uppercase tracking-[0.14em] text-saffron-600 hover:text-saffron-700"
                          >
                            {c.label}
                          </Link>
                          <ul className="mt-3 space-y-2">
                            {packages
                              .filter((p) => p.category === c.id)
                              .map((p) => (
                                <li key={p.slug}>
                                  <Link
                                    href={`/tour-packages/${p.slug}`}
                                    className="block text-sm text-ink hover:text-pine-600"
                                  >
                                    {p.shortTitle}
                                    <span className="ml-1.5 text-xs text-muted">
                                      {p.nights}N/{p.days}D
                                    </span>
                                  </Link>
                                </li>
                              ))}
                          </ul>
                        </div>
                      ))}
                  </div>
                </div>
              </li>

              <li className="group static -my-3.5 py-3.5">
                <Link href="/destinations" className={navLink} aria-haspopup="true">
                  Destinations
                  <ChevronDown className="size-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
                </Link>
                <div className={megaPanel}>
                  <div className="grid grid-cols-4 gap-x-8 rounded-2xl border border-line bg-white p-7 shadow-xl shadow-pine-950/10">
                    {regions.map((r) => (
                      <div key={r.id}>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-saffron-600">
                          {r.label}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {destinations
                            .filter((d) => d.region === r.id)
                            .map((d) => (
                              <li key={d.slug}>
                                <Link
                                  href={`/destinations/${d.slug}`}
                                  className="block text-sm text-ink hover:text-pine-600"
                                >
                                  {d.name}
                                </Link>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>

              <li>
                <Link href="/taxi-service" className={navLink}>
                  Taxi Service
                </Link>
              </li>
              <li>
                <Link href="/about" className={navLink}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className={navLink}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className="hidden items-center gap-2.5 rounded-full bg-saffron-500 py-2 pl-2 pr-5 text-sm font-bold text-pine-950 shadow-sm transition-colors hover:bg-saffron-400 md:flex"
            >
              <span className="grid size-8 place-items-center rounded-full bg-pine-950 text-saffron-300">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-wider opacity-75">
                  Call to book
                </span>
                {site.phoneDisplay}
              </span>
            </a>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
