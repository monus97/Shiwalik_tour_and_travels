import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CarFront,
  Check,
  Clock,
  Headset,
  MapPinned,
  MessagesSquare,
  Phone,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wallet,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { PackageCard } from "@/components/Cards";
import { DestinationTabs } from "@/components/DestinationTabs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CtaBand, Eyebrow, FaqList, SectionHeading, container } from "@/components/Sections";
import {
  IMAGES,
  allServices,
  destinations,
  fleet,
  homeFaqs,
  packages,
  popularRoutes,
  reasons,
  themes,
} from "@/lib/data";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Mountain Miles Holiday | Travel Agency & Taxi Service in Dehradun, Uttarakhand",
  },
  description:
    "Book Char Dham Yatra, Uttarakhand, Kashmir and Himachal tour packages with Mountain Miles Holiday, Dehradun. Airport transfers, outstation cabs, Innova Crysta and Tempo Traveller rental. Call +91 91940 98341.",
  alternates: { canonical: "/" },
};

const reasonIcons = [BadgeCheck, Users, CarFront, Wallet, SlidersHorizontal, Clock, Headset];

const steps = [
  {
    icon: MessagesSquare,
    title: "Tell us your plan",
    text: "Call or WhatsApp your dates, pick-up point and number of travellers.",
  },
  {
    icon: Route,
    title: "Get a clear quote",
    text: "We suggest the right route, vehicle and stays, with pricing in writing.",
  },
  {
    icon: MapPinned,
    title: "Travel stress-free",
    text: "Your driver arrives on time and our team stays reachable 24×7.",
  },
];

const enquiryOptions = [
  ...packages.map((p) => p.shortTitle),
  "Airport / Railway Transfer",
  "Outstation Taxi",
  "Local Sightseeing",
  "Tempo Traveller Rental",
  "Custom Tour",
];

export default function HomePage() {
  const featured = packages.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      {/* ------------------------------ Hero ------------------------------ */}
      <section className="contours relative overflow-hidden bg-pine-900 text-white">
        <div className={`${container} grid items-center gap-10 pb-24 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-16`}>
          <div>
            <Eyebrow light>Travel agency &amp; cab service · Dehradun</Eyebrow>
            <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Uttarakhand tours &amp; taxi service,{" "}
              <em className="font-normal text-saffron-300">planned by locals.</em>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pine-100/90">
              Char Dham Yatra, hill-station holidays, Kashmir and Himachal packages, airport transfers
              and outstation cabs — with experienced drivers, clean vehicles and transparent pricing.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tour-packages"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-500 px-7 py-3.5 font-bold text-pine-950 transition-colors hover:bg-saffron-400"
              >
                Explore tour packages
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-bold text-white transition-colors hover:bg-white hover:text-pine-900"
              >
                <WhatsAppIcon className="size-4" />
                Plan my trip on WhatsApp
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-pine-100/90">
              {["Customized packages", "On-time pick-ups", "24×7 support"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-saffron-400" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Arched photo trio */}
          <div className="relative mx-auto grid w-full max-w-lg grid-cols-3 items-end gap-3 sm:gap-4">
            {[
              { src: IMAGES.kashmirLake, alt: "Snow-fed lake in Kashmir", cls: "aspect-[1/2] mb-8" },
              { src: IMAGES.kedarnath, alt: "Kedarnath temple on the Char Dham Yatra", cls: "aspect-[1/2.3]" },
              { src: IMAGES.taj, alt: "Taj Mahal, Agra", cls: "aspect-[1/2] mb-8" },
            ].map((im, i) => (
              <div
                key={im.src}
                className={`relative overflow-hidden rounded-t-[999px] rounded-b-2xl ring-1 ring-white/15 ${im.cls}`}
              >
                <Image
                  src={im.src}
                  alt={im.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 170px, 30vw"
                  className="object-cover"
                />
                {i === 1 && (
                  <span className="absolute inset-x-2 bottom-2 rounded-xl bg-pine-950/80 px-2 py-2 text-center text-[0.7rem] font-bold leading-tight text-white backdrop-blur">
                    Char Dham Yatra
                    <span className="block font-medium text-saffron-300">9 Nights / 10 Days</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Fact strip --------------------------- */}
      <section aria-label="At a glance" className={`${container} relative z-10 -mt-14`}>
        <dl className="grid grid-cols-2 divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-pine-950/10 lg:grid-cols-4 lg:divide-x">
          {[
            { k: `${destinations.length}`, v: "Destinations across North India" },
            { k: `${packages.length}+`, v: "Ready-to-book tour packages" },
            { k: `${fleet.length}`, v: "Vehicle types, Sedan to Tempo Traveller" },
            { k: "24×7", v: "Phone & WhatsApp support" },
          ].map((s) => (
            <div key={s.v} className="flex flex-col-reverse gap-1 p-5 sm:p-6">
              <dt className="text-sm leading-snug text-muted">{s.v}</dt>
              <dd className="font-display text-3xl font-semibold text-pine-800 sm:text-4xl">{s.k}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ------------------------ Featured packages ----------------------- */}
      <section className={`${container} py-16 sm:py-20`}>
        <SectionHeading
          eyebrow="Popular tour packages"
          title="Trips our travellers book the most"
          text="Every itinerary can be customised to your dates, group size, hotel category and budget."
          action={{ label: "All packages", href: "/tour-packages" }}
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((p, i) => (
            <li key={p.slug} className="flex">
              <PackageCard pkg={p} priority={i < 2} />
            </li>
          ))}
        </ul>
      </section>

      {/* ----------------------------- Themes ----------------------------- */}
      <section className="bg-sand/70 py-16 sm:py-20">
        <div className={container}>
          <SectionHeading
            eyebrow="Holiday ideas"
            title="Pick the kind of trip you want"
            text="Pilgrimage, family time, a honeymoon or a weekend with friends — start with a theme and we will shape the plan."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map((t) => (
              <li key={t.title}>
                <Link
                  href={t.href}
                  className="group flex items-center gap-4 rounded-3xl border border-line bg-white p-3 pr-5 transition-shadow hover:shadow-lg hover:shadow-pine-950/10"
                >
                  <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-sand">
                    <Image src={t.image} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xl font-semibold text-pine-900">{t.title}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{t.text}</span>
                  </span>
                  <ArrowRight
                    className="ml-auto size-5 shrink-0 text-saffron-600 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* -------------------------- Destinations -------------------------- */}
      <section className={`${container} py-16 sm:py-20`}>
        <SectionHeading
          eyebrow="Top destinations by region"
          title="Where would you like to go?"
          text="Taxi service and tour packages for 25 destinations in Uttarakhand, Jammu & Kashmir, Himachal Pradesh, Delhi and Agra."
          action={{ label: "All destinations", href: "/destinations" }}
        />
        <div className="mt-8">
          <DestinationTabs />
        </div>
      </section>

      {/* ------------------------------ Fleet ----------------------------- */}
      <section className="contours bg-pine-900 py-16 text-white sm:py-20">
        <div className={container}>
          <SectionHeading
            light
            eyebrow="Taxi service in Dehradun"
            title="A vehicle for every group size"
            text="Airport and railway transfers, local sightseeing, outstation trips and multi-day yatra — all in clean, well-maintained cabs."
            action={{ label: "Taxi service details", href: "/taxi-service" }}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {fleet.map((v) => (
              <li key={v.name} className="rounded-3xl border border-white/12 bg-white/[0.06] p-5">
                <CarFront className="size-7 text-saffron-300" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold">{v.name}</h3>
                <p className="mt-0.5 text-xs text-pine-100/75">{v.models}</p>
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
                  <Users className="size-4 text-saffron-300" aria-hidden="true" />
                  {v.seats}
                </p>
                <p className="mt-2 text-sm leading-snug text-pine-100/85">{v.bestFor}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-3xl border border-white/12 bg-pine-950/50 p-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-saffron-300">
              Popular taxi routes from Dehradun
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {popularRoutes.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/destinations/${r.slug}`}
                    className="inline-block rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-saffron-400 hover:text-saffron-300"
                  >
                    {r.from} to {r.to} taxi
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --------------------------- Why choose us ------------------------ */}
      <section className={`${container} py-16 sm:py-20`}>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Why choose us</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-pine-900 sm:text-4xl">
              Seven reasons travellers trust Mountain Miles Holiday
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              We are based in Dehradun and work on these routes every day. That local knowledge is what
              keeps your trip safe, comfortable and on schedule.
            </p>
            <a
              href={telHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine-800 px-6 py-3 font-bold text-white transition-colors hover:bg-pine-700"
            >
              <Phone className="size-4" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r, i) => {
              const Icon = reasonIcons[i] ?? ShieldCheck;
              return (
                <li
                  key={r.title}
                  className={`rounded-3xl border border-line bg-white p-6 ${i === 0 ? "sm:col-span-2" : ""}`}
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-saffron-100 text-saffron-700">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-pine-900">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* --------------------------- How it works ------------------------- */}
      <section className="bg-sand/70 py-16 sm:py-20">
        <div className={`${container} grid gap-12 lg:grid-cols-2`}>
          <div>
            <SectionHeading
              eyebrow="How booking works"
              title="Three simple steps to your trip"
            />
            <ol className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-pine-800 text-saffron-300">
                    <s.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-saffron-600">Step {i + 1}</p>
                    <h3 className="font-display text-xl font-semibold text-pine-900">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="mt-12 text-xs font-bold uppercase tracking-[0.16em] text-pine-800">
              Everything we offer
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {allServices.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <EnquiryForm options={enquiryOptions} />
        </div>
      </section>

      {/* ------------------------------ About ----------------------------- */}
      <section className={`${container} py-16 sm:py-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand">
              <Image
                src={IMAGES.meadow}
                alt="Himalayan meadow in Uttarakhand"
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-2 w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-lg sm:-right-6 sm:w-48">
              <div className="relative aspect-square">
                <Image src={IMAGES.gangaAarti} alt="Ganga Aarti at Haridwar" fill sizes="192px" className="object-cover" />
              </div>
            </div>
          </div>
          <div>
            <Eyebrow>About Mountain Miles Holiday</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-pine-900 sm:text-4xl">
              Your trusted travel agency and cab service in Dehradun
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
                solo travellers, families, groups and corporate trips. Whether you are planning a
                pilgrimage, a family vacation, a honeymoon, an adventure trip or a weekend getaway, we are
                committed to safe, comfortable and memorable travel with transparent pricing and
                professional service.
              </p>
            </div>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-bold text-pine-800 underline-offset-4 hover:underline"
            >
              More about us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------- FAQ ------------------------------ */}
      <section className="bg-sand/70 py-16 sm:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div>
            <Eyebrow>Frequently asked questions</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-pine-900 sm:text-4xl">
              Good to know before you book
            </h2>
            <p className="mt-4 text-muted">
              Can&apos;t find your answer? Call or WhatsApp us any time — we are happy to help.
            </p>
          </div>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
