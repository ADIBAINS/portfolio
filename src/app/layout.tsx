import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ProfileDock } from "@/components/profile-dock";
import { SwipeNavigation } from "@/components/swipe-navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Adil Bains · Platform Engineer", template: "%s · Adil Bains" },
  description: "Adil Bains is a platform engineer in Delhi building backend systems, developer tools, and cloud infrastructure.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: { url: "/assets/mobius-favicon.png", type: "image/png", sizes: "64x64" },
    apple: { url: "/assets/mobius-app-192.png", type: "image/png", sizes: "192x192" },
  },
  appleWebApp: { capable: true, title: "Adi", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = { themeColor: "#09090b", viewportFit: "cover" };

const initializeTheme = "try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.dataset.theme='light'}catch{}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SwipeNavigation>{children}</SwipeNavigation>
        <ProfileDock />
      </body>
    </html>
  );
}
