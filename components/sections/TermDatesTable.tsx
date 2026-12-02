import { termCalendar } from "@/content";
import { formatDate } from "@/lib/format";

/** Term dates as clean rows with hairline dividers. Stacks on phones. */
export function TermDatesTable() {
  return (
    <>
      <table className="hidden w-full border-collapse text-left md:table">
        <caption className="sr-only">Term dates for the {termCalendar.academicYear} academic year</caption>
        <thead>
          <tr className="border-b-2 border-brand text-sm tracking-wide text-brand uppercase">
            <th scope="col" className="py-3 pr-6 font-bold">Term</th>
            <th scope="col" className="py-3 pr-6 font-bold">Starts</th>
            <th scope="col" className="py-3 pr-6 font-bold">Ends</th>
            <th scope="col" className="py-3 font-bold">Mid-term break</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {termCalendar.terms.map((t) => (
            <tr key={t.term}>
              <th scope="row" className="py-4 pr-6 font-display text-lg font-semibold text-brand">{t.term}</th>
              <td className="py-4 pr-6">
                <time dateTime={t.starts}>{formatDate(t.starts, { weekday: "short" })}</time>
              </td>
              <td className="py-4 pr-6">
                <time dateTime={t.ends}>{formatDate(t.ends, { weekday: "short" })}</time>
              </td>
              <td className="py-4 text-muted">{t.midTerm ?? "None"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="divide-y divide-border border-y border-border md:hidden">
        {termCalendar.terms.map((t) => (
          <div key={t.term} className="py-4">
            <dt className="font-display text-lg font-semibold text-brand">{t.term}</dt>
            <dd className="mt-1">
              <time dateTime={t.starts}>{formatDate(t.starts, { weekday: "short" })}</time> to{" "}
              <time dateTime={t.ends}>{formatDate(t.ends, { weekday: "short" })}</time>
            </dd>
            {t.midTerm && <dd className="text-[0.9375rem] text-muted">Mid-term: {t.midTerm}</dd>}
          </div>
        ))}
      </dl>
    </>
  );
}
