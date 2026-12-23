import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";
import { LayoutClientWrapper } from "@/components/layout/layout-client-wrapper";
import { VercelAnalytics } from "@/components/v2/vercel-analytics";

const geist = Geist({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-geist",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rajayogi-portfolio.vercel.app"),
  title: {
    default: "Rajayogi Nandina | Product Designer",
    template: "%s | Rajayogi Nandina",
  },
  description:
    "Product designer with a background in interaction technology and computer science, based in Almere, the Netherlands. Designing digital products, researching how people use them, and building functional prototypes.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rajayogi-portfolio.vercel.app",
    siteName: "Rajayogi Nandina",
    title: "Rajayogi Nandina | Product Designer",
    description:
      "Making complex technology feel human. Product design, UX research, interaction design, and functional prototyping.",
    images: [
      {
        url: "/images/lift-me-up/thesis-mr-below-knee.webp",
        width: 1600,
        height: 900,
        alt: "Meta Quest 3 mixed-reality passthrough prototype for Van Raam hoist assistance",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=window.location.pathname;var q=window.location.search.indexOf("intro=1")!==-1;var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if((p==="/"&&!r)||q){document.documentElement.setAttribute("data-retro-boot","1");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F5F4EF] text-[#171717] antialiased selection:bg-[#244BFF] selection:text-white">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LayoutClientWrapper>{children}</LayoutClientWrapper>
        <VercelAnalytics />
      </body>
    </html>
  );
}
