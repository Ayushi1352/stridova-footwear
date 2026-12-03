"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { CategoryItem, ProductItem, ProductsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { orderProduct } from "@/components/ui/shopEvents";
import { fill } from "@/components/ui/text";

type ProductCardProps = {
  item: ProductItem;
  data: ProductsData;
  category?: string;
};

/**
 * A white card: the square photo (it zooms in a little on hover) with a mustard tag ("New", "Bestseller", "Sale") in
 * its corner; the category in small capitals with the rating (a mustard star, the score and the number of reviews);
 * the name, the materials (from 640px up), the price (with the old price struck through on sale) and an outlined
 * "Contact Us" pill (a message icon) that fills oxblood on hover. It leads to the enquiry form and picks the product there.
 * Cards that appear after a filter change fade in.
 */
const ProductCard = ({ item, data, category }: ProductCardProps) => (
  <li className="group flex flex-col rounded-[1.25rem] bg-[var(--color-white)] p-2 transition-[opacity,transform,box-shadow] duration-500 starting:translate-y-4 starting:opacity-0 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] sm:p-2.5 lg:rounded-[1.6rem] lg:p-[0.8rem]">
    <div className="relative aspect-square overflow-hidden rounded-[0.9rem] lg:rounded-[1.1rem]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        quality={90}
        sizes="(min-width: 1920px) 400px, (min-width: 1024px) 21vw, 46vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      {item.tag && (
        <span className="absolute left-2 top-2 rounded-full bg-[var(--color-mustard)] px-2 py-0.5 font-sans text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[var(--color-ink)] sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[0.7rem] lg:left-[1.2rem] lg:top-[1.2rem] lg:px-[0.9rem] lg:py-[0.35rem] lg:text-[0.95rem]">
          {item.tag}
        </span>
      )}
    </div>

    <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3 sm:px-2 sm:pb-2 lg:px-[0.8rem] lg:pb-[0.8rem] lg:pt-[1.4rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span className="font-sans text-[0.66rem] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] sm:text-[0.72rem] lg:text-[1rem]">{category}</span>
        <span
          role="img"
          aria-label={fill(data.ratingLabel, { stars: item.stars.toFixed(1), count: item.reviews })}
          className="flex items-center gap-1 font-sans text-[0.72rem] font-bold text-[var(--color-ink)] sm:text-[0.8rem] lg:gap-[0.4rem] lg:text-[1.1rem]"
        >
          <Icon name="FaStar" className="size-3 text-[var(--color-mustard)] lg:size-[1.1rem]" />
          {item.stars.toFixed(1)}
          <span className="font-medium text-[var(--color-text-muted)]">({item.reviews})</span>
        </span>
      </div>
      <h3 className="mt-1.5 min-h-[2lh] font-display text-[1rem] font-bold leading-tight sm:min-h-0 tracking-[-0.015em] text-[var(--color-ink)] sm:text-[1.2rem] lg:mt-[0.6rem] lg:text-[1.8rem]">{item.title}</h3>
      <p className="mt-1 hidden font-sans text-[0.85rem] text-[var(--color-text-soft)] sm:block lg:mt-[0.4rem] lg:text-[1.2rem]">{item.text}</p>
      <p className="mb-3 mt-2 flex flex-wrap items-baseline gap-x-2 lg:mb-[1.4rem] lg:mt-[0.9rem] lg:gap-x-[0.7rem]">
        <span className="font-display text-[1.1rem] font-bold tracking-[-0.01em] text-[var(--color-oxblood)] sm:text-[1.3rem] lg:text-[2rem]">{item.price}</span>
        {item.oldPrice && <del className="font-sans text-[0.8rem] font-medium text-[var(--color-text-muted)] sm:text-[0.9rem] lg:text-[1.25rem]">{item.oldPrice}</del>}
      </p>
      <a
        href={data.detailsUrl}
        onClick={() => orderProduct(item.title)}
        className="mt-auto inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[var(--color-border-strong)] font-sans text-[0.82rem] font-bold text-[var(--color-ink)] transition-colors duration-300 hover:border-[var(--color-oxblood)] hover:bg-[var(--color-oxblood)] hover:text-[var(--color-white)] sm:h-11 sm:text-[0.9rem] lg:h-[3.8rem] lg:gap-[0.6rem] lg:border-[0.0625rem] lg:text-[1.25rem]"
      >
        <Icon name="TbMessage2" className="size-4 lg:size-[1.5rem]" strokeWidth={1.9} />
        {data.detailsText}
        <span className="sr-only">: {item.title}</span>
      </a>
    </div>
  </li>
);

/**
 * The heading (`children`), the category tabs ("All" and one per category card) and the cards. A tab sets the category;
 * the tabs scroll sideways on narrow phones instead of wrapping.
 */
export const ProductGrid = ({ data, categories, children }: { data: ProductsData; categories: CategoryItem[]; children: ReactNode }) => {
  const [category, setCategory] = useState("");

  const tabs = [{ id: "", title: data.allLabel }, ...categories];
  const items = data.items.filter((item) => !category || item.category === category);

  return (
    <>
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-[4rem]">
        {children}
        <div
          data-reveal
          role="group"
          aria-label={data.filtersLabel}
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:shrink-0 lg:flex-nowrap lg:gap-[0.8rem]"
        >
          {tabs.map((tab) => {
            const current = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={current}
                onClick={() => setCategory(tab.id)}
                className={`h-10 shrink-0 whitespace-nowrap rounded-full border px-4 font-sans text-[0.88rem] font-bold transition-colors duration-300 sm:h-11 sm:px-5 sm:text-[0.95rem] lg:h-[3.8rem] lg:border-[0.0625rem] lg:px-[1.8rem] lg:text-[1.3rem] ${
                  current
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-white)]"
                    : "border-[var(--color-border-strong)] bg-[var(--color-white)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                }`}
              >
                {tab.title}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-[3.6rem] lg:grid-cols-4 lg:gap-[2.4rem]">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} data={data} category={categories.find((entry) => entry.id === item.category)?.title} />
        ))}
      </ul>
    </>
  );
};
