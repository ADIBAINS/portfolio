"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode, type TouchEvent } from "react";

const pages = ["/", "/quotes/", "/resume/"];
const edgeMargin = 24;
const axisThreshold = 8;
const swipeDistance = 52;
const flickDistance = 28;
const flickSpeed = 0.3;

type SwipeStart = {
  id: number;
  x: number;
  y: number;
  time: number;
  horizontal: boolean;
  reducedMotion: boolean;
};

export function SwipeNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const page = pages.indexOf(pathname.endsWith("/") ? pathname : pathname + "/");
  const start = useRef<SwipeStart | null>(null);
  const swipe = useRef<{ destination: number; direction: number } | null>(null);
  const content = useRef<HTMLDivElement>(null);
  const displacement = useRef(0);
  const motion = useRef<Animation | null>(null);

  useLayoutEffect(() => {
    const pending = swipe.current;
    if (!pending) return;
    swipe.current = null;
    motion.current?.cancel();
    if (pending.destination !== page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const element = content.current;
    if (!element) return;
    const easing = getComputedStyle(element).getPropertyValue("--ease-out").trim();
    const animation = element.animate(
      [{ transform: `translateX(${pending.direction * 22}vw)`, opacity: .8 }, { transform: "translateX(0)", opacity: 1 }],
      { duration: 220, easing },
    );
    motion.current = animation;
    return () => animation.cancel();
  }, [page]);

  function releaseDrag() {
    start.current = null;
    const element = content.current;
    const offset = displacement.current;
    if (!element || !offset) return;

    displacement.current = 0;
    element.style.transform = "";
    const easing = getComputedStyle(element).getPropertyValue("--ease-out").trim();
    motion.current = element.animate(
      [{ transform: `translateX(${offset}px)` }, { transform: "translateX(0)" }],
      { duration: 160, easing },
    );
  }

  function handleStart(event: TouchEvent<HTMLDivElement>) {
    releaseDrag();
    if (page === -1 || event.touches.length !== 1) return;

    const target = event.target;
    if (target instanceof Element && target.closest("a, button, input, textarea, select, label, summary, [contenteditable]")) return;

    const touch = event.touches[0];
    if (touch.clientX <= edgeMargin || touch.clientX >= window.innerWidth - edgeMargin) return;

    start.current = {
      id: touch.identifier,
      x: touch.clientX,
      y: touch.clientY,
      time: event.timeStamp,
      horizontal: false,
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    };
  }

  function handleMove(event: TouchEvent<HTMLDivElement>) {
    const origin = start.current;
    if (!origin) return;
    const touch = event.touches[0];
    if (event.touches.length !== 1 || touch.identifier !== origin.id) {
      releaseDrag();
      return;
    }
    const x = touch.clientX - origin.x;
    const y = Math.abs(touch.clientY - origin.y);
    if (!origin.horizontal) {
      if (y >= axisThreshold && y > Math.abs(x)) {
        start.current = null;
        return;
      }
      if (Math.abs(x) < axisThreshold || Math.abs(x) < y * 1.35) return;
      origin.horizontal = true;
      motion.current?.cancel();
    }

    const element = content.current;
    if (origin.reducedMotion || !element) return;

    const destination = pages[page + (x < 0 ? 1 : -1)];
    const limit = window.innerWidth * .24;
    const distance = Math.abs(x);
    const offset = destination
      ? Math.min(distance, limit) + Math.max(0, distance - limit) * .2
      : distance * .2;
    displacement.current = Math.sign(x) * offset;
    element.style.transform = displacement.current ? `translateX(${displacement.current}px)` : "";
  }

  function handleEnd(event: TouchEvent<HTMLDivElement>) {
    const origin = start.current;
    releaseDrag();
    if (!origin || event.touches.length !== 0 || window.getSelection()?.toString()) return;

    const touch = Array.from(event.changedTouches).find(touch => touch.identifier === origin.id);
    if (!touch) return;
    const x = touch.clientX - origin.x;
    const y = touch.clientY - origin.y;
    const distance = Math.abs(x);
    const duration = Math.max(1, event.timeStamp - origin.time);
    const flick = distance >= flickDistance && distance / duration >= flickSpeed;
    if ((distance < swipeDistance && !flick) || distance < Math.abs(y) * 1.35) return;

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
      onTouchCancel={releaseDrag}
    >
      {children}
    </div>
  );
}
