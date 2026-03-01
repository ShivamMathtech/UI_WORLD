import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ComponentVault",
  description:
    "A premium marketplace and code library for reusable React and Next.js components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="border-b border-border/60 bg-card/60 px-6 py-4 sm:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary/20 text-sm font-semibold text-primary">
                CV
              </span>
              <span className="text-sm font-semibold">ComponentVault</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm text-slate-400">
              <Link href="/pricing" className="hover:text-foreground">
                Pricing
              </Link>
              <Link href="/reviews" className="hover:text-foreground">
                Reviews
              </Link>
              <Link href="/docs" className="hover:text-foreground">
                Docs
              </Link>
              <Link href="/community" className="hover:text-foreground">
                Community
              </Link>
            </nav>
          </div>
        </header>
        <main className="min-h-screen">{children}</main>
        <footer className="border-t border-border/60 px-6 py-8 text-xs text-slate-400 sm:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <p>© {new Date().getFullYear()} ComponentVault</p>
            <div className="flex items-center gap-4">
              <Link href="/docs">Docs</Link>
              <Link href="/community">Community</Link>
              <Link href="/pricing">Pricing</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
