import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { type Destination, type TourPackage, durationLabel } from "@/lib/data";

export function PackageCard({ pkg, priority = false }: { pkg: TourPackage; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-xl hover:shadow-pine-950/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={pkg.image}
          alt={`${pkg.shortTitle} tour package`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-pine-950/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
          <CalendarDays className="size-3.5 text-saffron-300" aria-hidden="true" />
          {durationLabel(pkg)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-pine-900">
          <Link href={`/tour-packages/${pkg.slug}`} className="after:absolute after:inset-0">
            {pkg.shortTitle}
          </Link>
        </h3>
        <p className="mt-2 flex items-start gap-1.5 text-[0.82rem] font-medium text-saffron-700">
          <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {pkg.route.slice(0, 4).join(" → ")}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{pkg.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-xs font-semibold text-muted">Starts from {pkg.startCity.split(" / ")[0]}</span>
          <span className="flex items-center gap-1 text-sm font-bold text-pine-700 group-hover:text-saffron-600">
            View itinerary
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function DestinationCard({ dest }: { dest: Destination }) {
  return (
    <Link
      href={`/destinations/${dest.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-pine-900"
    >
      <Image
        src={dest.image}
        alt={`${dest.name}, ${dest.state}`}
        fill
        sizes="(min-width: 1024px) 230px, (min-width: 640px) 30vw, 45vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-pine-950 via-pine-950/25 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-4 text-center">
        <span className="block font-display text-xl font-semibold text-white">{dest.name}</span>
        <span className="mt-0.5 block text-xs text-pine-100/90">{dest.tagline}</span>
      </span>
    </Link>
  );
}
