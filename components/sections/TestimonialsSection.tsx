import Image from "next/image";
import type { ProductItem, TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { fill } from "@/components/ui/text";

/** A row of mustard stars */
const Stars = ({ count, label, className }: { count: number; label: string; className: string }) => (
  <span role="img" aria-label={label} className="flex gap-0.5 text-[var(--color-mustard)] lg:gap-[0.3rem]">
    {Array.from({ length: count }, (_, n) => (
      <Icon key={n} name="FaStar" className={className} />
    ))}
  </span>
);

/**
 * On warm sand. The heading on the left and the overall rating on the right (a large "4.8", its stars and the number
 * of reviews). Under them the reviews as white cards: the stars and a pale quote mark, the review, the pair the client
 * bought on a rose chip (its name comes from `products`) and, after a thin line, the round photo, the name and the city.
 * From 1024px up three in a row; phones and tablets swipe through them sideways (most of a card on phones, two on tablets).
 */
export const TestimonialsSection = ({ data, products = [] }: { data?: TestimonialsData; products?: ProductItem[] }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-sand)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-[4rem]">
          <SectionTitle data={data} />
          <div data-reveal className="flex items-center gap-4 lg:shrink-0 lg:gap-[1.6rem]">
            <span className="font-display text-[3.2rem] font-extrabold leading-none tracking-[-0.04em] text-[var(--color-ink)] lg:text-[6rem]">{data.rating.toFixed(1)}</span>
            <span className="flex flex-col gap-1.5 lg:gap-[0.6rem]">
              <Stars count={Math.round(data.rating)} label={fill(data.ratingLabel, { stars: data.rating.toFixed(1) })} className="size-4 lg:size-[1.6rem]" />
              <span className="font-sans text-[0.88rem] font-medium text-[var(--color-text-soft)] lg:text-[1.3rem]">{data.ratingText}</span>
            </span>
          </div>
        </div>
      </div>

      <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 [scrollbar-width:none] sm:gap-5 sm:px-6 md:px-8 lg:mt-[3.6rem] lg:grid lg:grid-cols-3 lg:gap-[2.4rem] lg:overflow-visible lg:px-[7rem]">
        {data.items.map((item, index) => {
          const product = products.find((entry) => entry.id === item.productId);
          return (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className="flex w-[86%] shrink-0 snap-center flex-col rounded-[1.5rem] bg-[var(--color-white)] p-6 sm:w-[46%] sm:p-7 lg:w-auto lg:rounded-[1.75rem] lg:p-[2.8rem]"
            >
              <div className="flex items-center justify-between">
                <Stars count={item.stars} label={fill(data.ratingLabel, { stars: item.stars })} className="size-4 lg:size-[1.4rem]" />
                <Icon name="TbQuote" className="size-9 text-[var(--color-oxblood-soft)] lg:size-[3.6rem]" strokeWidth={1.4} />
              </div>
              <blockquote className="mt-4 flex-1 font-sans text-[1rem] leading-[1.7] text-[var(--color-ink)] lg:mt-[1.4rem] lg:text-[1.45rem] lg:leading-[2.35rem]">“{item.quote}”</blockquote>
              {product && (
                <p className="mt-5 w-fit rounded-full bg-[var(--color-oxblood-soft)] px-3 py-1.5 font-sans text-[0.78rem] font-semibold text-[var(--color-oxblood-deep)] lg:mt-[1.8rem] lg:px-[1.1rem] lg:py-[0.5rem] lg:text-[1.1rem]">
                  {data.productLabel}: {product.title}
                </p>
              )}
              <div className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-5 lg:mt-[1.8rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[1.8rem]">
                <span className="relative block size-12 shrink-0 overflow-hidden rounded-full lg:size-[4.6rem]">
                  <Image src={item.image} alt={item.imageAlt} fill quality={90} sizes="(min-width: 1920px) 74px, (min-width: 1024px) 4vw, 3rem" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.05rem] font-bold tracking-[-0.01em] text-[var(--color-ink)] lg:text-[1.55rem]">{item.name}</span>
                  <span className="block font-sans text-[0.85rem] text-[var(--color-text-muted)] lg:text-[1.2rem]">{item.role}</span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
