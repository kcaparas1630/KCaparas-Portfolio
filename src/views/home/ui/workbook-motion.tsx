"use client";

import { useEffect } from "react";

const STAGGER_CAP_SECONDS = 0.3;

function token(name: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

const seconds = (name: string) => Number.parseFloat(token(name)) / 1000;
const pixels = (name: string) => Number.parseFloat(token(name));
const bezier = (name: string) =>
  token(name).replace(/^cubic-bezier\(|\)$/g, "");

export function WorkbookMotion() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.motion = "done";

      return;
    }

    const effect = { cancelled: false };
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { SplitText }, { CustomEase }, { ScrollTrigger }] =
        await Promise.all([
          import("gsap"),
          import("gsap/SplitText"),
          import("gsap/CustomEase"),
          import("gsap/ScrollTrigger"),
        ]);
      if (effect.cancelled) return;

      gsap.registerPlugin(SplitText, CustomEase, ScrollTrigger);
      CustomEase.create("bounce", `M0,0 C${bezier("--ease-bounce")} 1,1`);
      CustomEase.create(
        "smoothOut",
        `M0,0 C${bezier("--ease-smooth-out")} 1,1`,
      );

      root.dataset.motion = "done";

      const context = gsap.context(() => {
        const name = SplitText.create("[data-motion='name']", {
          type: "words,chars",
        });
        const settle = seconds("--duration-very-slow");

        gsap
          .timeline({ defaults: { ease: "smoothOut", duration: settle } })
          .from(name.chars, {
            yPercent: 110,
            opacity: 0,
            duration: seconds("--duration-fast"),
            stagger: {
              amount: settle - seconds("--duration-fast"),
            },
          })
          .from(
            "[data-motion='lede']",
            {
              y: pixels("--distance-medium"),
              opacity: 0,
              filter: `blur(${token("--blur-medium")})`,
              clearProps: "filter",
            },
            "-=0.35",
          )
          .from(
            "[data-motion='rise']",
            {
              y: pixels("--distance-medium"),
              opacity: 0,
              stagger: seconds("--duration-stagger"),
            },
            "-=0.3",
          );

        const rise = pixels("--distance-medium");

        for (const heading of gsap.utils.toArray<HTMLElement>(
          "[data-motion='ink']",
        )) {
          gsap.fromTo(
            heading,
            { color: "transparent" },
            {
              color: "var(--color-sign-ink)",
              ease: "none",
              scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                end: "top 45%",
                scrub: true,
                once: true,
              },
            },
          );
        }

        gsap.from("[data-motion='body']", {
          y: rise,
          opacity: 0,
          duration: settle,
          ease: "smoothOut",
          stagger: seconds("--duration-stagger"),
          scrollTrigger: { trigger: "#why", start: "top 70%" },
        });

        const ask = SplitText.create("[data-motion='ask']", {
          type: "words,chars",
        });

        gsap
          .timeline({
            defaults: { ease: "smoothOut", duration: settle },
            scrollTrigger: { trigger: "#hire", start: "top 75%" },
          })
          .from(ask.chars, {
            yPercent: 110,
            opacity: 0,
            stagger: { amount: STAGGER_CAP_SECONDS },
          })
          .from(
            "[data-motion='pop']",
            {
              scale: 0.9,
              opacity: 0,
              duration: seconds("--duration-fast"),
              ease: "bounce",
            },
            "-=0.1",
          );
      });

      revert = () => {
        context.revert();
      };
    })();

    return () => {
      effect.cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
