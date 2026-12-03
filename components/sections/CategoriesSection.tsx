import Image from "next/image";
import type { CategoriesData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";

/**
 * On ivory: the heading, then the four category cards in one row from 1024px up and two per row below. Each card is a
 * tall photo with a dark shade at the bottom and the category's name and line over it; on hover the photo zooms in a
 * little. Phones show the line from 640px up only.
 */
export const CategoriesSection = ({ data }: { data?: CategoriesData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <SectionTitle data={data} />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-[3.6rem] lg:grid-cols-4 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className="group relative aspect-[3/4] overflow-hidden rounded-[1.25rem] lg:rounded-[1.75rem]"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                quality={90}
                sizes="(min-width: 1920px) 400px, (min-width: 1024px) 21vw, 46vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[var(--color-photo-shade)] to-[var(--color-photo-shade-clear)]" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 lg:p-[2rem]">
                <h3 className="font-display text-[1.25rem] font-bold leading-tight tracking-[-0.02em] text-[var(--color-white)] sm:text-[1.6rem] lg:text-[2.5rem]">{item.title}</h3>
                <p className="mt-1 hidden font-sans text-[0.88rem] leading-snug text-[var(--color-white-70)] sm:block lg:mt-[0.5rem] lg:text-[1.25rem]">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
