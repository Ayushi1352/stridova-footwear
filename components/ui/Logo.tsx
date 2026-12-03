import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the espresso footer, "dark" on ivory and sand */
  tone?: "light" | "dark";
  className: string;
};

/**
 * The Stridova logo image (templates.json → company.logo, and company.logoLight with white letters for dark backgrounds):
 * an oxblood square with a mustard and a white footprint beside "stridova" and the small spaced words FOOTWEAR CO., on
 * transparent. It is sized in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className }: LogoProps) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.5em] w-auto ${className}`}
  />
);
