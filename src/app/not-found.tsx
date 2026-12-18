import Link from "next/link";
import { container } from "@/components/Sections";

export default function NotFound() {
  return (
    <section className={`${container} py-28 text-center`}>
      <p className="font-display text-7xl font-semibold text-saffron-500">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-pine-900">This road doesn&apos;t go anywhere</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        The page you are looking for has moved or never existed. Let&apos;s get you back on route.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/" className="rounded-full bg-pine-800 px-7 py-3 font-bold text-white hover:bg-pine-700">
          Back to home
        </Link>
        <Link href="/tour-packages" className="rounded-full border border-pine-800 px-7 py-3 font-bold text-pine-800 hover:bg-pine-800 hover:text-white">
          Browse tour packages
        </Link>
      </div>
    </section>
  );
}
