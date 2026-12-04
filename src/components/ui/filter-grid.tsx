"use client";

import { useState } from "react";
import { ChipGroup } from "./chip-group";

const ALL = "todos";

export function FilterGrid({ filters, items, label }: {
  filters: { id: string; label: string }[];
  items: { key: string; group: string; node: React.ReactNode }[];
  label: string;
}) {
  const [active, setActive] = useState(ALL);
  const visible = active === ALL ? items : items.filter((item) => item.group === active);
  const countOf = (id: string) => items.filter((item) => item.group === id).length;
  const options = [
    { id: ALL, label: "Todos", count: items.length },
    ...filters.filter((filter) => countOf(filter.id) > 0).map((filter) => ({ ...filter, count: countOf(filter.id) })),
  ];

  return (
    <div>
      <ChipGroup label={label} options={options} value={active} onChange={setActive} />
      <p role="status" className="sr-only">
        {visible.length} itens exibidos
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <div key={item.key}>{item.node}</div>
        ))}
      </div>
    </div>
  );
}
