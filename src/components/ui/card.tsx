import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)] ring-1 ring-line/70", className)} {...props} />;
}
