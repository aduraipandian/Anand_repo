import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seedpath",
  description: "One money idea, one quiet picture, for young adults in India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            Seedpath
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link href="/sketch">Sketch</Link>
            <Link href="/carousel">Carousel</Link>
            <Link href="/video">Video</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>
            Seedpath is education, not personal investment advice. Numbers on this site are
            illustrations with stated assumptions, not promised returns.
          </p>
        </footer>
      </body>
    </html>
  );
}
