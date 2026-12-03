/** Shared shape of the buttons (fully rounded pills): height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize = "h-12 gap-2 rounded-full px-6 text-[0.95rem] lg:h-[4.3rem] lg:gap-[0.8rem] lg:px-[2.4rem] lg:text-[1.35rem]";

/** Oxblood button with white text ("Shop Bestsellers", the header's "Contact Us", the form button): deeper oxblood on hover */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-oxblood)] font-sans font-bold text-[var(--color-white)] shadow-[0_0.9rem_1.8rem_-1.1rem_var(--color-shadow-oxblood)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-oxblood-deep)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on light backgrounds ("Contact Us" in the hero, "View all styles"): espresso outline, filled espresso on hover */
export const outlineButtonClass =
  "inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-ink)] font-sans font-bold text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-ink)] hover:text-[var(--color-white)] lg:border-[0.125rem]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
