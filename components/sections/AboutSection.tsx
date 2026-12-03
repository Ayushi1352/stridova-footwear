import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";

/**
 * On ivory. From 1024px up the photos on the left and the text on the right. The photos: the shoemaker in a large
 * rounded frame, the pattern cutting in a smaller square over its bottom-right corner (with an ivory border, so it seems
 * cut out of the first) and the round oxblood "12+ years" badge over its top-right corner. The block is laid out in % of
 * its own width, so it keeps its shape at every size. On the right the heading and the two promises, each with an
 * oxblood icon on a pale rose square. Phones and tablets: the text first, the photos under it.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`grid gap-12 lg:grid-cols-[52rem_1fr] lg:items-center lg:gap-[8rem] ${sidePadding}`}>
        <div className="min-w-0">
          <SectionTitle data={data} breakAccent />

          <ul className="mt-8 flex flex-col gap-5 lg:mt-[3rem] lg:gap-[2.2rem]">
            {data.features.map((feature, index) => (
              <li key={feature.id} data-reveal data-reveal-delay={index * 90} className="flex items-start gap-4 lg:gap-[1.8rem]">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--color-oxblood-soft)] text-[var(--color-oxblood)] lg:size-[4.6rem] lg:rounded-[1.1rem]">
                  <Icon name={feature.icon} className="size-6 lg:size-[2.2rem]" strokeWidth={1.7} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.15rem] font-bold tracking-[-0.015em] text-[var(--color-ink)] lg:text-[1.8rem]">{feature.title}</span>
                  <span className="mt-1 block font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.35rem] lg:leading-[2.1rem]">{feature.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-[34rem] sm:max-w-[38rem] lg:order-first lg:max-w-none">
          <div className="relative mb-[12%] aspect-square w-[78%] overflow-hidden rounded-[1.5rem] lg:rounded-[2rem]">
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill quality={90} sizes="(min-width: 1920px) 650px, (min-width: 1024px) 34vw, (min-width: 640px) 30rem, 72vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 aspect-square w-[46%] overflow-hidden rounded-[1.5rem] border-[0.4rem] border-[var(--color-bg-main)] sm:border-[0.6rem] lg:rounded-[2rem] lg:border-[0.8rem]">
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill quality={90} sizes="(min-width: 1920px) 380px, (min-width: 1024px) 20vw, (min-width: 640px) 18rem, 44vw" className="object-cover" />
          </div>
          <p className="absolute right-[4%] top-[6%] grid aspect-square w-[27%] place-content-center rounded-full bg-[var(--color-oxblood)] text-center text-[var(--color-white)] shadow-[0_1.4rem_2.8rem_-1.4rem_var(--color-shadow-oxblood)]">
            <span className="font-display text-[1.5rem] font-extrabold leading-none tracking-[-0.03em] sm:text-[2.4rem] lg:text-[3.8rem]">{data.badge.value}</span>
            <span className="mt-1 whitespace-pre-line font-sans text-[0.6rem] font-semibold leading-tight sm:text-[0.8rem] lg:mt-[0.5rem] lg:text-[1.1rem]">{data.badge.label}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
