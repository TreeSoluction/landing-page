"use client";

import { useEffect } from "react";

/**
 * Liga o crescimento da página: o tronco acompanha a rolagem e cada [data-grow]
 * brota quando aparece. Sem JavaScript, ou com menos movimento, tudo já está pronto.
 */
export function Grow() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.state = "grown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const element of document.querySelectorAll<HTMLElement>("[data-grow]")) {
      // O que já está na tela fica como está, para não piscar.
      if (element.getBoundingClientRect().top < window.innerHeight * 0.88) continue;
      element.dataset.state = "wait";
      observer.observe(element);
    }

    const spine = document.querySelector<HTMLElement>(".spine");
    let frame = 0;
    const climb = () => {
      frame = 0;
      if (!spine) return;
      const grown = window.innerHeight * 0.8 - spine.getBoundingClientRect().top;
      const block = parseFloat(getComputedStyle(spine).getPropertyValue("--bloco"));
      spine.style.setProperty("--grown", `${Math.max(0, Math.ceil(grown / block) * block)}px`);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(climb);
    };
    climb();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);
  return null;
}
