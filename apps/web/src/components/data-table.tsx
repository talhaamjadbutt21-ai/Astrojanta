import { BlogText } from "./blog-text";

/**
 * Shared table used by blog posts, tool guides and the AI astrologer page.
 * Cells are plain strings and may contain [text](/path) inline links.
 */
export function DataTable({
  head,
  rows,
  rowHeader = false,
  caption,
}: {
  /** Column headers. Omit for a label/value table that needs no header row. */
  head?: string[];
  rows: string[][];
  /** Render the first cell of each row as a `<th scope="row">` (label/value and comparison tables). */
  rowHeader?: boolean;
  caption?: string;
}) {
  return (
    <div className="glass mt-6 overflow-x-auto rounded-2xl">
      <table className="w-full text-left text-sm">
        {caption && <caption className="px-4 pt-4 text-left text-sm text-muted">{caption}</caption>}
        {head && (
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold text-ink">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-white/8">
              {r.map((c, i) =>
                rowHeader && i === 0 ? (
                  <th key={c} scope="row" className="px-4 py-3 text-left font-semibold text-ink">
                    <BlogText text={c} />
                  </th>
                ) : (
                  <td key={c} className="px-4 py-3 text-muted">
                    <BlogText text={c} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
