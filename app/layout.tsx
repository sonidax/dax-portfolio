import type { Metadata } from "next";
import { Bodoni_Moda, Newsreader } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Toast } from "@/components/ui/Toast";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { TransitionOverlay } from "@/components/layout/TransitionLink";

const bodoniModa = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: true,
});

const newsreader = Newsreader({
  variable: "--font-text",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Dax Soni",
  description: "Dax Soni — Founder & Creative Technologist",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);var m=localStorage.getItem('motion');if(!m){m=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full';}document.documentElement.setAttribute('data-motion',m);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodoniModa.variable} ${newsreader.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-bg text-text selection:bg-accent selection:text-accent-ink">
        <SmoothScrollProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-ink focus:rounded-pill focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
          >
            Skip to content
          </a>
          <Nav />
          <main id="content" className="pt-16 sm:pt-20 flex-1">
            {children}
          </main>
          <Footer />
          <Toast />
          <TransitionOverlay />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
