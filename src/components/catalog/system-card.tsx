import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { opensNewTab } from "@/lib/utils";
import type { OfficialSystem } from "@/lib/domain/types";

export function SystemCard({ system, compact }: { system: OfficialSystem; compact?: boolean }) {
  return (
    <SmartLink
      href={system.url}
      className="group flex min-w-0 items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-line transition hover:ring-accent-500"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-50 text-accent-700">
        <Icon name={system.icon} className="size-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-navy-900">{system.name}</span>
        {!compact && <span className="line-clamp-2 block text-xs text-muted">{system.description}</span>}
      </span>
      {opensNewTab(system.url) && <ArrowUpRight aria-hidden className="size-4 shrink-0 text-subtle group-hover:text-accent-700" />}
    </SmartLink>
  );
}
