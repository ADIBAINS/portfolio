"use client";

// Adapted from retrogtx/amritwt's navbar and Magic UI dock (MIT, see LICENSE).
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import * as Tooltip from "@radix-ui/react-tooltip";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { FileText, House, Mail, Notebook, Quote } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type ReactElement } from "react";
import { DockIcons } from "@/components/dock-icons";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

const pages = [
  { label: "Home", href: "/", icon: House },
  { label: "Quotes", href: "/quotes/", icon: Quote },
  { label: "Résumé", href: "/resume/", icon: FileText },
  { label: "Blog", href: "/blog/", icon: Notebook },
];

const socials = [
  { label: "GitHub", href: profile.github, icon: DockIcons.github },
  { label: "LinkedIn", href: profile.linkedin, icon: DockIcons.linkedin },
  { label: "X", href: profile.x, icon: DockIcons.x },
  { label: "Email", href: "mailto:" + profile.email, icon: Mail },
];

function DockIcon({ mouseX, label, children }: {
  mouseX: MotionValue<number>;
  label: string;
  children: ReactElement;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, x => {
    const bounds = ref.current?.getBoundingClientRect();
    return bounds ? x - bounds.x - bounds.width / 2 : Infinity;
  });
  const targetWidth = useTransform(distance, [-140, 0, 140], [40, 60, 40]);
  const width = useSpring(targetWidth, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div ref={ref} style={{ width }} className="dock-item">
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Content className="dock-label" sideOffset={4} collisionPadding={6}>
          {label}
        </Tooltip.Content>
      </Tooltip.Root>
    </motion.div>
  );
}

function switchTheme() {
  const html = document.documentElement;
  const next = html.dataset.theme === "light" ? "dark" : "light";
  html.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // The theme can still be changed for the current page.
  }
}

const button = buttonVariants({ variant: "ghost", size: "icon" });

export function ProfileDock() {
  const currentPath = usePathname();
  const mouseX = useMotionValue(Infinity);
  const reducedMotion = useReducedMotion();

  function renderLink({ label, href, icon: Icon }: typeof pages[number] | typeof socials[number]) {
    const active = currentPath === href || (href !== "/" && currentPath.startsWith(href));
    return (
      <DockIcon key={label} mouseX={mouseX} label={label}>
        <Link href={href} className={cn(button, "size-12")} aria-label={label}
          aria-current={active ? "page" : undefined}>
          <Icon className="size-4" aria-hidden="true" />
        </Link>
      </DockIcon>
    );
  }

  return (
    <Tooltip.Provider delayDuration={0} disableHoverableContent>
      <nav aria-label="Profile shortcuts" className="dock"
        onPointerMove={event => {
          if (!reducedMotion && event.pointerType === "mouse") mouseX.set(event.clientX);
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
      >
        {pages.map(renderLink)}
        <span className="dock-divider" aria-hidden="true" />
        {socials.map(renderLink)}
        <span className="dock-divider" aria-hidden="true" />
        <DockIcon mouseX={mouseX} label="Theme">
          <button className={cn(button, "size-9 px-2")} type="button" onClick={switchTheme}>
            <span className="sr-only light-label">Switch to light theme</span>
            <span className="sr-only dark-label">Switch to dark theme</span>
            <SunIcon className="dark-label size-[1.2rem]" aria-hidden="true" />
            <MoonIcon className="light-label size-[1.2rem]" aria-hidden="true" />
          </button>
        </DockIcon>
      </nav>
    </Tooltip.Provider>
  );
}
