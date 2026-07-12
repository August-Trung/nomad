import type { Metadata, Viewport } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Digital Journey | August Trung",
  description:
    "Join Nomad the Cyber Turtle on a story-driven digital journey through August Trung's software engineering portfolio and tech projects.",
  keywords: [
    "August Trung",
    "Nomad",
    "Cyber Turtle",
    "Portfolio",
    "Next.js",
    "Three.js",
    "Web Developer",
    "Creative Developer",
    "React Three Fiber",
  ],
  authors: [{ name: "August Trung" }],
  openGraph: {
    title: "The Digital Journey | August Trung",
    description:
      "Join Nomad the Cyber Turtle on a story-driven digital journey through August Trung's software engineering portfolio and tech projects.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Digital Journey | August Trung",
    description:
      "Join Nomad the Cyber Turtle on a story-driven digital journey through August Trung's software engineering portfolio and tech projects.",
  },
  icons: {
    icon: "/branding/favicon/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F1115",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable} dark`}>
      <body className="antialiased bg-background text-text overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
