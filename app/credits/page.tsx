import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { imageManifest, seo } from "@/content";
import { Section } from "@/components/ui/Layout";

export const metadata: Metadata = pageMetadata({ ...seo.credits, path: "/credits" });

type LockEntry = {
  source: "pixabay" | "picsum";
  sourceId: number | string;
  pageURL: string;
  author: string;
  authorURL: string;
};

function readLock(): Record<string, LockEntry> {
  const file = path.join(process.cwd(), "content", "images.lock.json");
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file, "utf8")).slots ?? {};
}

export default function CreditsPage() {
  const lock = readLock();
  // Slots marked placeholder: false hold the school's own photo: no stock credit needed.
  const rows = imageManifest.filter((s) => lock[s.id] && s.placeholder);
  return (
    <Section labelledBy="credits-heading">
      <div className="max-w-3xl">
        <p className="eyebrow">Credits</p>
        <h1 id="credits-heading" className="mt-3 text-[2.25rem] sm:text-[3rem]">
          Image credits
        </h1>
        <p className="mt-4 text-lg text-muted">
          Photographs on this site are used under the{" "}
          <a href="https://pixabay.com/service/license-summary/" className="font-bold text-brand underline underline-offset-4">
            Pixabay Content License
          </a>
          . We are grateful to the photographers listed below.
        </p>
      </div>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">Photograph, photographer and source</caption>
          <thead>
            <tr className="border-b-2 border-brand text-sm tracking-wide text-brand uppercase">
              <th scope="col" className="py-3 pr-6 font-bold">Photograph</th>
              <th scope="col" className="py-3 pr-6 font-bold">Photographer</th>
              <th scope="col" className="py-3 font-bold">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((slot) => {
              const e = lock[slot.id];
              return (
                <tr key={slot.id}>
                  <td className="py-3 pr-6">{slot.alt}</td>
                  <td className="py-3 pr-6">
                    {e.authorURL ? (
                      <a href={e.authorURL} className="inline-flex min-h-11 items-center text-brand underline underline-offset-4" rel="noopener noreferrer">
                        {e.author}
                      </a>
                    ) : (
                      e.author
                    )}
                  </td>
                  <td className="py-3">
                    <a href={e.pageURL} className="inline-flex min-h-11 items-center text-brand underline underline-offset-4" rel="noopener noreferrer">
                      {e.source === "pixabay" ? `Pixabay #${e.sourceId}` : "Lorem Picsum"}
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
