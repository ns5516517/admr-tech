import { cn } from "@/lib/utils";

export function SiteLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex flex-col leading-none opacity-0 select-none",
        className
      )}
    >
      <span className="font-display text-2xl font-bold tracking-tight text-foreground">
        ADM<span className="text-primary">R</span>
      </span>
      <span className="text-[9px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
        Technologies
      </span>
    </span>
  );
}
