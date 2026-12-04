import { ArrowUpRight } from "lucide-react";
import { Card } from "./card";
import { SmartLink } from "./smart-link";
import { cn } from "@/lib/utils";
import type { LinkItem } from "@/lib/domain/types";

export function LinkList({ links, icon: LeadingIcon, newTabHint, className }: {
  links: LinkItem[];
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  newTabHint?: string;
  className?: string;
}) {
  return (
    <Card className={cn("divide-y divide-line", className)}>
      {links.map((link) => (
        <LinkRow key={link.url} link={link} icon={LeadingIcon} newTabHint={newTabHint} />
      ))}
    </Card>
  );
}

export function LinkRow({ link, icon: LeadingIcon, newTabHint }: {
  link: LinkItem;
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  newTabHint?: string;
}) {
  return (
    <SmartLink href={link.url} newTabHint={newTabHint} className="group flex items-center gap-3 px-4 py-3 text-sm hover:bg-navy-50/60">
      {LeadingIcon && <LeadingIcon aria-hidden className="size-4 shrink-0 text-accent-700" />}
      <span className="flex-1 text-navy-900">{link.label}</span>
      {!LeadingIcon && <ArrowUpRight aria-hidden className="size-4 shrink-0 text-subtle group-hover:text-accent-700" />}
    </SmartLink>
  );
}
