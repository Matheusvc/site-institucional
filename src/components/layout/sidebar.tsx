import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { SYSTEMS } from "@/content/systems";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";

const SIDEBAR_SYSTEMS = SYSTEMS.slice(0, 4);

export function Sidebar() {
  return (
    <aside className="hidden border-r border-line bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
      <div className="px-5 pt-5 pb-4">
        <Logo />
      </div>
      <nav aria-label="Menu principal" className="flex-1 overflow-y-auto px-3 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <NavLinks />
        <div className="mt-6 border-t border-line pt-4">
          <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-subtle uppercase">Sistemas oficiais</p>
          <ul className="space-y-0.5">
            {SIDEBAR_SYSTEMS.map((system) => (
              <li key={system.id}>
                <SmartLink
                  href={system.url}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] text-muted hover:bg-navy-50 hover:text-navy-900"
                >
                  <Icon name={system.icon} className="size-4 text-navy-400" />
                  {system.name}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
}
