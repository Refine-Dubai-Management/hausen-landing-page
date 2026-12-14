"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whenLoaderLeaves } from "@/lib/loader-signal";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero entrance, played as the loader lifts. Elements are marked in the markup with
 * data-intro="…"; start states are set here at runtime, so with JavaScript off or
 * reduced motion on, everything simply shows.
 *
 *   bg       background settles from a slow zoom
 *   header   navigation, menu button and Register Interest drop in
 *   logo     rises and sharpens into place
 *   eyebrow  fades up
 *   script   "Boutique Living" is written on, left to right
 *   tagline  fades up
 *   cta      buttons rise in turn
 *   bar      bottom bar line draws across, then its items fade in
 *   float    back-to-top and chat buttons fade in last
 *
 * Then, on scroll, a curtain: the hero holds still while the About section (and the rest
 * of the page, in [data-cover]) slides up over it. The hero dims and eases back, and the
 * About photo settles from a zoom as it arrives.
 */
export default function HeroIntro() {
  useLayoutEffect(() => {
    // The page always opens on the hero unless the address asks for a section.
    if (!window.location.hash) window.scrollTo(0, 0);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = (name) => gsap.utils.toArray(`[data-intro="${name}"]`);
      const ease = "power3.out";
      const tl = gsap.timeline({ paused: true, defaults: { ease } });

      gsap.set(q("bg"), { scale: 1.12, transformOrigin: "50% 45%" });
      gsap.set(q("header"), { autoAlpha: 0, y: -16 });
      gsap.set(q("logo"), { autoAlpha: 0, y: 36, scale: 0.94, filter: "blur(6px)" });
      gsap.set(q("eyebrow"), { autoAlpha: 0, y: 14 });
      // Wider than the text box so the script's swashes are never clipped.
      gsap.set(q("script"), { clipPath: "inset(-40% 110% -40% -10%)" });
      gsap.set(q("tagline"), { autoAlpha: 0, y: 18 });
      gsap.set(q("cta"), { autoAlpha: 0, y: 22 });
      gsap.set(q("bar"), { clipPath: "inset(0% 100% 0% 0%)" });
      gsap.set(q("bar-item"), { autoAlpha: 0, y: 12 });
      gsap.set(q("float"), { autoAlpha: 0 });

      tl.to(q("bg"), { scale: 1, duration: 2.8, ease: "power2.out" }, 0)
        .to(q("logo"), { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.4, ease: "expo.out" }, 0.1)
        .to(q("header"), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06 }, 0.35)
        .to(q("eyebrow"), { autoAlpha: 1, y: 0, duration: 0.9 }, 0.5)
        .to(q("script"), { clipPath: "inset(-40% -10% -40% -10%)", duration: 1.6, ease: "power2.inOut" }, 0.65)
        .to(q("tagline"), { autoAlpha: 1, y: 0, duration: 1 }, 1.15)
        .to(q("cta"), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 }, 1.3)
        .to(q("bar"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" }, 1.2)
        .to(q("bar-item"), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07 }, 1.6)
        .to(q("float"), { autoAlpha: 1, duration: 0.8 }, 1.9)
        // Hand the elements back to their stylesheet so hover effects and resizing behave.
        .set([...q("header"), ...q("logo"), ...q("script"), ...q("cta"), ...q("bar")], {
          clearProps: "transform,opacity,visibility,filter,clipPath",
        })
        // Opacity only: the buttons' own transform (lifted above the hero bar) stays.
        .set(q("float"), { clearProps: "opacity,visibility" });

      let delay;
      const stop = whenLoaderLeaves(() => {
        delay = gsap.delayedCall(0.3, () => tl.play());
      });

      return () => {
        stop();
        delay?.kill();
      };
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector("[data-hero]");
      const cover = document.querySelector("[data-cover]");
      if (!hero || !cover) return;

      // Held with CSS sticky rather than a ScrollTrigger pin: smoother on phones and no
      // layout shift. It sticks once its bottom meets the bottom of the screen, so a hero
      // taller than the screen is still read in full first.
      const setTop = () => {
        hero.style.top = `min(0px, calc(100svh - ${hero.offsetHeight}px))`;
      };
      hero.style.position = "sticky";
      setTop();
      const resize = new ResizeObserver(setTop);
      resize.observe(hero);

      const cleanupCounts = [];
      const range = { trigger: cover, start: "top bottom", end: "top top", scrub: true };
      gsap
        .timeline({ scrollTrigger: range })
        .to("[data-hero-shade]", { opacity: 0.65, ease: "none" }, 0)
        .to("[data-hero-content]", { y: -80, opacity: 0.3, scale: 0.97, ease: "none" }, 0)
        .fromTo("[data-intro='bg']", { yPercent: 0 }, { yPercent: 6, ease: "none" }, 0);

      // About arrives: the photo settles from a zoom, the text rises a little behind it.
      gsap.fromTo(
        "[data-about-image]",
        { scale: 1.18 },
        { scale: 1, ease: "none", scrollTrigger: { ...range, end: "top 20%" } },
      );
      gsap.fromTo(
        "[data-about-text]",
        { y: 90 },
        { y: 0, ease: "none", scrollTrigger: { ...range, end: "top 20%" } },
      );

      // At a Glance: each figure counts up from zero when it comes into view. Leading
      // zeros keep the width steady ("07" runs 00, 01 … 07; "2015" runs 0000 … 2015).
      gsap.utils.toArray("[data-countup]").forEach((el) => {
        const final = el.textContent.trim();
        const target = Number.parseInt(final, 10);
        if (!Number.isFinite(target)) return;
        const counter = { value: 0 };
        const show = () => {
          el.textContent = String(Math.round(counter.value)).padStart(final.length, "0");
        };
        show();
        gsap.to(counter, {
          value: target,
          duration: target > 100 ? 2.4 : 1.6,
          ease: "power2.out",
          onUpdate: show,
          onComplete: () => (el.textContent = final),
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
        cleanupCounts.push(() => (el.textContent = final));
      });

      // Global Footprint: the project cards rise in one after another, each photo settling
      // from a zoom. Batched, so cards that enter together (a row on desktop) stagger, and
      // stacked cards on phones each play as they arrive.
      const cards = gsap.utils.toArray("[data-portfolio-card]");
      gsap.set(cards, { autoAlpha: 0, y: 70 });
      gsap.set("[data-portfolio-image]", { scale: 1.2 });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.15, ease: "power3.out" });
          gsap.to(
            batch.map((card) => card.querySelector("[data-portfolio-image]")),
            { scale: 1, duration: 1.6, stagger: 0.15, ease: "power2.out" },
          );
        },
      });

      // Our Approach: as the section scrolls in, the green panel slides across from the
      // left to its place and the text panel rises from below, both tied to the scroll.
      const approach = document.querySelector("#approach");
      if (approach) {
        gsap
          .timeline({ scrollTrigger: { trigger: approach, start: "top bottom", end: "top 25%", scrub: 0.6 } })
          .fromTo("[data-approach-left]", { xPercent: -100 }, { xPercent: 0, ease: "none" }, 0)
          .fromTo("[data-approach-right]", { y: 220, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "none" }, 0);
      }

      // Vision and Mission: the whole section opens out from an inset panel to full width
      // as it scrolls in, while its photos drift inside their frames.
      const vm = document.querySelector("[data-vm]");
      if (vm) {
        gsap.fromTo(
          vm,
          { clipPath: "inset(12% 7% 0% 7%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: vm, start: "top bottom", end: "top 15%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray("[data-vm-image]").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.18 },
            {
              yPercent: 8,
              scale: 1.18,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      }

      return () => {
        cleanupCounts.forEach((fn) => fn());
        resize.disconnect();
        hero.style.position = "";
        hero.style.top = "";
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
