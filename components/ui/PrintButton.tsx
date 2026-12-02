"use client";

import { buttonClass } from "./ButtonLink";
import { Icon } from "./Icon";

export function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={buttonClass("accent")}>
      <Icon name="download" className="h-5 w-5" />
      {label}
    </button>
  );
}
