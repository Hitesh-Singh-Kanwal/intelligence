import { cn } from "@/lib/utils";

export function Timeline({ items, render }) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.id ?? idx} className="flex items-start gap-3">
          <div className="mt-1 flex flex-col items-center">
            <div className="h-2.5 w-2.5 rounded-full bg-accent-theme" />
            {idx < items.length - 1 ? (
              <div className="mt-2 h-full w-px bg-border-muted" />
            ) : (
              <div className="mt-2 h-3 w-px bg-transparent" />
            )}
          </div>
          <div className={cn("min-w-0 flex-1")}>{render(item)}</div>
        </div>
      ))}
    </div>
  );
}

