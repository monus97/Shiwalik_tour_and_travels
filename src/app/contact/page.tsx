import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero, container } from "@/components/Sections";
import { packages } from "@/lib/data";
import { mailHref, mapsHref, site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us – Call +91 91940 98341 | GMS Road, Dehradun",
  description:
    "Contact Mountain Miles Holiday for tour packages and taxi bookings. Call or WhatsApp +91 91940 98341, open 24×7. Office: GMS Road, Dehradun, Uttarakhand.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call us", value: site.phoneDisplay, href: telHref, note: "Booking line, 24×7" },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with our team", href: whatsappHref(), note: "Fastest way to get a quote", external: true },
    { icon: Mail, label: "Email", value: site.email, href: mailHref, note: "For detailed itineraries" },
    { icon: MapPin, label: "Visit us", value: site.address.full, href: mapsHref, note: "Open in Google Maps", external: true },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's plan your next journey"
        text="Call, WhatsApp or send the form — we reply quickly with a clear quote and honest advice."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <div className={`${container} grid gap-12 py-16 lg:grid-cols-[1fr_1.1fr]`}>
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {cards.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-pine-950/10"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-saffron-100 text-saffron-700">
                    <c.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">{c.label}</span>
                  <span className="mt-1 break-words font-display text-lg font-semibold leading-snug text-pine-900">
                    {c.value}
                  </span>
                  <span className="mt-auto pt-2 text-sm text-muted">{c.note}</span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-center gap-2.5 rounded-2xl bg-pine-50 px-5 py-4 text-sm font-semibold text-pine-900">
            <Clock className="size-4 text-pine-600" aria-hidden="true" />
            {site.hours}
          </p>

          <div className="mt-6 overflow-hidden rounded-3xl border border-line">
            <iframe
              title="Map showing GMS Road, Dehradun"
              src="https://www.google.com/maps?q=GMS%20Road%2C%20Dehradun%2C%20Uttarakhand&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
            />
          </div>
        </div>

        <EnquiryForm
          options={[
            ...packages.map((p) => p.shortTitle),
            "Airport / Railway Transfer",
            "Outstation Taxi",
            "Local Sightseeing",
            "Tempo Traveller Rental",
            "Custom Tour",
          ]}
          heading="Send an enquiry"
        />
      </div>
    </>
  );
}
