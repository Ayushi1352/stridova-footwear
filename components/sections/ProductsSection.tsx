import type { CategoryItem, ProductsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { ProductGrid } from "@/components/sections/ProductGrid";

/**
 * On warm sand: the heading with the category tabs beside it (under it on phones and tablets), then the product cards,
 * four per row from 1024px up and two below. The tabs filter them; `categories` (the category cards) gives the tabs
 * their names.
 */
export const ProductsSection = ({ data, categories = [] }: { data?: ProductsData; categories?: CategoryItem[] }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-sand)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <ProductGrid data={data} categories={categories}>
          <SectionTitle data={data} />
        </ProductGrid>
      </div>
    </section>
  );
};
