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

        for (const page of gsap.utils.toArray<HTMLElement>(
          "[data-motion='page']:not(#who)",
        )) {
          gsap.from(page, {
            y: rise * 5,
            rotate: -0.6,
            transformOrigin: "0 0",
            duration: settle,
            ease: "smoothOut",
            scrollTrigger: { trigger: page, start: "top 92%" },
          });
        }

        for (const stage of gsap.utils.toArray<HTMLElement>(
          "[data-motion='stage']",
        )) {
          const tapes = stage.querySelectorAll("[data-motion='tape']");
          const highlight = stage.querySelector("[data-motion='highlight']");
          const notes = stage.querySelectorAll("[data-motion='write']");

          gsap.from(stage.querySelectorAll("svg path"), {
            drawSVG: 0,
            duration: settle * 2,
            ease: "smoothOut",
            stagger: stagger * 1.5,
            scrollTrigger: { trigger: stage, start: "top 85%" },
          });

          gsap
            .timeline({
              scrollTrigger: {
                trigger: stage,
                start: "top 65%",
                end: "top 20%",
                scrub: 0.6,
              },
            })
            .fromTo(
              stage,
              { "--progress": 0 },
              { "--progress": 1, ease: "none", duration: 1 },
            )
            .from(
              tapes,
              { y: -rise, opacity: 0, duration: 0.15, ease: "bounce", stagger },
              "-=0.5",
            )
            .from(
              highlight,
              { backgroundSize: "0% 100%", duration: 0.2, ease: "smoothOut" },
              "-=0.45",
            )
            .to(notes, {
              clipPath: WRITTEN_NOTE,
              duration: 0.25,
              ease: "none",
            });
        }

        for (const frame of gsap.utils.toArray<HTMLElement>(
          "[data-motion='drift']",
        )) {
          gsap.fromTo(
            frame,
            { y: rise * 2 },
            {
              y: -rise * 2,
              ease: "none",
              scrollTrigger: { trigger: frame, scrub: true },
            },
          );
        }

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
          stagger,
          scrollTrigger: { trigger: "#why", start: "top 70%" },
        });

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
            { scale: 0.9, opacity: 0, duration: fast, ease: "bounce" },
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
