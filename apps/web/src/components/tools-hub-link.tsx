import Link from "next/link";

/** Contextual pointer back to the /tools hub from individual calculator pages. */
export function ToolsHubLink({ className }: { className?: string }) {
  return (
    <Link href="/tools" className={className ?? "text-gold-200 underline underline-offset-4 hover:text-gold-400"}>
      Sabhi free tools dekhein
    </Link>
  );
}
