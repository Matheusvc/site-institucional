import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { SearchBox } from "@/components/search/search-box";
import { Skeleton } from "@/components/ui/feedback";
import { NOTIFICATIONS } from "@/content/notifications";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { Notifications } from "./notifications";
import { UserMenu } from "./user-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="flex h-16 items-center gap-2 px-3 sm:px-6">
        <MobileNav />
        <div className="shrink-0 lg:hidden">
          <Logo />
        </div>
        <div className="ml-auto hidden w-full max-w-md md:block lg:ml-0">
          <SearchBox size="compact" globalShortcut />
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Link href="/buscar" className="grid size-10 place-items-center rounded-xl text-navy-900 hover:bg-navy-50 md:hidden">
            <Search aria-hidden className="size-5" />
            <span className="sr-only">Buscar</span>
          </Link>
          <Notifications items={NOTIFICATIONS} />
          <Suspense fallback={<Skeleton className="h-10 w-24 rounded-xl" />}>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
