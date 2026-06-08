import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4l7 8 7-8" />
          <path d="M12 12v8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-mono text-sm font-bold tracking-[0.2em] text-foreground">
          YEIN
        </span>
        <span className="text-[10px] font-medium tracking-[0.3em] text-muted-foreground">
          STORE
        </span>
      </span>
    </span>
  )
}
