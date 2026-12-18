import type { Metadata } from "next";
import { DestinationCard } from "@/components/Cards";
import { CtaBand, PageHero, container } from "@/components/Sections";
import { destinations, regions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Destinations We Cover – Uttarakhand, Kashmir, Himachal, Delhi & Agra",
  description:
    "Taxi service and tour packages for 25 destinations: Dehradun, Mussoorie, Haridwar, Rishikesh, Char Dham, Nainital, Auli, Kashmir, Vaishno Devi, Shimla, Manali, Mathura, Agra, Delhi and more.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Destinations we cover across North India"
        text="From our base in Dehradun we run cabs and tours to 25 destinations in four regions. Choose a place to see attractions, the best time to visit and matching packages."
        crumbs={[{ name: "Destinations", href: "/destinations" }]}
      />
      <div className={`${container} space-y-16 py-16`}>
        {regions.map((r) => (
          <section key={r.id} id={r.id} aria-labelledby={`${r.id}-title`}>
            <h2 id={`${r.id}-title`} className="font-display text-3xl font-semibold text-pine-900">
              {r.label}
            </h2>
            <p className="mt-2 text-muted">{r.blurb}</p>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {destinations
                .filter((d) => d.region === r.id)
                .map((d) => (
                  <li key={d.slug}>
                    <DestinationCard dest={d} />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
