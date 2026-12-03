import rawData from "@/data/templates.json";
import type { StridovaTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhySection } from "@/components/sections/WhySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: StridovaTemplateData = rawData;
const sectionData = templateData.categories.Footwear.sections;
const commonData = templateData.common;

/*
  One landing page. Each section's id (templates.json) matches the menu and footer links ("#about" → id="about").
  The product tabs use the category cards' titles (the products name their category with the cards' ids), the reviews
  name the style they bought from the products, and a product's "Contact Us" picks that style in the enquiry form
  (#contact).
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.FootwearHero1} />
      <CategoriesSection data={sectionData.Categories?.variants?.FootwearCategories1} />
      <ProductsSection data={sectionData.Products?.variants?.FootwearProducts1} categories={sectionData.Categories?.variants?.FootwearCategories1?.items} />
      <AboutSection data={sectionData.About?.variants?.FootwearAbout1} />
      <WhySection data={sectionData.Why?.variants?.FootwearWhy1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.FootwearTestimonials1} products={sectionData.Products?.variants?.FootwearProducts1?.items} />
      <FaqSection data={sectionData.Faq?.variants?.FootwearFaq1} company={commonData.company} />
      <ContactSection
        data={sectionData.Contact?.variants?.FootwearContact1}
        form={sectionData.EnquiryForm?.variants?.FootwearEnquiryForm1}
        products={sectionData.Products?.variants?.FootwearProducts1?.items}
        company={commonData.company}
      />
    </main>
  );
}
