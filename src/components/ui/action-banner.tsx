import { SmartLink } from "./smart-link";

export function ActionBanner({ icon: BannerIcon, title, description, href, action, newTabHint }: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  description: string;
  href: string;
  action: string;
  newTabHint?: string;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-navy-900 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <BannerIcon aria-hidden className="size-8 shrink-0 text-accent-200" />
        <div>
          <p className="text-lg font-bold">{title}</p>
          <p className="text-sm text-navy-100">{description}</p>
        </div>
      </div>
      <SmartLink
        href={href}
        showIcon
        newTabHint={newTabHint}
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-navy-900 hover:bg-navy-50"
      >
        {action}
      </SmartLink>
    </div>
  );
}
