import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Pranjali Mane", template: "%s | Pranjali Mane" },
  description: "Projects and writing on AI, mathematics, and engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="site-header shell">
          <Link className="site-name" href="/">Pranjali Mane</Link>
          <nav aria-label="Main navigation">
            <Link href="/#projects">Projects</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/#about">About</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
