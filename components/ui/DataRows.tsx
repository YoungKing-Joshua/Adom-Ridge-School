type Row = { label: React.ReactNode; value: React.ReactNode; key?: string };

/**
 * Clean two-column rows with hairline dividers (DESIGN.md: term dates, fees).
 * On phones the label sits above the value, so nothing gets squeezed.
 */
export function DataRows({ rows, labelWidth = "sm:grid-cols-[minmax(9rem,1fr)_2fr]", className = "" }: { rows: Row[]; labelWidth?: string; className?: string }) {
  return (
    <dl className={`divide-y divide-border border-y border-border ${className}`}>
      {rows.map((r, i) => (
        <div key={r.key ?? i} className={`grid gap-1 py-4 sm:gap-6 ${labelWidth}`}>
          <dt className="font-bold text-brand">{r.label}</dt>
          <dd className="text-text">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
