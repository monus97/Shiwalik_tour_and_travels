"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { WhatsAppIcon } from "./Brand";
import { destinations, packages, regions } from "@/lib/data";
import { site, telHref, whatsappHref } from "@/lib/site";

const row =
  "block rounded-lg px-3 py-3 text-base font-semibold text-pine-900 hover:bg-pine-50";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="grid size-11 place-items-center rounded-full border border-line bg-white text-pine-900"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="absolute inset-0 bg-pine-950/60"
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-cream shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="font-display text-lg font-semibold text-pine-900">Menu</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="grid size-10 place-items-center rounded-full border border-line bg-white"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-3">
              <Link href="/" onClick={close} className={row}>
                Home
              </Link>

              <details className="group/acc">
                <summary className={`${row} flex items-center justify-between`}>
                  Tour Packages
                  <ChevronDown className="size-4 transition-transform group-open/acc:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="mb-2 ml-3 border-l border-line pl-3">
                  <li>
                    <Link href="/tour-packages" onClick={close} className="block py-2 text-sm font-semibold text-saffron-700">
                      View all packages
                    </Link>
                  </li>
                  {packages.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/tour-packages/${p.slug}`} onClick={close} className="block py-2 text-sm text-ink">
                        {p.shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>

              <details className="group/acc">
                <summary className={`${row} flex items-center justify-between`}>
                  Destinations
                  <ChevronDown className="size-4 transition-transform group-open/acc:rotate-180" aria-hidden="true" />
                </summary>
                <div className="mb-2 ml-3 border-l border-line pl-3">
                  <Link href="/destinations" onClick={close} className="block py-2 text-sm font-semibold text-saffron-700">
                    View all destinations
                  </Link>
                  {regions.map((r) => (
                    <div key={r.id} className="py-1.5">
                      <p className="text-[0.7rem] font-bold uppercase tracking-widest text-muted">{r.label}</p>
                      <ul className="mt-1 flex flex-wrap gap-x-3">
                        {destinations
                          .filter((d) => d.region === r.id)
                          .map((d) => (
                            <li key={d.slug}>
                              <Link href={`/destinations/${d.slug}`} onClick={close} className="block py-1.5 text-sm text-ink">
                                {d.name}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>

              <Link href="/taxi-service" onClick={close} className={row}>
                Taxi Service
              </Link>
              <Link href="/about" onClick={close} className={row}>
                About Us
              </Link>
              <Link href="/contact" onClick={close} className={row}>
                Contact
              </Link>
            </nav>

            <div className="grid grid-cols-2 gap-2 border-t border-line p-3">
              <a
                href={telHref}
                className="flex items-center justify-center gap-2 rounded-full bg-pine-900 py-3 text-sm font-bold text-white"
              >
                <Phone className="size-4" aria-hidden="true" /> Call
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#1faa53] py-3 text-sm font-bold text-white"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
              <p className="col-span-2 text-center text-xs text-muted">{site.phoneDisplay} · 24×7</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
