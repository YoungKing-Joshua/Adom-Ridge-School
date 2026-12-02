/** Banner shown on the enquiry form and its success states while delivery isn't set up. */
export function DemoNotice({ text, className = "" }: { text?: string; className?: string }) {
  if (!text) return null;
  return (
    <p className={`rounded-btn border-2 border-dashed border-terracotta-ink bg-ivory px-4 py-3 text-[0.9375rem] font-medium text-text ${className}`}>
      {text}
    </p>
  );
}
