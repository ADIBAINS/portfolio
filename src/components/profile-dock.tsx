"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import { BookOpen, Quote, FileText, Github, House, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/profile";

function currentLocation(href: string, path: string) {
  if (!href.startsWith("/")) return undefined;
  if (href.replace(/\/$/, "") === path) return "page";
  if (href !== "/" && path.startsWith(href)) return "location";
}

function DockItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="dock-item">
      {children}
      <span className="dock-label" aria-hidden="true">{label}</span>
    </div>
  );
}

export function ProfileDock() {
  const currentPath = usePathname().replace(/\/$/, "");
  const button = buttonVariants({ variant: "ghost", size: "icon" });
  const links = [
    { label: "Home", href: "/", icon: House },
    { label: "Favorite quotes", href: "/quotes/", icon: Quote },
    { label: "Résumé", href: "/resume/", icon: FileText },
    { label: "Blog", href: "/blog/", icon: BookOpen },
    { label: "GitHub", href: profile.github, icon: Github },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: "Email", href: "mailto:" + profile.email, icon: Mail },
  ];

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

  return (
    <nav aria-label="Profile shortcuts" className="dock">
      {links.map(({ label, href, icon: Icon }) => (
        <DockItem key={label} label={label}>
          <Link
            className={button}
            href={href}
            aria-label={label}
            aria-current={currentLocation(href, currentPath)}
          >
            <Icon size={16} aria-hidden="true" />
          </Link>
        </DockItem>
      ))}
      <DockItem label="Theme">
        <button className={button} type="button" onClick={switchTheme}>
          <span className="sr-only light-label">Switch to light theme</span>
          <span className="sr-only dark-label">Switch to dark theme</span>
          <Sun className="light-label" size={16} aria-hidden="true" />
          <Moon className="dark-label" size={16} aria-hidden="true" />
        </button>
      </DockItem>
    </nav>
  );
}
