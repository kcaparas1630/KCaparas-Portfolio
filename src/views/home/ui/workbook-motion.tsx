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
      const [{ gsap }, { SplitText }, { CustomEase }] = await Promise.all([
        import("gsap"),
        import("gsap/SplitText"),
        import("gsap/CustomEase"),
      ]);
      if (effect.cancelled) return;

      gsap.registerPlugin(SplitText, CustomEase);
      CustomEase.create(
        "smoothOut",
        `M0,0 C${bezier("--ease-smooth-out")} 1,1`,
      );

      const context = gsap.context(() => {
        const name = SplitText.create("[data-motion='name']", {
          type: "chars",
        });
        const settle = seconds("--duration-very-slow");

        gsap
          .timeline({ defaults: { ease: "smoothOut", duration: settle } })
          .from(name.chars, {
            yPercent: 110,
            opacity: 0,
            stagger: { amount: STAGGER_CAP_SECONDS },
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
      });

      root.dataset.motion = "done";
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
