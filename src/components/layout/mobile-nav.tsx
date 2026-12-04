"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="grid size-10 shrink-0 place-items-center rounded-xl text-navy-900 hover:bg-navy-50 lg:hidden">
        <Menu aria-hidden className="size-5" />
        <span className="sr-only">Abrir menu</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-950/50 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[86vw] max-w-sm flex-col bg-white shadow-xl focus:outline-none">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <Logo />
            <Dialog.Close className="grid size-10 place-items-center rounded-xl hover:bg-navy-50">
              <X aria-hidden className="size-5" />
              <span className="sr-only">Fechar menu</span>
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Menu principal</Dialog.Title>
          <Dialog.Description className="sr-only">Navegue pelas seções do MEU CEUMA</Dialog.Description>
          <nav aria-label="Menu principal" className="flex-1 overflow-y-auto p-3">
            <NavLinks onNavigate={() => setOpen(false)} />
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
