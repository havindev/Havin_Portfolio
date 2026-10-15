import type { Metadata } from "next";
import { Baloo_2, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Chunky, rounded "casual mobile game" display font — full Vietnamese diacritic
// support (unlike classic pixel fonts, which are ASCII-only and would break on
// tiếng Việt headings), used for the game-UI chrome: headings, buttons, badges.
const baloo = Baloo_2({
  variable: "--font-pixel",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://havin-portfolio.vercel.app"),
  openGraph: {
    title: "Havin Nguyen — Portfolio Website",
    description: "Game design, gameplay development and selected projects.",
    type: "website",
    url: "https://havin-portfolio.vercel.app",
    images: [{ url: "/images/logo-h.webp", alt: "Havin Nguyen" }],
  },
  twitter: { card: "summary", title: "Havin Nguyen — Portfolio Website", images: ["/images/logo-h.webp"] },
  title: "Havin Nguyen — Portfolio Website",
  description:
    "Portfolio của Nguyễn Trần Trung Hiếu: Game Designer & Unity Developer chuyên mobile puzzle, core loop, level design và gameplay tooling.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} ${baloo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <a className="skip-link" href="#main-content">Bỏ qua điều hướng / Skip to content</a>
        {children}
      </body>
    </html>
  );
}
