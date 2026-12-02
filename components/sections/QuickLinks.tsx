import Link from "next/link";
import type { HomeContent } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Layout";

/** Four parent tasks on an ivory panel, pulled up over the hero's bottom edge on desktop. */
export function QuickLinks({ content }: { content: HomeContent["quickLinks"] }) {
  return (
    <div className="relative z-10 bg-ivory pb-4 lg:bg-transparent lg:pb-0">
      <Container>
        <nav
          aria-label={content.heading}
          className="mt-6 rounded-card border border-border bg-ivory shadow-panel lg:-mt-14"
        >
          <ul className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {content.items.map((item, i) => (
              <li
                key={item.href}
                className={`${i % 2 === 1 ? "sm:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l" : ""
                } border-border`}
              >
                <Link
                  href={item.href}
                  className="group flex h-full items-start gap-4 p-5 transition-colors hover:bg-white sm:p-6 lg:first:rounded-l-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-white text-brand transition-colors group-hover:border-brand">
                    <Icon name={item.icon} className="h-[22px] w-[22px]" />
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 font-bold text-brand">
                      {item.label}
                      <Icon
                        name="arrow-right"
                        className="h-4 w-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{item.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </div>
  );
}
