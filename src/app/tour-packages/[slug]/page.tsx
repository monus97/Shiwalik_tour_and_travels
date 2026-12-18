import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, MapPin, Sun, Users, X } from "lucide-react";
import { PackageCard } from "@/components/Cards";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, FaqList, PageHero, container } from "@/components/Sections";
import {
  type Faq,
  type TourPackage,
  destinations,
  durationLabel,
  getPackage,
  packageExclusions,
  packageInclusions,
  packages,
} from "@/lib/data";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tour-packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return {};
  const title = `${pkg.title} – ${pkg.nights}N/${pkg.days}D`;
  return {
    title,
    description: `${pkg.summary} ${durationLabel(pkg)} from ${pkg.startCity}. Call ${site.phoneDisplay} for the best quote.`,
    alternates: { canonical: `/tour-packages/${pkg.slug}` },
    openGraph: {
      title,
      description: pkg.summary,
      url: `/tour-packages/${pkg.slug}`,
      images: [{ url: pkg.image, alt: pkg.title }],
    },
  };
}

function packageFaqs(pkg: TourPackage): Faq[] {
  return [
    {
      q: `How many days are needed for the ${pkg.shortTitle} tour?`,
      a: `Our standard plan is ${durationLabel(pkg)} starting from ${pkg.startCity}. We can shorten or extend it to suit your dates.`,
    },
    {
      q: `What is the best time for the ${pkg.shortTitle} tour?`,
      a: `The best time is ${pkg.bestTime}.`,
    },
    {
      q: `What is the cost of the ${pkg.shortTitle} package?`,
      a: `The price depends on your travel dates, number of travellers, vehicle and hotel category. Call or WhatsApp ${site.phoneDisplay} for a clear, itemised quote.`,
    },
    {
      q: "Which vehicle will be provided?",
      a: "You can choose a Sedan, Ertiga, Innova Crysta, SUV or Tempo Traveller depending on your group size. All vehicles are clean, well maintained and driven by experienced drivers.",
    },
    {
      q: "Can this itinerary be customised?",
      a: "Yes. We can change the number of days, add or remove places, and arrange hotels in the category you prefer.",
    },
  ];
}

export default async function PackagePage({ params }: PageProps<"/tour-packages/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const related = packages
    .filter((p) => p.slug !== pkg.slug && p.category === pkg.category)
    .concat(packages.filter((p) => p.slug !== pkg.slug && p.category !== pkg.category))
    .slice(0, 3);
  const places = destinations.filter((d) => pkg.destinations.includes(d.slug));
  const faqs = packageFaqs(pkg);

  const facts = [
    { icon: CalendarDays, label: "Duration", value: durationLabel(pkg) },
    { icon: MapPin, label: "Starts from", value: pkg.startCity },
    { icon: Sun, label: "Best time", value: pkg.bestTime },
    { icon: Users, label: "Ideal for", value: pkg.idealFor.join(", ") },
  ];

  return (
    <>
      <PageHero
        eyebrow={durationLabel(pkg)}
        title={pkg.title}
        text={pkg.summary}
        crumbs={[
          { name: "Tour Packages", href: "/tour-packages" },
          { name: pkg.shortTitle, href: `/tour-packages/${pkg.slug}` },
        ]}
      >
        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-saffron-300">
          {pkg.route.map((stop, i) => (
            <span key={stop} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">→</span>}
              {stop}
            </span>
          ))}
        </p>
      </PageHero>

      <div className={`${container} grid gap-12 py-14 lg:grid-cols-[1.5fr_1fr]`}>
        <article className="min-w-0">
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-line bg-white p-4">
                <f.icon className="size-5 text-saffron-600" aria-hidden="true" />
                <dt className="mt-2 text-xs font-bold uppercase tracking-wider text-muted">{f.label}</dt>
                <dd className="mt-0.5 text-sm font-semibold leading-snug text-pine-900">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row">
            <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand sm:w-56">
              <Image
                src={pkg.image}
                alt={pkg.title}
                fill
                priority
                sizes="(min-width: 640px) 224px, 92vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-pine-900">Tour overview</h2>
              <p className="mt-3 leading-relaxed text-muted">{pkg.overview}</p>
            </div>
          </div>

          <section className="mt-12" aria-labelledby="highlights">
            <h2 id="highlights" className="font-display text-2xl font-semibold text-pine-900">
              Tour highlights
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-2xl bg-pine-50 p-4 text-sm font-medium text-pine-900">
                  <Check className="mt-0.5 size-4 shrink-0 text-pine-600" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12" aria-labelledby="itinerary">
            <h2 id="itinerary" className="font-display text-2xl font-semibold text-pine-900">
              Day-wise itinerary
            </h2>
            <ol className="mt-6 space-y-0">
              {pkg.itinerary.map((day, i) => (
                <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < pkg.itinerary.length - 1 && (
                    <span className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-line" aria-hidden="true" />
                  )}
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-pine-800 text-center text-[0.6rem] font-bold uppercase leading-none tracking-wider text-saffron-300">
                    <span>
                      Day
                      <span className="mt-0.5 block font-display text-lg tracking-normal text-white">{i + 1}</span>
                    </span>
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-lg font-semibold text-pine-900">{day.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{day.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12 grid gap-5 sm:grid-cols-2" aria-label="Inclusions and exclusions">
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-pine-900">What&apos;s included</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {packageInclusions.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-pine-600" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-pine-900">Not included</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {packageExclusions.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <X className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-muted sm:col-span-2">
              Final inclusions depend on your confirmed quote. Itineraries on hill routes may change with
              weather and road conditions.
            </p>
          </section>

          {places.length > 0 && (
            <section className="mt-12" aria-labelledby="places">
              <h2 id="places" className="font-display text-2xl font-semibold text-pine-900">
                Places covered
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {places.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/destinations/${d.slug}`}
                      className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-pine-800 hover:border-pine-500"
                    >
                      {d.name} travel guide
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-12" aria-labelledby="faq">
            <h2 id="faq" className="mb-5 font-display text-2xl font-semibold text-pine-900">
              {pkg.shortTitle} – FAQs
            </h2>
            <FaqList faqs={faqs} />
          </section>
        </article>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <EnquiryForm
            options={[pkg.shortTitle, ...packages.filter((p) => p.slug !== pkg.slug).map((p) => p.shortTitle), "Custom Tour"]}
            defaultInterest={pkg.shortTitle}
            heading="Get the best price"
            subheading={`Tell us your dates for ${pkg.shortTitle} and we will send a quote on WhatsApp.`}
          />
        </aside>
      </div>

      <section className="bg-sand/70 py-16">
        <div className={container}>
          <h2 className="font-display text-3xl font-semibold text-pine-900">You may also like</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug} className="flex">
                <PackageCard pkg={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: pkg.title,
          description: pkg.overview,
          image: absoluteUrl(pkg.image),
          url: absoluteUrl(`/tour-packages/${pkg.slug}`),
          touristType: pkg.idealFor,
          provider: { "@id": `${site.url}/#business` },
          itinerary: {
            "@type": "ItemList",
            numberOfItems: pkg.itinerary.length,
            itemListElement: pkg.itinerary.map((d, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `Day ${i + 1}: ${d.title}`,
              description: d.detail,
            })),
          },
        }}
      />
    </>
  );
}
