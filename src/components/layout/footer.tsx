import { SmartLink } from "@/components/ui/smart-link";
import { FOOTER_COLUMNS, SOCIAL_LINKS } from "@/content/institutional";
import type { LinkItem } from "@/lib/domain/types";
import { Logo } from "./logo";

function FooterColumn({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <div>
      <h2 className="font-semibold text-navy-900">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <SmartLink href={link.url} className="text-muted hover:text-navy-900 hover:underline">
              {link.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 text-sm sm:px-6 md:grid-cols-[1fr_auto_auto] md:gap-16 lg:px-8">
        <Logo variant="full" />
        {FOOTER_COLUMNS.map((column) => (
          <FooterColumn key={column.title} {...column} />
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Protótipo. Solicitações e pagamentos são feitos nos sistemas oficiais da Ceuma.</p>
          <ul className="flex gap-4" aria-label="Redes sociais">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <SmartLink href={link.url} className="hover:text-navy-900 hover:underline">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
