import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { CtaBand, Eyebrow, PageHero, SectionHeading, container } from "@/components/Sections";
import { IMAGES, allServices, destinations, reasons, regions } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us – Trusted Travel Agency & Tour Operator in Dehradun",
  description:
    "Mountain Miles Holiday is a Dehradun-based travel agency, tour operator and taxi service offering customized holiday packages and reliable cabs across Uttarakhand, Kashmir, Himachal, Delhi and Agra.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={site.tagline}
        text="We are a travel agency, tour operator and taxi service on GMS Road, Dehradun — helping travellers explore North India safely and comfortably."
        crumbs={[{ name: "About Us", href: "/about" }]}
      />

      <section className={`${container} grid items-center gap-12 py-16 lg:grid-cols-2`}>
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-pine-900 sm:text-4xl">
            A local team for your mountain journeys
          </h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>
              Mountain Miles Holiday is a trusted travel agency and cab service based in Dehradun,
              Uttarakhand, offering reliable taxi services and customized holiday packages across North
              India. We specialize in Uttarakhand tours, Char Dham Yatra, airport transfers, local
              sightseeing and outstation cab services with experienced drivers and well-maintained
              vehicles.
            </p>
            <p>
              Our fleet includes Sedan, Ertiga, Innova Crysta, SUVs and Tempo Travellers, suitable for
              solo travellers, families, groups and corporate trips.
            </p>
            <p>
              Whether you are planning a pilgrimage, a family vacation, a honeymoon, an adventure trip or
              a weekend getaway, we are committed to providing safe, comfortable and memorable travel
              experiences with transparent pricing and professional service.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 items-end gap-4">
          <div className="relative aspect-[3/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand">
            <Image src={IMAGES.kedarnath} alt="Kedarnath temple" fill sizes="(min-width:1024px) 280px, 45vw" className="object-cover" />
          </div>
          <div className="relative mb-10 aspect-[3/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand">
            <Image src={IMAGES.shikara} alt="Shikara boats on Dal Lake, Srinagar" fill sizes="(min-width:1024px) 280px, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-sand/70 py-16">
        <div className={container}>
          <SectionHeading eyebrow="Why choose us" title="What you can expect from us" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <li key={r.title} className="rounded-3xl border border-line bg-white p-6">
                <span className="grid size-9 place-items-center rounded-full bg-pine-800 text-saffron-300">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-pine-900">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${container} grid gap-12 py-16 lg:grid-cols-2`}>
        <div>
          <SectionHeading eyebrow="Our services" title="Everything under one roof" />
          <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {allServices.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-ink">
                <Check className="mt-1 size-4 shrink-0 text-saffron-600" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="Service area" title="Where we operate" />
          <dl className="mt-8 space-y-5">
            {regions.map((r) => (
              <div key={r.id} className="rounded-2xl border border-line bg-white p-5">
                <dt className="font-display text-lg font-semibold text-pine-900">{r.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">
                  {destinations
                    .filter((d) => d.region === r.id)
                    .map((d) => d.name)
                    .join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
