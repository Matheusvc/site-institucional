"use client";

import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NotificationItem } from "@/content/notifications";

export function Notifications({ items }: { items: NotificationItem[] }) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="relative grid size-10 place-items-center rounded-xl text-navy-900 hover:bg-navy-50">
        <Bell aria-hidden className="size-5" />
        {items.length > 0 && <span aria-hidden className="absolute top-2 right-2 size-2 rounded-full bg-danger-600 ring-2 ring-white" />}
        <span className="sr-only">Notificações ({items.length})</span>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align="end" sideOffset={8} className="z-50 w-[22rem] max-w-[92vw] rounded-2xl bg-white p-2 shadow-[var(--shadow-lift)] ring-1 ring-line">
          <DropdownMenu.Label className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wide text-subtle uppercase">Notificações</DropdownMenu.Label>
          {items.map((item) => (
            <DropdownMenu.Item key={item.id} asChild>
              <Link href={item.href} className="flex gap-3 rounded-xl px-3 py-2.5 outline-none data-[highlighted]:bg-navy-50">
                <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", item.tone === "prazo" ? "bg-warning-500" : "bg-accent-500")} />
                <span>
                  <span className="block text-sm font-semibold text-navy-900">{item.title}</span>
                  <span className="block text-xs text-muted">{item.description}</span>
                  <span className="mt-0.5 block text-[11px] text-subtle">{item.date}</span>
                </span>
              </Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1 h-px bg-line" />
          <DropdownMenu.Item asChild>
            <Link href="/noticias" className="block rounded-xl px-3 py-2 text-sm font-semibold text-accent-700 outline-none data-[highlighted]:bg-navy-50">
              Ver todos os comunicados
            </Link>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
