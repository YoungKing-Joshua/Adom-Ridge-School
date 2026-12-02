import { fees, getStage, termCalendar } from "@/content";
import { formatCedis } from "@/lib/format";

/**
 * Tuition per stage, per term and per year. A real table from tablet up; stacked
 * rows on phones so nothing is squeezed. Used on /admissions and /prospectus.
 */
export function FeeTable({ compact = false }: { compact?: boolean }) {
  const terms = termCalendar.terms.length;
  return (
    <>
      <table className={`hidden w-full border-collapse text-left md:table ${compact ? "text-[0.9375rem]" : ""}`}>
        <caption className="sr-only">
          Tuition fees for {fees.academicYear}, in Ghana cedis
        </caption>
        <thead>
          <tr className="border-b-2 border-brand text-sm tracking-wide text-brand uppercase">
            <th scope="col" className="py-3 pr-6 font-bold">Stage</th>
            <th scope="col" className="py-3 pr-6 text-right font-bold">Per term</th>
            <th scope="col" className="py-3 pr-6 text-right font-bold">Per year</th>
            <th scope="col" className="py-3 font-bold">Included</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {fees.rows.map((r) => (
            <tr key={r.stageId} className="align-top">
              <th scope="row" className="py-5 pr-6 text-left">
                <span className="block font-display text-xl font-semibold whitespace-nowrap text-brand">{getStage(r.stageId).name}</span>
                <span className="text-[0.9375rem] font-normal whitespace-nowrap text-muted">{r.classes}</span>
              </th>
              <td className="py-5 pr-6 text-right font-display text-xl font-semibold whitespace-nowrap text-brand tabular-nums">
                {formatCedis(r.tuitionPerTerm)}
              </td>
              <td className="py-5 pr-6 text-right whitespace-nowrap text-muted tabular-nums">
                {formatCedis(r.tuitionPerTerm * terms)}
              </td>
              <td className="py-5 text-[0.9375rem]">{r.includes.join(" · ")}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones */}
      <ul className="divide-y divide-border border-y border-border md:hidden">
        {fees.rows.map((r) => (
          <li key={r.stageId} className="py-5">
            <div className="flex items-baseline justify-between gap-4">
              <p>
                <span className="block font-display text-xl font-semibold text-brand">{getStage(r.stageId).name}</span>
                <span className="text-[0.9375rem] text-muted">{r.classes}</span>
              </p>
              <p className="text-right">
                <span className="block font-display text-xl font-semibold whitespace-nowrap text-brand">{formatCedis(r.tuitionPerTerm)}</span>
                <span className="text-sm text-muted">per term</span>
              </p>
            </div>
            <p className="mt-2 text-[0.9375rem]">
              <span className="font-bold">Included:</span> {r.includes.join(" · ")}
            </p>
            <p className="mt-1 text-sm text-muted">
              {formatCedis(r.tuitionPerTerm * terms)} per year ({terms} terms)
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
