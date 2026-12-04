import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import emblem from "../../../public/brand/ceuma-emblema.png";
import fullLogo from "../../../public/brand/ceuma-logo.png";

export function Logo({ variant = "compact", className }: { variant?: "compact" | "full"; className?: string }) {
  if (variant === "full") {
    return (
      <Link href="/" className={cn("inline-flex flex-col items-start gap-3 rounded-lg", className)} aria-label="MEU CEUMA 2.0 — Universidade Ceuma, página inicial">
        <Image src={fullLogo} alt="" unoptimized className="h-20 w-auto" />
        <span className="flex flex-col leading-none whitespace-nowrap">
          <span className="text-[15px] font-extrabold tracking-tight text-navy-900">
            MEU CEUMA <span className="text-accent-600">2.0</span>
          </span>
          <span className="mt-1 text-[11px] font-medium text-subtle">Portal do estudante</span>
        </span>
      </Link>
    );
  }
  return (
    <Link href="/" className={cn("group flex items-center gap-2 rounded-lg sm:gap-2.5", className)} aria-label="MEU CEUMA 2.0 — Universidade Ceuma, página inicial">
      <Image src={emblem} alt="" priority unoptimized className="h-8 w-auto shrink-0 sm:h-9" />
      <span className="flex flex-col leading-none whitespace-nowrap max-[359px]:hidden">
        <span className="text-sm font-extrabold tracking-tight text-navy-900 sm:text-[15px]">
          MEU CEUMA <span className="text-accent-600">2.0</span>
        </span>
        <span className="mt-1 text-[11px] font-medium text-subtle">Universidade Ceuma</span>
      </span>
    </Link>
  );
}
