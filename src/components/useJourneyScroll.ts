"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stackQuery = "(min-width: 1024px) and (min-height: 640px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function syncSmoothScroll() {
  const lenis = new Lenis({ autoRaf: false, stopInertiaOnNavigate: true });
  const tick = (time: number) => lenis.raf(time * 1000);
  const unsubscribe = lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);

  // Cancel wheel inertia while leaving the hash, focus and history to the browser.
  function onAnchorClick(event: MouseEvent) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest('a[href^="#"]')) lenis.reset();
  }
  function onHashChange() {
    lenis.reset();
  }
  function syncModal() {
    if (document.querySelector("dialog[open]")) lenis.stop();
    else if (lenis.isStopped) lenis.start();
  }
  syncModal();
  document.addEventListener("click", onAnchorClick);
  document.addEventListener("toggle", syncModal, true);
  // A conditionally rendered dialog can unmount before its queued toggle event.
  document.addEventListener("close", syncModal, true);
  window.addEventListener("hashchange", onHashChange);

  return () => {
    window.removeEventListener("hashchange", onHashChange);
    document.removeEventListener("close", syncModal, true);
    document.removeEventListener("toggle", syncModal, true);
    document.removeEventListener("click", onAnchorClick);
    gsap.ticker.remove(tick);
    unsubscribe();
    lenis.destroy();
  };
}

export function useJourneyScroll(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current;
    const stage = root?.querySelector<HTMLElement>(".journey-stage");
    if (!root || !stage) return;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>(".journey-card"));
    const glows = Array.from(stage.querySelectorAll<HTMLElement>(".journey-node-glow"));
    const fill = stage.querySelector(".journey-rail-fill");
    const navigation = document.querySelector("nav");
    const media = gsap.matchMedia();

    media.add({ stack: stackQuery, reduced: "(prefers-reduced-motion: reduce)", all: "all" }, ({ conditions }) => {
      if (!conditions?.stack || cards.length < 2) {
        cards.forEach((card) => {
          gsap.from(card, {
            opacity: 0.25,
            duration: conditions?.reduced ? 0.16 : 0.45,
            ease: "power1.out",
            scrollTrigger: { trigger: card, start: "top 96%", once: true },
          });
        });
        return;
      }

      stage.dataset.stack = "true";
      gsap.set(cards.slice(1), { yPercent: 38, opacity: 0 });
      gsap.set(glows.slice(1), { opacity: 0 });
      gsap.set(glows[0], { opacity: 1 });
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: () => `top ${(navigation?.offsetHeight ?? 0) + 24}px`,
          end: () => `+=${Math.round(window.innerHeight * 0.58 * (cards.length - 1))}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      if (fill) timeline.to(fill, { scaleY: 1, duration: cards.length - 1 }, 0);
      cards.slice(1).forEach((card, index) => {
        const enter = index + 0.12;
        const details = card.querySelectorAll("[data-journey-detail]");
        timeline.to(cards[index], { scale: 0.95, y: -22, opacity: 0.45, duration: 0.68 }, enter);
        timeline.to(card, { yPercent: 0, opacity: 1, duration: 0.68 }, enter);
        timeline.to(glows[index], { opacity: 0.35, duration: 0.2 }, enter + 0.5);
        timeline.to(glows[index + 1], { opacity: 1, duration: 0.2 }, enter + 0.5);
        if (details.length) {
          timeline.from(details, {
            y: 8,
            opacity: 0,
            duration: 0.16,
            stagger: { amount: 0.19 },
          }, enter + 0.49);
        }
      });

      const stopSmoothScroll = syncSmoothScroll();
      return () => {
        stopSmoothScroll();
        delete stage.dataset.stack;
      };
    });

    let disposed = false;
    let refreshFrame = 0;
    function refresh() {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    // Filtering Projects above the Journey changes the pin's document position.
    const resize = new ResizeObserver(refresh);
    if (root.previousElementSibling) resize.observe(root.previousElementSibling);
    void document.fonts.ready.then(() => {
      if (!disposed) refresh();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(refreshFrame);
      resize.disconnect();
      media.revert();
    };
  }, { scope: section });
}
