import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

const CALLOUT_TONES = {
  info: "border-accent-200 bg-accent-50 text-navy-900",
  warning: "border-warning-500/40 bg-warning-50 text-ink",
  demo: "border-navy-200 bg-[repeating-linear-gradient(135deg,#f5f7fd_0_10px,#eef1fb_10px_20px)] text-navy-900",
};

export function Callout({ tone = "info", title, children }: { tone?: keyof typeof CALLOUT_TONES; title: string; children?: React.ReactNode }) {
  return (
    <div role="note" className={cn("rounded-xl border px-4 py-3 text-sm", CALLOUT_TONES[tone])}>
      <p className="font-semibold">{title}</p>
      {children && <div className="mt-1 leading-relaxed text-muted">{children}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("animate-shimmer rounded-lg bg-[linear-gradient(90deg,#eef1f6_25%,#f8fafc_50%,#eef1f6_75%)] bg-[length:200%_100%]", className)}
    />
  );
}

export function EmptyState({ title, description, action, icon }: {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line bg-white px-6 py-12 text-center">
      <div className="grid size-12 place-items-center rounded-full bg-navy-50 text-navy-700">{icon ?? <Inbox aria-hidden className="size-6" />}</div>
      <h3 className="mt-4 text-base font-semibold text-navy-900">{title}</h3>
      {description && <div className="mt-1 max-w-md text-sm text-muted">{description}</div>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
