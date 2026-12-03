import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { sidePadding } from "@/components/ui/sectionSpace";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";

/** The round stamp in the photo's top-right corner: the text runs around a circle that turns slowly, the shoe icon stays */
const Stamp = ({ text }: { text: string }) => (
  <span className="absolute right-2.5 top-2.5 grid size-[4.25rem] place-items-center rounded-full bg-[var(--color-glass)] backdrop-blur-md sm:right-4 sm:top-4 sm:size-[5.5rem] lg:right-[2.4rem] lg:top-[2.4rem] lg:size-[10.5rem]">
    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
      <path id="hero-stamp-circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" fill="none" />
      <text className="fill-[var(--color-ink)] font-sans text-[0.56rem] font-bold uppercase tracking-[0.12em]">
        <textPath href="#hero-stamp-circle" textLength="230" lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
    <span className="grid size-7 place-items-center rounded-full bg-[var(--color-oxblood)] text-[var(--color-white)] sm:size-9 lg:size-[4.2rem]">
      <Icon name="TbShoe" className="size-4 sm:size-5 lg:size-[2.1rem]" strokeWidth={1.7} />
    </span>
  </span>
);

/**
 * On warm sand under the header. On the left a small pill ("New season collection"), the large two-line title (the
 * second line in oxblood), the text, the two buttons ("Shop Bestsellers" in oxblood, "Contact Us" outlined)
 * and, at the bottom, three figures split by thin lines. On the right the sneaker photo in a large rounded frame with a
 * slowly turning stamp in its top-right corner and a white "Bestseller" card with the name and price at the bottom-left.
 * From 1024px up the hero is exactly one screen tall (at most 75rem) and the photo is as tall as the text column.
 * Phones and tablets: the text, the buttons and the figures stacked, then the photo.
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-sand)] lg:flex lg:h-[min(100svh,75rem)] lg:min-h-[48rem] lg:flex-col">
      <div
        className={`grid gap-10 pb-12 pt-24 sm:gap-12 sm:pb-16 sm:pt-32 lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_50rem] lg:gap-[6rem] lg:pb-[6.5rem] lg:pt-[8.4rem] ${sidePadding}`}
      >
        <div data-reveal className="flex flex-col lg:justify-between lg:py-[1.2rem]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-white)] px-3.5 py-1.5 font-sans text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[var(--color-ink)] lg:gap-[0.7rem] lg:px-[1.3rem] lg:py-[0.65rem] lg:text-[1.1rem]">
              <span aria-hidden="true" className="size-2 rounded-full bg-[var(--color-oxblood)] lg:size-[0.6rem]" />
              {data.label}
            </p>
            <h1 className="mt-5 font-display text-[length:min(3.1rem,calc((100vw-2rem)/6.4))] font-extrabold leading-[1.1] tracking-[-0.035em] text-[var(--color-ink)] sm:text-[4.9rem] lg:mt-[2rem] lg:text-[6.6rem] lg:leading-[7.3rem]">
              <span className="block">{data.titleTop}</span>
              <span className="block text-[var(--color-oxblood)]">{data.titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-[34rem] font-sans text-[1rem] leading-[1.7] text-[var(--color-text-soft)] sm:text-[1.1rem] lg:mt-[2rem] lg:max-w-[50rem] lg:text-[1.5rem] lg:leading-[2.4rem]">
              {data.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 lg:mt-[2.6rem] lg:gap-[1.2rem]">
              <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
                {data.primaryButton.text}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
              </a>
              <a href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
                {data.secondaryButton.text}
              </a>
            </div>
          </div>

          <dl className="mt-9 grid max-w-[34rem] grid-cols-3 border-t border-[var(--color-border-strong)] pt-5 lg:mt-[3rem] lg:max-w-[54rem] lg:border-t-[0.0625rem] lg:pt-[2rem]">
            {data.stats.map((stat, index) => (
              <div key={stat.id} className={`flex flex-col-reverse justify-end ${index > 0 ? "border-l border-[var(--color-border-strong)] pl-3 sm:pl-5 lg:border-l-[0.0625rem] lg:pl-[2.2rem]" : ""}`}>
                <dt className="mt-1 font-sans text-[0.78rem] font-medium text-[var(--color-text-muted)] sm:text-[0.9rem] lg:mt-[0.5rem] lg:text-[1.2rem]">{stat.label}</dt>
                <dd className="whitespace-nowrap font-display text-[length:min(1.45rem,calc((100vw-2rem)/15))] font-bold leading-none tracking-[-0.02em] text-[var(--color-ink)] sm:text-[2.1rem] lg:text-[3rem]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:rounded-[2rem]">
          <Image src={data.image} alt={data.imageAlt} fill preload quality={90} sizes="(min-width: 1920px) 800px, (min-width: 1024px) 42vw, 92vw" className="object-cover" />
          <Stamp text={data.stamp} />
          <p className="absolute bottom-2.5 left-2.5 flex flex-col rounded-xl bg-[var(--color-white)] px-3 py-2 sm:rounded-2xl shadow-[0_1.4rem_2.8rem_-1.6rem_var(--color-shadow-strong)] sm:bottom-4 sm:left-4 sm:px-4 sm:py-2.5 lg:bottom-[2.4rem] lg:left-[2.4rem] lg:rounded-[1.2rem] lg:px-[2rem] lg:py-[1.6rem]">
            <span className="w-fit rounded-full bg-[var(--color-mustard)] px-2 py-0.5 font-sans text-[0.58rem] sm:text-[0.62rem] font-bold uppercase tracking-[0.12em] text-[var(--color-ink)] lg:px-[0.9rem] lg:py-[0.35rem] lg:text-[0.95rem]">
              {data.card.label}
            </span>
            <span className="mt-1 font-display text-[0.88rem] font-bold sm:mt-1.5 tracking-[-0.01em] text-[var(--color-ink)] sm:text-[1rem] lg:mt-[0.8rem] lg:text-[1.85rem]">{data.card.title}</span>
            <span className="mt-0.5 font-sans text-[0.8rem] font-bold text-[var(--color-oxblood)] sm:text-[0.88rem] lg:mt-[0.3rem] lg:text-[1.4rem]">{data.card.price}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
