import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "RupeeWise",
  description: "Personal finance, simply explained. Big ideas. Little pictures.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            <img src="/images/rupee/logo.jpg" alt="" />
            <span>
              RupeeWise
              <small>Personal Finance, Simply Explained.</small>
            </span>
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link href="/compound">The example</Link>
            <Link href="/#topics">Topics</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>
            RupeeWise is education, not personal investment advice. Numbers are illustrations, not
            promised returns.
          </p>
        </footer>
      </body>
    </html>
  );
}
