"use client";

import React, { useMemo, useState } from "react";
import type { Item, BreakdownCategory } from "../types/items";
import { items as defaultItems } from "../data/items";
import Image from "next/image";

const categories: (BreakdownCategory | "All")[] = [
  "All",
  "Metal Parts",
  "Fabric",
  "Plastic Parts",
  "Chemicals",
  "Rubber Parts",
  "Assorted seeds",
];

export default function ItemList({ items = defaultItems }: { items?: Item[] }) {
  const [category, setCategory] = useState<BreakdownCategory | "All">("All");

  // compute score per item based on selected category
  const scored = useMemo(() => {
    return items
      .map((it) => {
        const breakdown = it.breakdowns.find((b) => b.category === category);
        const score =
          category === "All"
            ? it.breakdowns.reduce((s, b) => s + b.amount, 0) // total if "All"
            : breakdown?.amount ?? 0;
        return { ...it, score };
      })
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  }, [items, category]);

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-4">
        <label className="font-medium text-white">Sort by:</label>
        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value as BreakdownCategory | "All")
          }
          className="border rounded px-3 py-1 text-black bg-white"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <ul className="space-y-3">
        {scored.map((it) => (
          <li key={it.id} className="border rounded p-3 bg-white shadow-sm">
            <div className="flex gap-3 items-center">
              {it.image ? (
                <Image
                  src={it.image}
                  alt={it.name}
                  width={88}
                  height={88}
                  className="rounded"
                />
              ) : (
                <div className="w-12 h-12 bg-zinc-200 rounded" />
              )}
            </div>
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold text-black ">{it.name}</div>
                {it.description && (
                  <div className="text-sm text-zinc-600">{it.description}</div>
                )}
              </div>
              <div className="text-right">
                <div className="font-mono text-lg text-black">{it.score}</div>
                <div className="text-xs text-zinc-500">value</div>
              </div>
            </div>

            <div className="mt-2 text-sm text-zinc-700">
              <strong>Breakdowns:</strong>
              <div className="flex gap-2 flex-wrap mt-1">
                {it.breakdowns.map((b, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-zinc-100 text-xs"
                  >
                    {b.category}: {b.amount}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
