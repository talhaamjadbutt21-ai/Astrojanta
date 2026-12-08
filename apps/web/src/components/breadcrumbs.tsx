import Link from "next/link";
import { cn } from "@/lib/cn";

export type Crumb = { href: string; label: string };

/**
 * Visible breadcrumb trail. `trail` holds the ancestors (Home first); `current` is the page itself
 * and is rendered as plain text. Pair it with `breadcrumbJsonLd` from lib/site for the structured data.
 */
export function Breadcrumbs({
  trail = [{ href: "/", label: "Home" }],
  current,
  className,
}: {
  trail?: Crumb[];
  current: string;
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-muted", className)}>
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map((c) => (
          <li key={c.href} className="flex items-center gap-2">
            <Link href={c.href} className="hover:text-ink">
              {c.label}
            </Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}
