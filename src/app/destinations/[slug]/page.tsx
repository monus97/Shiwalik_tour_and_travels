import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CarFront, MapPin, Sun } from "lucide-react";
import { PackageCard } from "@/components/Cards";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, FaqList, PageHero, container } from "@/components/Sections";
import {
  type Destination,
  type Faq,
  destinations,
  fleet,
  getDestination,
  packages,
  packagesForDestination,
  regions,
} from "@/lib/data";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  const title = `${d.name} Tour Packages & Taxi Service – ${d.tagline}`;
  return {
    title,
    description: `Plan your ${d.name} trip with Mountain Miles Holiday: taxi service, sightseeing and customized ${d.name} tour packages. Top places: ${d.attractions.slice(0, 4).join(", ")}. Call ${site.phoneDisplay}.`,
    alternates: { canonical: `/destinations/${d.slug}` },
    openGraph: {
      title,
      description: d.about,
      url: `/destinations/${d.slug}`,
      images: [{ url: d.image, alt: `${d.name}, ${d.state}` }],
    },
  };
}

function destinationFaqs(d: Destination): Faq[] {
  return [
    {
      q: `What is the best time to visit ${d.name}?`,
      a: `The best time to visit ${d.name} is ${d.bestTime}.`,
    },
    {
      q: `What are the top places to see in ${d.name}?`,
      a: `Popular places in ${d.name} include ${d.attractions.join(", ")}.`,
    },
    {
      q: `How can I book a taxi for ${d.name}?`,
      a: `Call or WhatsApp ${site.phoneDisplay} with your pick-up point, travel date and number of travellers. We offer Sedan, Ertiga, Innova Crysta, SUV and Tempo Traveller options with experienced drivers.`,
    },
    {
      q: `Do you offer customized ${d.name} tour packages?`,
      a: `Yes. We plan ${d.name} tours for families, couples, groups and corporate teams, with cab, sightseeing and hotel booking assistance tailored to your budget.`,
    },
  ];
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();

  const region = regions.find((r) => r.id === d.region)!;
  const related = packagesForDestination(d.slug);
  const shown = related.length > 0 ? related.slice(0, 3) : packages.filter((p) => p.featured).slice(0, 3);
  const nearby = destinations.filter((x) => x.region === d.region && x.slug !== d.slug);
  const isHome = d.slug === "dehradun";

  return (
    <>
      <PageHero
        eyebrow={`${region.label} · ${d.tagline}`}
        title={`${d.name} tour packages & taxi service`}
        text={d.about}
        crumbs={[
          { name: "Destinations", href: "/destinations" },
          { name: d.name, href: `/destinations/${d.slug}` },
        ]}
      />

      <div className={`${container} grid gap-12 py-14 lg:grid-cols-[1.5fr_1fr]`}>
        <article className="min-w-0">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand sm:w-56">
              <Image
                src={d.image}
                alt={`${d.name}, ${d.state}`}
                fill
                priority
                sizes="(min-width: 640px) 224px, 92vw"
                className="object-cover"
              />
            </div>
            <div className="grid flex-1 gap-3">
              <div className="rounded-2xl border border-line bg-white p-5">
                <MapPin className="size-5 text-saffron-600" aria-hidden="true" />
                <h2 className="mt-2 text-xs font-bold uppercase tracking-wider text-muted">Location</h2>
                <p className="mt-0.5 font-semibold text-pine-900">
                  {d.name}, {d.state}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-white p-5">
                <Sun className="size-5 text-saffron-600" aria-hidden="true" />
                <h2 className="mt-2 text-xs font-bold uppercase tracking-wider text-muted">Best time to visit</h2>
                <p className="mt-0.5 font-semibold text-pine-900">{d.bestTime}</p>
              </div>
            </div>
          </div>

          <section className="mt-12" aria-labelledby="attractions">
            <h2 id="attractions" className="font-display text-2xl font-semibold text-pine-900">
              Top places to visit in {d.name}
            </h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {d.attractions.map((a, i) => (
                <li key={a} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
                  <span className="font-display text-2xl font-semibold text-saffron-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-semibold text-pine-900">{a}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12 rounded-3xl bg-pine-50 p-6 sm:p-8" aria-labelledby="taxi">
            <CarFront className="size-7 text-pine-600" aria-hidden="true" />
            <h2 id="taxi" className="mt-3 font-display text-2xl font-semibold text-pine-900">
              {isHome ? "Taxi service in Dehradun" : `${d.name} taxi service`}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              {isHome
                ? "Book a local or outstation cab in Dehradun for airport and railway transfers, city sightseeing and trips to Mussoorie, Rishikesh, Haridwar and beyond."
                : `Book a private cab for ${d.name} with pick-up from Dehradun, Jolly Grant Airport, Haridwar, Delhi or your nearest city. One-way, round-trip and multi-day sightseeing options are available.`}{" "}
              Every booking comes with an experienced, courteous driver, a clean vehicle and a transparent
              quote.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {fleet.map((v) => (
                <li key={v.name} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-pine-800">
                  {v.name} <span className="font-normal text-muted">· {v.seats}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/taxi-service"
              className="mt-5 inline-block font-bold text-pine-800 underline underline-offset-4"
            >
              See all taxi services
            </Link>
          </section>

          <section className="mt-12" aria-labelledby="faq">
            <h2 id="faq" className="mb-5 font-display text-2xl font-semibold text-pine-900">
              {d.name} travel FAQs
            </h2>
            <FaqList faqs={destinationFaqs(d)} />
          </section>

          {nearby.length > 0 && (
            <section className="mt-12" aria-labelledby="nearby">
              <h2 id="nearby" className="font-display text-2xl font-semibold text-pine-900">
                More destinations in {region.label}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link
                      href={`/destinations/${n.slug}`}
                      className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-pine-800 hover:border-pine-500"
                    >
                      {n.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <EnquiryForm
            options={[`${d.name} Tour Package`, `${d.name} Taxi`, "Airport / Railway Transfer", "Custom Tour"]}
            heading={`Plan your ${d.name} trip`}
            subheading="Share your dates and group size. We reply on WhatsApp with a clear quote."
          />
        </aside>
      </div>

      <section className="bg-sand/70 py-16">
        <div className={container}>
          <h2 className="font-display text-3xl font-semibold text-pine-900">
            {related.length > 0 ? `${d.name} tour packages` : "Popular tour packages"}
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug} className="flex">
                <PackageCard pkg={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Travelling to ${d.name}?`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: d.name,
          description: d.about,
          image: absoluteUrl(d.image),
          url: absoluteUrl(`/destinations/${d.slug}`),
          containedInPlace: { "@type": "AdministrativeArea", name: d.state },
          includesAttraction: d.attractions.map((a) => ({ "@type": "TouristAttraction", name: a })),
        }}
      />
    </>
  );
}
