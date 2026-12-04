"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { MAIN_NAV } from "@/content/navigation";
import { cn } from "@/lib/utils";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="space-y-0.5">
      {MAIN_NAV.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors",
                active ? "bg-navy-900 text-white shadow-sm" : "text-navy-800 hover:bg-navy-50 hover:text-navy-900",
              )}
            >
              <Icon name={item.icon} className={cn("size-[18px] shrink-0", active ? "text-accent-200" : "text-navy-500 group-hover:text-navy-700")} />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
