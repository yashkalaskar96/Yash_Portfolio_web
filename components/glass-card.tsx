import { cn } from "@/lib/utils";

type GlassCardProps = React.ComponentProps<"div">;

/**
 * Surface with subtle translucency for grouped content.
 * Prefer semantic cards for interactive collections.
 */
export function GlassCard({ className, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "group/glass relative overflow-hidden rounded-xl border border-border/60 bg-background/70 p-6 shadow-sm backdrop-blur-md",
        "dark:bg-card/60",
        className,
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover/glass:opacity-100 group-hover/glass:animate-[sheen-sweep_1s_ease]"
      />
    </div>
  );
}
