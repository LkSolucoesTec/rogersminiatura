import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * Revelação por rolagem. Marque elementos com:
 *  data-reveal            → sobe + fade
 *  data-reveal="mask"     → máscara clip-path
 *  data-reveal="left|right"
 *  data-stagger           → filhos diretos entram em sequência
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    if (!scope.current || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal;
        const from: gsap.TweenVars = { opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } };
        if (kind === "mask") Object.assign(from, { clipPath: "inset(0 0 100% 0)", y: 30 });
        else if (kind === "left") Object.assign(from, { x: -60 });
        else if (kind === "right") Object.assign(from, { x: 60 });
        else Object.assign(from, { y: 36 });
        gsap.from(el, from);
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          opacity: 0,
          y: 34,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    }, scope);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
