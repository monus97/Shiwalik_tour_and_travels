"use client";

import { useState } from "react";
import { DestinationCard } from "./Cards";
import { destinations, regions, type RegionId } from "@/lib/data";

/**
 * Region tabs. Every panel stays in the HTML (inactive ones are just hidden),
 * so search engines can still read and follow all destination links.
 */
export function DestinationTabs() {
  const [active, setActive] = useState<RegionId>("uttarakhand");

  return (
    <div>
      <div role="tablist" aria-label="Destinations by region" className="flex gap-2 overflow-x-auto pb-2">
        {regions.map((r) => {
          const selected = r.id === active;
          return (
            <button
              key={r.id}
              role="tab"
              id={`tab-${r.id}`}
              aria-selected={selected}
              aria-controls={`panel-${r.id}`}
              onClick={() => setActive(r.id)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${
                selected
                  ? "border-pine-800 bg-pine-800 text-white"
                  : "border-line bg-white text-pine-900 hover:border-pine-500"
              }`}
            >
              {r.label}
              <span className={`ml-2 text-xs font-semibold ${selected ? "text-saffron-300" : "text-muted"}`}>
                {destinations.filter((d) => d.region === r.id).length}
              </span>
            </button>
          );
        })}
      </div>

      {regions.map((r) => (
        <div
          key={r.id}
          role="tabpanel"
          id={`panel-${r.id}`}
          aria-labelledby={`tab-${r.id}`}
          hidden={r.id !== active}
          className="mt-6"
        >
          <p className="mb-6 text-muted">{r.blurb}</p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {destinations
              .filter((d) => d.region === r.id)
              .map((d) => (
                <li key={d.slug}>
                  <DestinationCard dest={d} />
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
