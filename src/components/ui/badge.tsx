import { cn } from "@/lib/utils";
import type { ValidationStatus } from "@/lib/domain/types";

const TONES = {
  neutral: "bg-slate-100 text-slate-700",
  navy: "bg-navy-50 text-navy-800",
  accent: "bg-accent-50 text-accent-700",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  danger: "bg-danger-50 text-danger-700",
} as const;

export type BadgeTone = keyof typeof TONES;

export function Badge({ tone = "neutral", className, ...props }: React.ComponentProps<"span"> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", TONES[tone], className)}
      {...props}
    />
  );
}

export function ValidationBadge({ status }: { status: ValidationStatus }) {
  if (status === "verificado") return null;
  return (
    <Badge tone="warning" title="Regra ainda não publicada pela Ceuma — confirme na Central de Atendimento">
      <span aria-hidden className="size-1.5 rounded-full bg-warning-500" /> A confirmar
    </Badge>
  );
}
