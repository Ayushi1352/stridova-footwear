"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * The questions as rounded cards. One answer is open at a time (the first one to start with): its card turns white with
 * a soft shadow, the round "+" turns oxblood and into an "×", and the answer slides open under the question (grid row
 * 0fr → 1fr, so it opens at its own height).
 */
export const FaqAccordion = ({ items }: { items: FaqItem[] }) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <ul data-reveal className="flex flex-col gap-3 lg:gap-[1.2rem]">
      {items.map((item) => {
        const expanded = open === item.id;
        const buttonId = `${baseId}-${item.id}-question`;
        const panelId = `${baseId}-${item.id}-answer`;
        return (
          <li
            key={item.id}
            className={`rounded-[1.25rem] border transition-[background-color,border-color,box-shadow] duration-300 lg:rounded-[1.5rem] lg:border-[0.0625rem] ${
              expanded
                ? "border-[var(--color-border)] bg-[var(--color-white)] shadow-[0_1.6rem_3rem_-2.4rem_var(--color-shadow-strong)]"
                : "border-[var(--color-border)] bg-[var(--color-bg-sand)] hover:border-[var(--color-border-strong)]"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : item.id)}
                className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 lg:gap-[2rem] lg:px-[2.4rem] lg:py-[1.9rem]"
              >
                <span className="flex-1 font-display text-[1.05rem] font-bold leading-snug tracking-[-0.015em] text-[var(--color-ink)] sm:text-[1.15rem] lg:text-[1.75rem]">{item.question}</span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 lg:size-[3.2rem] ${
                    expanded ? "rotate-45 bg-[var(--color-oxblood)] text-[var(--color-white)]" : "bg-[var(--color-white)] text-[var(--color-ink)] group-hover:text-[var(--color-oxblood)]"
                  }`}
                >
                  <Icon name="TbPlus" className="size-4 lg:size-[1.5rem]" strokeWidth={2.2} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className={`min-h-0 overflow-hidden transition-[visibility] duration-500 ${expanded ? "visible" : "invisible"}`}>
                <p className="px-5 pb-5 pr-12 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] sm:px-6 sm:pr-16 lg:px-[2.4rem] lg:pb-[2rem] lg:pr-[6rem] lg:text-[1.35rem] lg:leading-[2.2rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
