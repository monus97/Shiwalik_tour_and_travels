/**
 * Single source of truth for business details.
 * Update phone, email, address or social links here and the whole site follows.
 */
export const site = {
  name: "Mountain Miles Holiday",
  shortName: "Mountain Miles",
  tagline: "Every Journey, A Beautiful Memory",
  url: "https://mountainmilesholiday.com",
  description:
    "Mountain Miles Holiday is a trusted travel agency and taxi service in Dehradun, Uttarakhand. Book Char Dham Yatra packages, Uttarakhand, Kashmir and Himachal tours, airport transfers and outstation cabs with experienced drivers and transparent pricing.",
  phoneDisplay: "+91 91940 98341",
  phoneE164: "+919194098341",
  whatsapp: "919194098341",
  // TODO: confirm the official company email address.
  email: "info@mountainmilesholiday.com",
  address: {
    street: "GMS Road",
    city: "Dehradun",
    state: "Uttarakhand",
    country: "IN",
    full: "GMS Road, Dehradun, Uttarakhand, India",
  },
  geo: { lat: 30.3165, lng: 78.0322 },
  hours: "Open 24 hours, 7 days a week",
  copyrightYear: 2026,
  ogImage: "/images/kedarnath.webp",
} as const;

export const telHref = `tel:${site.phoneE164}`;
export const mailHref = `mailto:${site.email}`;

export function whatsappHref(message?: string) {
  const text =
    message ??
    "Hello Mountain Miles Holiday, I would like to plan a trip. Please share the details.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${site.address.full}`,
)}`;

export function absoluteUrl(path = "/") {
  return `${site.url}${path === "/" ? "" : path}`;
}
