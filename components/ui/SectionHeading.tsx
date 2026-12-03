/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/** Size of every section title on phones and tablets; from 1024px up the canvas size */
const titleSize = "text-[length:min(2.3rem,calc((100vw-2rem)/9))] leading-[1.14] sm:text-[3rem] lg:text-[4.6rem] lg:leading-[5.3rem]";

/** Size of the text under a title */
const introSize = "text-base leading-[1.7] sm:text-[1.05rem] lg:text-[1.45rem] lg:leading-[2.35rem]";

type SectionLabelProps = {
  label: string;
  light: boolean;
};

/** Small capitals in an outlined pill, after an oxblood dot: "● BESTSELLERS" */
const SectionLabel = ({ label, light }: SectionLabelProps) => (
  <p
    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-sans text-[0.72rem] font-bold uppercase leading-none tracking-[0.16em] sm:text-[0.78rem] lg:gap-[0.7rem] lg:border-[0.0625rem] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1.05rem] ${
      light ? "border-[var(--color-ink-line)] text-[var(--color-oxblood-light)]" : "border-[var(--color-border-strong)] text-[var(--color-oxblood)]"
    }`}
  >
    <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full lg:size-[0.5rem] ${light ? "bg-[var(--color-mustard)]" : "bg-[var(--color-oxblood)]"}`} />
    {label}
  </p>
);

type SectionTitleProps = {
  data: { label: string; titleTop: string; titleAccent: string; description?: string };
  align?: "left" | "center";
  /** the highlighted words on a line of their own from 1024px up too (phones and tablets always break before them) */
  breakAccent?: boolean;
  /** "light" on the espresso band, "dark" on ivory and sand */
  tone?: "light" | "dark";
  className?: string;
};

/** A section's label, its title (the highlighted words in oxblood) and the intro text, on the left or centred */
export const SectionTitle = ({ data, align = "left", breakAccent = false, tone = "dark", className = "" }: SectionTitleProps) => {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div data-reveal className={`${center ? "mx-auto flex max-w-[44rem] flex-col items-center text-center lg:max-w-[80rem]" : ""} ${className}`}>
      <SectionLabel label={data.label} light={light} />
      <h2
        className={`mt-4 font-display font-bold tracking-[-0.025em] lg:mt-[1.6rem] ${titleSize} ${light ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}
      >
        {data.titleTop}{" "}
        <span className={`${breakAccent ? "block" : "block lg:inline"} ${light ? "text-[var(--color-oxblood-light)]" : "text-[var(--color-oxblood)]"}`}>{data.titleAccent}</span>
      </h2>
      {data.description && (
        <p
          className={`mt-4 font-sans lg:mt-[1.4rem] ${introSize} ${center ? "max-w-[40rem] lg:max-w-[62rem]" : "max-w-[40rem] lg:max-w-[56rem]"} ${
            light ? "text-[var(--color-white-70)]" : "text-[var(--color-text-soft)]"
          }`}
        >
          {data.description}
        </p>
      )}
    </div>
  );
};
