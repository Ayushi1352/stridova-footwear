import type { CompanyData, ContactData, EnquiryFormData, ProductItem } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

/**
 * On warm sand. On the left the heading, then "Visit or reach us" and the phone, e-mail, store address and opening
 * hours as white tiles (oxblood icons on pale rose circles, two per row from 640px up). On the right a white card with
 * the message form; `products` fills its "Style" list.
 * Phones and tablets: the heading and details first, the form under them.
 */
export const ContactSection = ({ data, form, products = [], company }: { data?: ContactData; form?: EnquiryFormData; products?: ProductItem[]; company: CompanyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-sand)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`grid gap-10 lg:grid-cols-[1fr_54rem] lg:gap-[6rem] ${sidePadding}`}>
        <div className="min-w-0">
          <SectionTitle data={data} breakAccent />

          <h3 data-reveal className="mt-9 font-sans text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)] lg:mt-[3.6rem] lg:text-[1.15rem]">
            {data.info.title}
          </h3>
          <ul data-reveal className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-[1.8rem] lg:gap-[1.4rem]">
            {company.contactItems.map((item) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-oxblood-soft)] text-[var(--color-oxblood)] transition-colors duration-300 group-hover:bg-[var(--color-oxblood)] group-hover:text-[var(--color-white)] lg:size-[3.4rem]">
                    <Icon name={item.icon} className="size-5 lg:size-[1.5rem]" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-sans text-[0.8rem] font-medium text-[var(--color-text-muted)] lg:text-[1.15rem]">{item.title}</span>
                    <span className="mt-0.5 block whitespace-pre-line font-sans text-[0.95rem] font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-oxblood)] lg:mt-[0.3rem] lg:text-[1.3rem] lg:leading-[1.95rem]">
                      {item.lines.join("\n")}
                    </span>
                  </span>
                </>
              );
              const tile = "group flex h-full items-start gap-4 rounded-[1.25rem] bg-[var(--color-white)] p-4 lg:gap-[1rem] lg:rounded-[1.4rem] lg:p-[1.4rem]";
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className={tile}>
                      {content}
                    </a>
                  ) : (
                    <p className={tile}>{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal className="rounded-[1.5rem] bg-[var(--color-white)] p-6 shadow-[0_2rem_4rem_-2.8rem_var(--color-shadow)] sm:p-9 lg:self-start lg:rounded-[2rem] lg:px-[4rem] lg:py-[3.6rem]">
          <h3 className="font-display text-[1.5rem] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)] sm:text-[1.75rem] lg:text-[2.6rem]">{data.form.title}</h3>
          {form && <EnquiryForm data={form} products={products} />}
        </div>
      </div>
    </section>
  );
};
