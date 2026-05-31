"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PageMotion() {
  useGSAP(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      return;
    }

    const heroCrest = document.querySelector<HTMLElement>(".hero-crest");

    if (heroCrest) {
      gsap.fromTo(
        heroCrest,
        { autoAlpha: 0, scale: 0.72, rotate: 32, filter: "blur(10px)" },
        {
          autoAlpha: 1,
          scale: 1,
          rotate: 45,
          filter: "blur(0px)",
          duration: 1.05,
          ease: "expo.out"
        }
      );
    }

    const heroItems = gsap.utils.toArray<HTMLElement>(
      ".hero-copy > *:not(.hero-crest), .page-hero-copy > *"
    );

    if (heroItems.length > 0) {
      gsap.fromTo(
        heroItems,
        { autoAlpha: 0, y: 30, filter: "blur(10px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out"
        }
      );
    }

    const routeSteps = gsap.utils.toArray<HTMLElement>(".hero-route-step");

    if (routeSteps.length > 0) {
      gsap.fromTo(
        routeSteps,
        { autoAlpha: 0, y: 22, clipPath: "inset(0 0 18% 0)" },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.72,
          delay: 0.52,
          stagger: 0.07,
          ease: "power3.out"
        }
      );
    }

    const consoleItems = gsap.utils.toArray<HTMLElement>(".hero-console");

    if (consoleItems.length > 0) {
      gsap.fromTo(
        consoleItems,
        { autoAlpha: 0, x: 34, filter: "blur(10px)" },
        {
          autoAlpha: 1,
          x: 0,
          filter: "blur(0px)",
          delay: 0.28,
          duration: 0.86,
          ease: "power3.out"
        }
      );
    }

    const revealLines = gsap.utils.toArray<HTMLElement>(".reveal-line");

    if (revealLines.length > 0) {
      gsap.fromTo(
        revealLines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          stagger: 0.16,
          ease: "power3.out"
        }
      );
    }

    // Revelação em onda: cards do mesmo grupo entram juntos, com stagger,
    // em vez de cada card disparar isolado (sensação mais viva e coordenada).
    const revealTargets = ".motion-card, .command-row, .page-reveal";
    const cards = gsap.utils.toArray<HTMLElement>(revealTargets);

    if (cards.length > 0) {
      gsap.set(cards, { autoAlpha: 0, y: 32, scale: 0.985 });

      ScrollTrigger.batch(cards, {
        start: "top 90%",
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.09,
            overwrite: true
          })
      });

      ScrollTrigger.refresh();
    }

    const mediaOrbits = gsap.utils.toArray<HTMLElement>(".media-frame-standard");

    if (mediaOrbits.length > 0) {
      gsap.to(mediaOrbits, {
        rotate: 3,
        x: 4,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
  });

  return null;
}
