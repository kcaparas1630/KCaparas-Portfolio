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

const UNWRITTEN_NOTE = "inset(0 100% 0 0)";
const WRITTEN_NOTE = "inset(0 0% 0 0)";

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
      const [
        { gsap },
        { SplitText },
        { CustomEase },
        { ScrollTrigger },
        { DrawSVGPlugin },
      ] = await Promise.all([
        import("gsap"),
        import("gsap/SplitText"),
        import("gsap/CustomEase"),
        import("gsap/ScrollTrigger"),
        import("gsap/DrawSVGPlugin"),
      ]);
      if (effect.cancelled) return;

      gsap.registerPlugin(SplitText, CustomEase, ScrollTrigger, DrawSVGPlugin);
      CustomEase.create("bounce", `M0,0 C${bezier("--ease-bounce")} 1,1`);
      CustomEase.create(
        "smoothOut",
        `M0,0 C${bezier("--ease-smooth-out")} 1,1`,
      );

      const settle = seconds("--duration-very-slow");
      const fast = seconds("--duration-fast");
      const stagger = seconds("--duration-stagger");
      const rise = pixels("--distance-medium");

      root.dataset.motion = "done";

      const context = gsap.context(() => {
        gsap.set("[data-motion='write']", { clipPath: UNWRITTEN_NOTE });

        const name = SplitText.create("[data-motion='name']", {
          type: "words,chars",
        });

        gsap
          .timeline({ defaults: { ease: "smoothOut", duration: settle } })
          .from(name.chars, {
            yPercent: 110,
            opacity: 0,
            duration: fast,
            stagger: { amount: settle - fast },
          })
          .from(
            "[data-motion='lede']",
            {
              y: rise,
              opacity: 0,
              filter: `blur(${token("--blur-medium")})`,
              clearProps: "filter",
            },
            `-=${String(fast)}`,
          )
          .from(
            "[data-motion='rise']",
            { y: rise, opacity: 0, stagger },
            `-=${String(fast)}`,
          )
          .to("#who [data-motion='write']", {
            clipPath: WRITTEN_NOTE,
            ease: "none",
            stagger: STAGGER_CAP_SECONDS,
          })
          .from(
            "#who [data-motion='draw']",
            { drawSVG: 0, duration: fast, stagger },
            `-=${String(fast)}`,
          );

        const timeline = document.querySelector<HTMLElement>(
          "[data-motion='timeline']",
        );
        if (timeline) {
          gsap.fromTo(
            timeline,
            { "--drawn": 0 },
            {
              "--drawn": 1,
              ease: "none",
              scrollTrigger: {
                trigger: timeline,
                start: "top 60%",
                end: "bottom 60%",
                scrub: true,
              },
            },
          );
        }

        for (const stop of gsap.utils.toArray<HTMLElement>(
          "[data-motion='stop']",
        )) {
          const marker = stop.querySelector<HTMLElement>(
            "[data-motion='marker']",
          );
          if (marker) marker.dataset.waiting = "";

          ScrollTrigger.create({
            trigger: stop,
            start: "top 60%",
            onToggle: (self) => {
              if (marker)
                marker.toggleAttribute("data-waiting", !self.isActive);
            },
            end: "max",
          });

          gsap.fromTo(
            stop,
            { y: pixels("--distance-large") * 2 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: stop,
                start: "top bottom",
                end: "top 60%",
                scrub: true,
              },
            },
          );
        }

        for (const [index, item] of gsap.utils
          .toArray<HTMLElement>("#why [data-motion='body']")
          .entries()) {
          gsap.fromTo(
            item,
            { y: pixels("--distance-large") * (2 + (index % 2)) },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: "#why",
                start: "top bottom",
                end: "top 30%",
                scrub: true,
              },
            },
          );
        }

        gsap.to("#why [data-motion='write']", {
          clipPath: WRITTEN_NOTE,
          duration: settle,
          ease: "none",
          scrollTrigger: { trigger: "#why", start: "top 45%" },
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
              scale: Number(token("--scale-large")),
              opacity: 0,
              duration: fast,
              ease: "bounce",
            },
            `-=${String(stagger * 2)}`,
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
