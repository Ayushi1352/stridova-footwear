import Image from "next/image";
import type { FeatureItem, WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";

/** One promise: the icon in a round outline, the title in white and the text in soft white */
const Feature = ({ item, mirrored }: { item: FeatureItem; mirrored: boolean }) => (
  <div className={`flex items-start gap-4 lg:gap-[1.8rem] ${mirrored ? "lg:flex-row-reverse lg:text-right" : ""}`}>
    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[var(--color-ink-line)] bg-[var(--color-ink-soft)] text-[var(--color-oxblood-light)] lg:size-[5rem] lg:border-[0.0625rem]">
      <Icon name={item.icon} className="size-6 lg:size-[2.3rem]" strokeWidth={1.6} />
    </span>
    <span className="min-w-0">
      <span className="block font-display text-[1.2rem] font-bold tracking-[-0.015em] text-[var(--color-white)] lg:text-[2rem]">{item.title}</span>
      <span className="mt-1.5 block font-sans text-[0.95rem] leading-[1.65] text-[var(--color-white-70)] lg:mt-[0.6rem] lg:text-[1.35rem] lg:leading-[2.15rem]">{item.text}</span>
    </span>
  </div>
);

/**
 * On espresso, the page's one dark band. The heading centred on top. Under it, from 1024px up, the loafers photo in the
 * middle, square (with a frosted "98% would buy again" chip at its foot), between two promises on each side: the left ones
 * mirrored, so their icons face the photo. Tablets: the photo, then the promises two per row; phones: one per row.
 */
export const WhySection = ({ data }: { data?: WhyData }) => {
  if (!data) return null;
  // the first half of the promises on the left of the photo, the rest on the right
  const half = Math.ceil(data.items.length / 2);

  return (
    <section id={data.id} className={`bg-[var(--color-ink)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <SectionTitle data={data} align="center" tone="light" />

        <div className="mt-10 grid gap-x-8 gap-y-9 md:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-[1fr_34rem_1fr] lg:items-center lg:gap-x-[6rem] lg:gap-y-[5rem]">
          <div data-reveal className="relative mx-auto aspect-square w-full max-w-[26rem] overflow-hidden rounded-[1.5rem] md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:rounded-[2rem]">
            <Image src={data.image} alt={data.imageAlt} fill quality={90} sizes="(min-width: 1920px) 544px, (min-width: 1024px) 29vw, 26rem" className="object-cover" />
            <p className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-[var(--color-glass)] px-4 py-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4 lg:inset-x-[1.8rem] lg:bottom-[1.8rem] lg:gap-[1.2rem] lg:rounded-[1.2rem] lg:px-[1.8rem] lg:py-[1.4rem]">
              <span className="font-display text-[1.9rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--color-oxblood)] lg:text-[3.4rem]">{data.badge.value}</span>
              <span className="whitespace-pre-line font-sans text-[0.82rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[1.2rem]">{data.badge.label}</span>
            </p>
          </div>

          {data.items.map((item, index) => {
            const left = index < half;
            // each side has its own two rows beside the photo
            const row = index % half === 0 ? "lg:row-start-1 lg:self-end" : "lg:row-start-2 lg:self-start";
            return (
              <div key={item.id} data-reveal data-reveal-delay={index * 90} className={`${left ? "lg:col-start-1" : "lg:col-start-3"} ${row}`}>
                <Feature item={item} mirrored={left} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
