import Link from "next/link";
import { Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "./Brand";
import { telHref, whatsappHref } from "@/lib/site";

/** Sticky action bar on phones, floating WhatsApp button on larger screens. */
export function FloatingCta() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] text-xs font-bold backdrop-blur md:hidden">
        <a href={telHref} className="flex flex-col items-center gap-1 py-2.5 text-pine-900">
          <Phone className="size-5" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-line py-2.5 text-[#128a3e]"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <Link href="/contact#enquiry" className="flex flex-col items-center gap-1 bg-saffron-500 py-2.5 text-pine-950">
          <Send className="size-5" aria-hidden="true" />
          Get Quote
        </Link>
      </div>

      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#1faa53] py-3 pl-4 pr-5 text-sm font-bold text-white shadow-lg shadow-pine-950/25 transition-transform hover:-translate-y-0.5 md:flex"
      >
        <WhatsAppIcon className="size-5" />
        Chat on WhatsApp
      </a>
    </>
  );
}
