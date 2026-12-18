import type { Metadata } from "next";
import { PackageCard } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, container } from "@/components/Sections";
import { categories, packages } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tour Packages from Dehradun – Char Dham, Uttarakhand, Kashmir & Himachal",
  description:
    "Browse customizable tour packages by Mountain Miles Holiday: Char Dham Yatra, Kedarnath, Mussoorie–Rishikesh–Haridwar, Auli–Chopta, Kashmir, Shimla–Manali, Vaishno Devi and Mathura–Agra tours by private cab.",
  alternates: { canonical: "/tour-packages" },
};

export default function TourPackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tour packages"
        title="Tour packages across North India"
        text="Pilgrimage yatras, hill-station holidays and long weekends — each with a private cab, an experienced driver and a plan you can customise."
        crumbs={[{ name: "Tour Packages", href: "/tour-packages" }]}
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="inline-block rounded-full border border-white/25 px-4 py-2 text-sm font-semibold transition-colors hover:border-saffron-400 hover:text-saffron-300"
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className={`${container} space-y-16 py-16`}>
        {categories.map((c) => {
          const list = packages.filter((p) => p.category === c.id);
          return (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`}>
              <div className="max-w-2xl">
                <h2 id={`${c.id}-title`} className="font-display text-3xl font-semibold text-pine-900">
                  {c.label}
                </h2>
                <p className="mt-2 leading-relaxed text-muted">{c.blurb}</p>
              </div>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((p) => (
                  <li key={p.slug} className="flex">
                    <PackageCard pkg={p} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <CtaBand
        title="Don't see the exact trip you want?"
        text="Tell us the places, dates and budget. We build a custom itinerary and quote for you, free of charge."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Tour packages by Mountain Miles Holiday",
          itemListElement: packages.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: absoluteUrl(`/tour-packages/${p.slug}`),
          })),
        }}
      />
    </>
  );
}
