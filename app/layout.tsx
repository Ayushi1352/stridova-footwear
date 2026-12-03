import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import rawData from "@/data/templates.json";
import type { StridovaTemplateData } from "@/types/templates.types";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import "./globals.css";

// Bricolage Grotesque (a bold grotesque with character) sets the titles, DM Sans everything else. Both are variable
// fonts, so they carry every weight.
const dmSans = DM_Sans({ subsets: ["latin"], fallback: ["Arial", "sans-serif"], variable: "--font-dm-sans" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], fallback: ["Arial", "sans-serif"], variable: "--font-bricolage" });

const templateData: StridovaTemplateData = rawData;
const sectionData = templateData.categories.Footwear.sections;
const commonData = templateData.common;
const headerData = sectionData.Header?.variants?.FootwearHeader1;
// The footer lists the header menu's links and its "Contact Us" button (whose id is the button's link, "#contact").
const footerLinks = headerData ? [...headerData.navLinks, { id: headerData.buttonUrl, label: headerData.buttonText, url: headerData.buttonUrl }] : [];

const fontVariables = {
  "--font-primary": commonData.theme.fonts.primary,
  "--font-display": commonData.theme.fonts.display,
} as CSSProperties;

export const metadata: Metadata = {
  title: commonData.metadata.title,
  description: commonData.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={commonData.metadata.lang}
      style={fontVariables}
      data-scroll-behavior="smooth"
      // Root font size: 16px, and from 1024px up it follows a 1920px canvas (1rem = 1/120 of the screen, at most 16px),
      // so 1920px, 1440px and 1024px screens show exactly the same layout, only scaled.
      // Every size on the page is in rem, so it all scales together. Menu links scroll smoothly to their section.
      className={`${dmSans.variable} ${bricolage.variable} h-full text-[16px] lg:text-[length:min(16px,calc(100vw/120))] scroll-smooth antialiased [&_:where(a[href],button:not(:disabled),select,summary,[role=button])]:cursor-pointer motion-reduce:scroll-auto motion-reduce:[&_*]:!duration-[0.01ms]`}
    >
      <body className="min-h-full bg-[var(--color-bg-backdrop)] font-sans text-[var(--color-text)] selection:bg-[var(--color-oxblood)] selection:text-[var(--color-white)]">
        {/*
          The whole site sits in one frame, at most 1920px wide and centred. Up to 1920px it fills the screen, so
          nothing changes; on wider screens or when the browser is zoomed out the page stays in the middle with
          equal space on both sides instead of stretching.
        */}
        <div className="mx-auto flex min-h-screen w-full max-w-[120rem] flex-col overflow-x-clip bg-[var(--color-bg-main)]">
          <Header data={headerData} company={commonData.company} />
          {children}
          <ScrollReveal />
          <Footer data={commonData.Footer} company={commonData.company} links={footerLinks} />
        </div>
      </body>
    </html>
  );
}
