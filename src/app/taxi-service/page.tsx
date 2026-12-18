import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, CarFront, Check, Luggage, Users } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, FaqList, PageHero, SectionHeading, container } from "@/components/Sections";
import { IMAGES, fleet, popularRoutes, taxiFaqs, taxiServices } from "@/lib/data";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Taxi Service in Dehradun – Airport Transfer, Outstation Cab & Tempo Traveller",
  description:
    "Book a reliable taxi in Dehradun with Mountain Miles Holiday. Jolly Grant Airport pick & drop, railway transfers, local sightseeing, outstation cabs and Tempo Traveller rental. Sedan, Ertiga, Innova Crysta and SUV. Call +91 91940 98341.",
  alternates: { canonical: "/taxi-service" },
};

const promises = [
  "Experienced, courteous drivers",
  "Clean, well-maintained vehicles",
  "Transparent written quote",
  "On-time pick-up, day or night",
];

export default function TaxiServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Taxi service in Dehradun"
        title="Reliable cabs for airport, local and outstation trips"
        text="From a quick airport drop to a ten-day Char Dham Yatra, book a clean vehicle and an experienced driver at a fair, transparent price."
        crumbs={[{ name: "Taxi Service", href: "/taxi-service" }]}
      >
        <ul className="mt-7 grid max-w-2xl gap-2 text-sm sm:grid-cols-2">
          {promises.map((p) => (
            <li key={p} className="flex items-center gap-2 text-pine-100">
              <Check className="size-4 text-saffron-400" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className={`${container} py-16`}>
        <SectionHeading
          eyebrow="What we offer"
          title="Cab services for every kind of journey"
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {taxiServices.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-line bg-white p-6">
              <span className="font-display text-3xl font-semibold text-saffron-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-pine-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="fleet" className="bg-sand/70 py-16">
        <div className={container}>
          <SectionHeading
            eyebrow="Our fleet"
            title="Choose the right vehicle"
            text="Not sure which one fits? Tell us your group size and luggage and we will recommend the most comfortable option."
          />
          <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Vehicles available for hire</caption>
              <thead className="bg-pine-900 text-xs uppercase tracking-wider text-pine-100">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold">Vehicle</th>
                  <th scope="col" className="px-5 py-4 font-bold">Seating</th>
                  <th scope="col" className="px-5 py-4 font-bold">Luggage</th>
                  <th scope="col" className="px-5 py-4 font-bold">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {fleet.map((v) => (
                  <tr key={v.name}>
                    <th scope="row" className="px-5 py-4">
                      <span className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-100 text-saffron-700">
                          <CarFront className="size-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-display text-lg font-semibold text-pine-900">{v.name}</span>
                          <span className="block text-xs font-normal text-muted">{v.models}</span>
                        </span>
                      </span>
                    </th>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-2 font-semibold text-ink">
                        <Users className="size-4 text-pine-600" aria-hidden="true" />
                        {v.seats}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-2 text-ink">
                        <Luggage className="size-4 text-pine-600" aria-hidden="true" />
                        {v.bags}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-muted">{v.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`${container} grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr]`}>
        <div>
          <SectionHeading
            eyebrow="Popular routes"
            title="Outstation taxi from Dehradun"
            text="One-way and round-trip cabs on the routes travellers ask for most. Don't see yours? We cover the whole of North India."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {popularRoutes.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/destinations/${r.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-line bg-white px-5 py-4 font-semibold text-pine-900 transition-colors hover:border-pine-500"
                >
                  <span>
                    {r.from} <span className="text-saffron-600">→</span> {r.to}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">Taxi</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-5 rounded-3xl bg-pine-50 p-5">
            <div className="relative aspect-[3/2] w-36 shrink-0 sm:w-44">
              <Image src={IMAGES.coach} alt="Coach for group tours" fill sizes="176px" className="object-contain" />
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-pine-900">
                <Briefcase className="size-5 text-saffron-600" aria-hidden="true" />
                Group &amp; corporate travel
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Tempo Travellers and multiple cabs for weddings, school and society groups, offsites and
                conferences — coordinated by one point of contact.
              </p>
            </div>
          </div>

          <h2 className="mb-5 mt-14 font-display text-2xl font-semibold text-pine-900">Taxi booking FAQs</h2>
          <FaqList faqs={taxiFaqs} />
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <EnquiryForm
            options={[
              "Airport Pick & Drop",
              "Railway Station Pick & Drop",
              "Local Sightseeing",
              "Outstation Taxi (one-way)",
              "Outstation Taxi (round trip)",
              "Tempo Traveller Rental",
              "Corporate Travel",
            ]}
            heading="Book a taxi"
            subheading="Share your route and date. We confirm the vehicle and fare on WhatsApp."
          />
        </aside>
      </section>

      <CtaBand title="Need a cab right now?" text="Our booking line is open 24×7 for airport runs, emergencies and last-minute trips." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Taxi service",
          name: "Taxi Service in Dehradun",
          url: absoluteUrl("/taxi-service"),
          provider: { "@id": `${site.url}/#business` },
          areaServed: ["Dehradun", "Uttarakhand", "Himachal Pradesh", "Jammu and Kashmir", "Delhi", "Agra"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Cab services",
            itemListElement: taxiServices.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.text },
            })),
          },
        }}
      />
    </>
  );
}
