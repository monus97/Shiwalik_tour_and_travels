"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./Brand";
import { site, telHref, whatsappHref } from "@/lib/site";

type Props = {
  /** Options for the "Interested in" dropdown. */
  options: string[];
  /** Pre-selected option, e.g. the package being viewed. */
  defaultInterest?: string;
  heading?: string;
  subheading?: string;
  id?: string;
};

const field =
  "w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[0.95rem] text-ink placeholder:text-muted/70 focus:border-pine-500 focus:outline-none focus:ring-2 focus:ring-pine-500/25";
const label = "mb-1.5 block text-xs font-bold uppercase tracking-wider text-pine-800";

/**
 * Enquiry form that opens WhatsApp with the trip details pre-filled.
 * No server or database needed — the message lands straight on the business number.
 */
export function EnquiryForm({
  options,
  defaultInterest,
  heading = "Get a free quote",
  subheading = "Share your plan and we will reply on WhatsApp with the best price.",
  id = "enquiry",
}: Props) {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const name = get("name");
    const phone = get("phone").replace(/[^\d+]/g, "");
    if (name.length < 2) return setError("Please enter your name.");
    if (phone.replace(/\D/g, "").length < 10)
      return setError("Please enter a valid 10-digit mobile number.");
    setError("");

    const lines = [
      `Hello ${site.name}, I would like a quote.`,
      "",
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Interested in: ${get("interest")}`,
      get("pickup") && `Pick-up city: ${get("pickup")}`,
      get("date") && `Travel date: ${get("date")}`,
      get("travellers") && `Travellers: ${get("travellers")}`,
      get("message") && `Details: ${get("message")}`,
    ].filter(Boolean);

    window.open(whatsappHref(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-line bg-cream p-5 shadow-xl shadow-pine-950/10 sm:p-7"
    >
      <h2 className="font-display text-2xl font-semibold text-pine-900">{heading}</h2>
      <p className="mt-1.5 text-sm text-muted">{subheading}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Your name
          </label>
          <input id={`${id}-name`} name="name" autoComplete="name" required className={field} placeholder="Full name" />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Mobile number
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className={field}
            placeholder="10-digit mobile"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-interest`} className={label}>
            Interested in
          </label>
          <select id={`${id}-interest`} name="interest" defaultValue={defaultInterest ?? options[0]} className={field}>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-date`} className={label}>
            Travel date
          </label>
          <input id={`${id}-date`} name="date" type="date" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-travellers`} className={label}>
            Travellers
          </label>
          <input
            id={`${id}-travellers`}
            name="travellers"
            type="number"
            min={1}
            max={60}
            inputMode="numeric"
            className={field}
            placeholder="e.g. 4"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-pickup`} className={label}>
            Pick-up city
          </label>
          <input id={`${id}-pickup`} name="pickup" className={field} placeholder="Dehradun, Delhi, Haridwar…" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={label}>
            Anything else? <span className="font-medium normal-case tracking-normal text-muted">(optional)</span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={3}
            className={field}
            placeholder="Hotel category, vehicle preference, special requests"
          />
        </div>
      </div>

      <p role="alert" aria-live="polite" className={`text-sm font-semibold text-red-700 ${error ? "mt-4" : ""}`}>
        {error}
      </p>

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-pine-800 px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-pine-700"
      >
        <WhatsAppIcon className="size-5" />
        Send enquiry on WhatsApp
      </button>
      <p className="mt-3 text-center text-sm text-muted">
        Prefer to talk?{" "}
        <a href={telHref} className="inline-flex items-center gap-1 font-bold text-pine-800 underline-offset-4 hover:underline">
          <Phone className="size-3.5" aria-hidden="true" />
          {site.phoneDisplay}
        </a>
      </p>
    </form>
  );
}
