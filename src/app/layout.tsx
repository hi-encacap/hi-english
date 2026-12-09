import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "@fontsource/spectral/400.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "My library · English through Articles", template: "%s · English through Articles" },
  description: "A personal library for reading English articles.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link className="masthead" href="/">English through Articles</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
