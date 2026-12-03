"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, type ReactNode, type TouchEvent } from "react";

const pages = ["/", "/quotes/", "/resume/", "/blog/"];
const edgeMargin = 24;
const axisThreshold = 8;
const swipeDistance = 52;
const flickDistance = 28;
const flickSpeed = 0.3;
const trackpadDistance = 56;
const trackpadIdleTime = 160;

type SwipeStart = {
  id: number;
  x: number;
  y: number;
  time: number;
  horizontal: boolean;
  reducedMotion: boolean;
};

type WheelGesture = {
  x: number;
  y: number;
  time: number;
  axis?: "horizontal" | "vertical";
  navigated: boolean;
};

export function SwipeNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const page = pages.indexOf(pathname.endsWith("/") ? pathname : pathname + "/");
  const start = useRef<SwipeStart | null>(null);
  const swipe = useRef<{ destination: number; direction: number } | null>(null);
  const content = useRef<HTMLDivElement>(null);
  const displacement = useRef(0);
  const paintedDisplacement = useRef(0);
  const dragFrame = useRef<number | null>(null);
  const dragTimeout = useRef<number | null>(null);
  const motion = useRef<Animation | null>(null);
  const wheel = useRef<WheelGesture | null>(null);

  const navigate = useCallback((direction: number) => {
    const destination = page + direction;
    if (!pages[destination]) return;
    swipe.current = { destination, direction };
    router.push(pages[destination]);
  }, [page, router]);

  useEffect(() => {
    const element = content.current;
    if (!element || page === -1) return;

    function handleWheel(event: WheelEvent) {
      if (event.ctrlKey || event.shiftKey || event.defaultPrevented || event.deltaMode !== 0 || start.current) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable]")) return;

      let gesture = wheel.current;
      if (!gesture || event.timeStamp - gesture.time > trackpadIdleTime) {
        gesture = { x: 0, y: 0, time: event.timeStamp, navigated: false };
        wheel.current = gesture;
      }

      gesture.time = event.timeStamp;
      gesture.x += event.deltaX;
      gesture.y += event.deltaY;
      if (!gesture.axis) {
        const x = Math.abs(gesture.x);
        const y = Math.abs(gesture.y);
        if (Math.max(x, y) < axisThreshold) return;
        gesture.axis = x >= y * 1.35 ? "horizontal" : "vertical";
      }
      if (gesture.axis !== "horizontal") return;
      if (event.cancelable) event.preventDefault();
      if (gesture.navigated || Math.abs(gesture.x) < trackpadDistance) return;

      gesture.navigated = true;
      navigate(gesture.x > 0 ? 1 : -1);
    }

    element.addEventListener("wheel", handleWheel, { passive: false });
    return () => element.removeEventListener("wheel", handleWheel);
  }, [navigate, page]);

  useLayoutEffect(() => {
    const element = content.current;
    if (!element) return;
    const pending = swipe.current;
    swipe.current = null;
    if (dragTimeout.current !== null) window.clearTimeout(dragTimeout.current);
    if (dragFrame.current !== null) cancelAnimationFrame(dragFrame.current);
    dragTimeout.current = null;
    dragFrame.current = null;
    displacement.current = 0;
    paintedDisplacement.current = 0;
    element.style.transform = "";
    if (!pending || pending.destination !== page) {
      delete element.dataset.swiped;
      return;
    }
    motion.current?.cancel();
    element.dataset.swiped = "";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const easing = getComputedStyle(element).getPropertyValue("--ease-out").trim();
    const animation = element.animate(
      [{ transform: `translate3d(${pending.direction * 18}vw, 0, 0)`, opacity: .82 }, { transform: "translate3d(0, 0, 0)", opacity: 1 }],
      { duration: 240, easing },
    );
    motion.current = animation;
    return () => animation.cancel();
  }, [page]);

  function releaseDrag() {
    start.current = null;
    const element = content.current;
    if (dragTimeout.current !== null) window.clearTimeout(dragTimeout.current);
    if (dragFrame.current !== null) cancelAnimationFrame(dragFrame.current);
    dragTimeout.current = null;
    dragFrame.current = null;
    displacement.current = 0;
    const offset = paintedDisplacement.current;
    paintedDisplacement.current = 0;
    if (!element || !offset) return;

    element.style.transform = "";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    const limit = Math.min(96, window.innerWidth * .24);
    const distance = Math.max(0, Math.abs(x) - axisThreshold);
    const offset = destination
      ? Math.min(distance, limit) + Math.max(0, distance - limit) * .2
      : distance * .2;
    displacement.current = Math.sign(x) * offset;
    if (dragFrame.current !== null) return;
    dragFrame.current = requestAnimationFrame(() => {
      dragFrame.current = null;
      paintedDisplacement.current = displacement.current;
      element.style.transform = paintedDisplacement.current
        ? `translate3d(${paintedDisplacement.current}px, 0, 0)`
        : "";
    });
  }

  function handleEnd(event: TouchEvent<HTMLDivElement>) {
    const origin = start.current;
    if (!origin || event.touches.length !== 0 || window.getSelection()?.toString()) {
      releaseDrag();
      return;
    }

    const touch = Array.from(event.changedTouches).find(touch => touch.identifier === origin.id);
    if (!touch) {
      releaseDrag();
      return;
    }
    const x = touch.clientX - origin.x;
    const y = touch.clientY - origin.y;
    const distance = Math.abs(x);
    const duration = Math.max(1, event.timeStamp - origin.time);
    const flick = distance >= flickDistance && distance / duration >= flickSpeed;
    const direction = x < 0 ? 1 : -1;
    if ((distance < swipeDistance && !flick) || distance < Math.abs(y) * 1.35 || !pages[page + direction]) {
      releaseDrag();
      return;
    }

    start.current = null;
    dragTimeout.current = window.setTimeout(releaseDrag, 240);
    navigate(direction);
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
