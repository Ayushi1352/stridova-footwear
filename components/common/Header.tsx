"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/buttonStyles";
import { sectionId, useActiveSection } from "@/components/ui/useActiveSection";

/**
 * Over the sand hero the bar has no background; once the page scrolls (or the phone menu opens) it turns ivory, gets
 * compact and shows a thin line under it. The logo sits on the left, the links in the middle and the "Contact Us" pill
 * on the right. The current section's link is espresso with a short oxblood line under it; on the contact section
 * (which has the button instead of a link) no link is marked and the button gets a ring.
 * Phones and tablets get a round menu button that opens the links in a card under the bar (two columns from 640px up).
 */
export const Header = ({ data, company }: { data?: HeaderData; company: CompanyData }) => {
  // the button's section is watched too, so reaching it clears the last link's mark instead of keeping it
  const active = useActiveSection(data ? [...data.navLinks.map((link) => link.url), data.buttonUrl] : []);
  const buttonCurrent = data ? sectionId(data.buttonUrl) === active : false;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  /** The logo scrolls back to the top and drops any "#section" from the address bar, without reloading the page */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 mx-auto max-w-[120rem] transition-[background-color,box-shadow] duration-300 ${
        solid ? "bg-[var(--color-bg-main)] shadow-[0_1px_0_var(--color-border)]" : "bg-transparent"
      }`}
    >
      <div className={`flex items-center gap-4 px-4 transition-[height] duration-300 sm:px-6 md:px-8 lg:px-[7rem] ${solid ? "h-16 lg:h-[5.5rem]" : "h-16 sm:h-[4.75rem] lg:h-[7rem]"}`}>
        <Link href={data.logoUrl} onClick={goHome} aria-label={data.homeLabel} className="shrink-0 transition-opacity duration-300 hover:opacity-80">
          <Logo company={company} className="text-[0.95rem] lg:text-[1.55rem]" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="mx-auto hidden items-center gap-[2.6rem] lg:flex">
          {data.navLinks.map((link) => {
            const current = sectionId(link.url) === active;
            return (
              <a
                key={link.id}
                href={link.url}
                aria-current={current ? "location" : undefined}
                className={`relative whitespace-nowrap py-[0.8rem] font-sans text-[1.3rem] font-semibold leading-none transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[0.15rem] after:origin-left after:rounded-full after:bg-[var(--color-oxblood)] after:transition-transform after:duration-300 ${
                  current ? "text-[var(--color-ink)] after:scale-x-100" : "text-[var(--color-text-soft)] after:scale-x-0 hover:text-[var(--color-ink)] hover:after:scale-x-100"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <a
            href={data.buttonUrl}
            aria-current={buttonCurrent ? "location" : undefined}
            className={`${buttonClass} h-11 gap-2 rounded-full px-5 text-[0.9rem] max-sm:hidden lg:h-[3.9rem] lg:gap-[0.7rem] lg:px-[2.1rem] lg:text-[1.25rem] ${
              buttonCurrent ? "ring-2 ring-[var(--color-oxblood-light)] ring-offset-2 ring-offset-[var(--color-bg-main)] lg:ring-[0.15rem] lg:ring-offset-[0.2rem]" : ""
            }`}
          >
            {data.buttonText}
            <Icon name="TbArrowRight" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} strokeWidth={2.2} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? data.closeMenuLabel : data.openMenuLabel}
            className="grid size-11 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-white)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-oxblood)] hover:text-[var(--color-oxblood)] lg:hidden"
          >
            <Icon name={open ? "TbX" : "TbMenu2"} className="size-6" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* the page behind the open menu is dimmed, a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 top-16 -z-10 bg-[var(--color-overlay)] transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      {/* phones and tablets: a white card under the bar, only as tall as its links */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`absolute inset-x-4 top-full mt-2 grid max-h-[calc(100dvh-5rem)] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-white)] shadow-[0_1.25rem_3rem_-1.25rem_var(--color-shadow-strong)] transition-[grid-template-rows,opacity] duration-500 sm:inset-x-6 md:inset-x-8 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-y-auto">
          <ul className="grid gap-1 p-3 sm:grid-cols-2 sm:p-4">
            {data.navLinks.map((link) => {
              const current = sectionId(link.url) === active;
              return (
                <li key={link.id}>
                  <a
                    href={link.url}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "location" : undefined}
                    className={`group flex items-center justify-between rounded-xl px-4 py-3 font-sans text-[1rem] font-semibold transition-colors ${
                      current ? "bg-[var(--color-oxblood-soft)] text-[var(--color-oxblood-deep)]" : "text-[var(--color-ink)] hover:bg-[var(--color-bg-sand)]"
                    }`}
                  >
                    {link.label}
                    <Icon name="TbArrowRight" className="size-4 text-[var(--color-oxblood)] transition-transform group-hover:translate-x-1" strokeWidth={2.2} />
                  </a>
                </li>
              );
            })}
            <li className="pt-2 sm:hidden">
              <a href={data.buttonUrl} onClick={() => setOpen(false)} className={`${buttonClass} h-12 w-full gap-2 rounded-full text-base`}>
                {data.buttonText}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5`} strokeWidth={2.2} />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
