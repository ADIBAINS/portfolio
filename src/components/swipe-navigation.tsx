"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode, type TouchEvent } from "react";

const pages = ["/", "/quotes/", "/resume/"];
const edgeMargin = 24;
const swipeDistance = 60;

export function SwipeNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const page = pages.indexOf(pathname.endsWith("/") ? pathname : pathname + "/");
  const start = useRef<{ id: number; x: number; y: number } | null>(null);
  const swipe = useRef<{ destination: number; direction: number } | null>(null);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const pending = swipe.current;
    if (!pending) return;
    swipe.current = null;
    if (pending.destination !== page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const element = content.current;
    if (!element) return;
    const easing = getComputedStyle(element).getPropertyValue("--ease-out").trim();
    const animation = element.animate(
      [{ transform: `translateX(${pending.direction * 28}vw)`, opacity: .72 }, { transform: "translateX(0)", opacity: 1 }],
      { duration: 280, easing },
    );
    return () => animation.cancel();
  }, [page]);

  function handleStart(event: TouchEvent<HTMLDivElement>) {
    start.current = null;
    if (page === -1 || event.touches.length !== 1) return;

    const target = event.target;
    if (target instanceof Element && target.closest("a, button, input, textarea, select, label, summary, [contenteditable]")) return;

    const touch = event.touches[0];
    if (touch.clientX <= edgeMargin || touch.clientX >= window.innerWidth - edgeMargin) return;

    start.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
  }

  function handleMove(event: TouchEvent<HTMLDivElement>) {
    const origin = start.current;
    if (!origin) return;
    const touch = event.touches[0];
    if (event.touches.length !== 1 || touch.identifier !== origin.id) {
      start.current = null;
      return;
    }
    const x = Math.abs(touch.clientX - origin.x);
    const y = Math.abs(touch.clientY - origin.y);
    if (y > 12 && y > x) start.current = null;
  }

  function handleEnd(event: TouchEvent<HTMLDivElement>) {
    const origin = start.current;
    start.current = null;
    if (!origin || event.touches.length !== 0 || window.getSelection()?.toString()) return;

    const touch = Array.from(event.changedTouches).find(touch => touch.identifier === origin.id);
    if (!touch) return;
    const x = touch.clientX - origin.x;
    const y = touch.clientY - origin.y;
    if (Math.abs(x) < swipeDistance || Math.abs(x) < Math.abs(y) * 1.5) return;

    const direction = x < 0 ? 1 : -1;
    const destination = page + direction;
    if (!pages[destination]) return;
    swipe.current = { destination, direction };
    router.push(pages[destination]);
  }

  return (
    <div
      ref={content}
      className={page === -1 ? undefined : "swipe-pages"}
      onTouchStart={handleStart}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}
      onTouchCancel={() => { start.current = null; }}
    >
      {children}
    </div>
  );
}
