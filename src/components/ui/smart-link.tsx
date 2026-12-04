import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { opensNewTab, isProtocolLink } from "@/lib/utils";

interface SmartLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
  iconClassName?: string;
  newTabHint?: string;
}

export function SmartLink({ href, children, className, showIcon = false, iconClassName = "size-4 shrink-0", newTabHint = "abre em nova aba" }: SmartLinkProps) {
  if (opensNewTab(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        {showIcon && <ArrowUpRight aria-hidden className={iconClassName} />}
        <span className="sr-only"> ({newTabHint})</span>
      </a>
    );
  }
  if (isProtocolLink(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
