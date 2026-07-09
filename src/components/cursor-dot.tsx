"use client";

import { useEffect } from "react";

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
    const onScroll = () => {
      const badge = document.querySelector(".line-badge");
      if (!badge) return;
      badge.classList.toggle("is-visible", window.scrollY > innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      dot.remove();
    };
  }, []);

  return null;
}
