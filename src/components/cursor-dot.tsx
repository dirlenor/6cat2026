"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gsap?: {
      killTweensOf: (target: Element, props?: string) => void;
      set: (target: Element, vars: Record<string, unknown>) => void;
      to: (target: Element, vars: Record<string, unknown>) => void;
    };
  }
}

// ponytail: one trailing dot via rAF lerp; no lib needed
export default function CursorDot() {
  useEffect(() => {
    const dot = document.createElement("div");
    dot.id = "ci-cursor";
    document.body.appendChild(dot);

    let tx = innerWidth / 2;
    let ty = innerHeight / 2;
    let x = tx;
    let y = ty;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    // show the LINE badge once scrolled roughly past the hero. hero is a sticky
    // stack-panel so its rect never leaves the viewport — use scroll distance.
    let lastScrollY = window.scrollY;
    let lastTouchY = 0;
    let driftTarget = 0;
    let tiltTarget = 0;
    let settleTimer = 0;
    const kickBadge = (rawDelta: number) => {
      const badge = document.querySelector(".line-badge");
      if (
        !badge ||
        !badge.classList.contains("is-visible") ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      driftTarget = Math.max(-14, Math.min(14, driftTarget * 0.58 - rawDelta * 0.08));
      tiltTarget = Math.max(-4, Math.min(4, tiltTarget * 0.42 - rawDelta * 0.018));
      const scale = 1 + Math.min(0.012, Math.abs(rawDelta) * 0.00032);

      if (window.gsap) {
        window.gsap.to(badge, {
          "--line-badge-drift-y": `${driftTarget}px`,
          "--line-badge-tilt": `${tiltTarget}deg`,
          "--line-badge-scale": scale,
          duration: 0.38,
          ease: "power2.out",
          overwrite: "auto"
        });
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          window.gsap?.to(badge, {
            "--line-badge-drift-y": "0px",
            "--line-badge-tilt": "0deg",
            "--line-badge-scale": 1,
            duration: 1.05,
            ease: "power3.out",
            overwrite: "auto",
            onComplete: () => {
              driftTarget = 0;
              tiltTarget = 0;
            }
          });
        }, 120);
      } else {
        (badge as HTMLElement).style.setProperty("--line-badge-drift-y", `${driftTarget}px`);
        (badge as HTMLElement).style.setProperty("--line-badge-tilt", `${tiltTarget}deg`);
        (badge as HTMLElement).style.setProperty("--line-badge-scale", String(scale));
      }
    };

    const onScroll = () => {
      const badge = document.querySelector(".line-badge");
      if (!badge) return;
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      const visible = currentY > innerHeight * 0.8;

      badge.classList.toggle("is-visible", visible);
      if (visible && delta) kickBadge(delta);
    };

    const onWheel = (event: WheelEvent) => {
      kickBadge(event.deltaY);
    };
    const onTouchStart = (event: TouchEvent) => {
      lastTouchY = event.touches[0]?.clientY ?? lastTouchY;
    };
    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY ?? lastTouchY;
      kickBadge(lastTouchY - y);
      lastTouchY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(settleTimer);
      cancelAnimationFrame(raf);
      dot.remove();
    };
  }, []);

  return null;
}
