import { cn } from "@/lib/cn";

/** "4 December 2026" — the same visible date format the blog bylines use. */
export function formatLongDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Visible "last updated" line for pages that are maintained rather than published once. */
export function UpdatedOn({ date, className }: { date: string; className?: string }) {
  return (
    <p className={cn("text-sm text-muted", className)}>
      Updated <time dateTime={date}>{formatLongDate(date)}</time>
    </p>
  );
}
