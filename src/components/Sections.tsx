import Link from "next/link";
import { ChevronDown, ChevronRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "./Brand";
import { JsonLd } from "./JsonLd";
import type { Faq } from "@/lib/data";
import { absoluteUrl, site, telHref, whatsappHref } from "@/lib/site";

export const container = "mx-auto max-w-7xl px-4 sm:px-6";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
        light ? "text-saffron-300" : "text-saffron-600"
      }`}
    >
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  action,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
        <h2
          className={`mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl ${
            light ? "text-white" : "text-pine-900"
          }`}
        >
          {title}
        </h2>
        {text && (
          <p className={`mt-3 text-base leading-relaxed ${light ? "text-pine-100/85" : "text-muted"}`}>
            {text}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className={`inline-flex shrink-0 items-center gap-1 self-start rounded-full border px-5 py-2.5 text-sm font-bold transition-colors md:self-auto ${
            light
              ? "border-white/30 text-white hover:bg-white hover:text-pine-900"
              : "border-pine-800 text-pine-800 hover:bg-pine-800 hover:text-white"
          }`}
        >
          {action.label}
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export type Crumb = { name: string; href: string };

export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="contours bg-pine-900 text-white">
      <div className={`${container} py-10 sm:py-14`}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-pine-100/80">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3" aria-hidden="true" />}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="font-semibold text-white">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.href} className="hover:text-white">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-6 max-w-3xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">{title}</h1>
          {text && <p className="mt-4 text-lg leading-relaxed text-pine-100/90">{text}</p>}
        </div>
        {children}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: absoluteUrl(c.href),
          })),
        }}
      />
    </section>
  );
}

export function FaqList({ faqs, withSchema = true }: { faqs: Faq[]; withSchema?: boolean }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} className="group/faq px-5 sm:px-7">
          <summary className="flex items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold text-pine-900">
            <h3>{f.q}</h3>
            <ChevronDown className="faq-chevron size-5 shrink-0 text-saffron-600 transition-transform" aria-hidden="true" />
          </summary>
          <p className="pb-6 pr-8 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </div>
  );
}

export function CtaBand({
  title = "Ready to plan your journey?",
  text = "Tell us your dates and group size. We will send a clear quote with vehicle and stay options — no obligation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className={`${container} py-16`}>
      <div className="contours relative overflow-hidden rounded-[2rem] bg-pine-900 px-6 py-12 text-center sm:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-300">{site.tagline}</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-pine-100/85">{text}</p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={telHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-saffron-500 px-7 py-3.5 font-bold text-pine-950 transition-colors hover:bg-saffron-400 sm:w-auto"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call {site.phoneDisplay}
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-bold text-white transition-colors hover:bg-white hover:text-pine-900 sm:w-auto"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
