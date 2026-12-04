"use client";

import { Accordion as Primitive } from "radix-ui";
import { ChevronDown } from "lucide-react";

interface AccordionItem {
  question: string;
  answer: React.ReactNode;
  meta?: React.ReactNode;
}

export function Accordion({ items, idPrefix = "faq" }: { items: AccordionItem[]; idPrefix?: string }) {
  return (
    <Primitive.Root type="multiple" className="divide-y divide-line overflow-hidden rounded-xl bg-white ring-1 ring-line">
      {items.map((item, i) => (
        <Primitive.Item key={i} value={String(i)} id={`${idPrefix}-${i}`} className="scroll-mt-28">
          <Primitive.Header asChild>
            <h3>
              <Primitive.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-navy-900 hover:bg-navy-50/60">
                {item.question}
                <ChevronDown aria-hidden className="size-4 shrink-0 text-subtle transition-transform group-data-[state=open]:rotate-180" />
              </Primitive.Trigger>
            </h3>
          </Primitive.Header>
          <Primitive.Content className="px-5 pb-5 text-[15px] leading-relaxed text-muted">
            {item.answer}
            {item.meta && <div className="mt-3 text-xs text-subtle">{item.meta}</div>}
          </Primitive.Content>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
