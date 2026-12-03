import type { CompanyData, FaqData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

/**
 * On ivory. From 1024px up the heading on the left with an oxblood card under it (a headset icon, "Not sure about your
 * size?", a short line and a white call button), and the questions on the right. Phones and tablets: the heading,
 * the questions, then the card.
 */
export const FaqSection = ({ data, company }: { data?: FaqData; company: CompanyData }) => {
  if (!data) return null;
  // the call button uses the company phone number, so it is set in one place only
  const contact = company.contactItems.find((item) => item.id === data.help.buttonContactId);

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`grid gap-10 lg:grid-cols-[44rem_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-[7rem] lg:gap-y-[3.6rem] ${sidePadding}`}>
        <SectionTitle data={data} breakAccent />

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <FaqAccordion items={data.items} />
        </div>

        <div
          data-reveal
          className="flex flex-col gap-5 rounded-[1.5rem] bg-[var(--color-oxblood)] p-6 text-[var(--color-white)] sm:flex-row sm:items-center sm:justify-between sm:p-7 lg:flex-col lg:items-start lg:self-end lg:rounded-[1.75rem] lg:p-[2.8rem]"
        >
          <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-[1.6rem]">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-oxblood)] lg:size-[4.8rem]">
              <Icon name={data.help.icon} className="size-6 lg:size-[2.3rem]" strokeWidth={1.7} />
            </span>
            <span>
              <span className="block font-display text-[1.2rem] font-bold tracking-[-0.015em] lg:text-[2.1rem]">{data.help.title}</span>
              <span className="mt-1 block font-sans text-[0.92rem] text-[var(--color-white-70)] lg:mt-[0.5rem] lg:text-[1.35rem]">{data.help.text}</span>
            </span>
          </div>
          <a
            href={contact?.url}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-white)] px-6 font-sans text-[0.95rem] font-bold text-[var(--color-oxblood)] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-ink)] hover:text-[var(--color-white)] lg:h-[4.3rem] lg:gap-[0.7rem] lg:px-[2.2rem] lg:text-[1.3rem]"
          >
            <Icon name={data.help.buttonIcon} className="size-4 lg:size-[1.5rem]" strokeWidth={2} />
            {fill(data.help.buttonText, { phone: contact?.lines[0] ?? "" })}
          </a>
        </div>
      </div>
    </section>
  );
};
