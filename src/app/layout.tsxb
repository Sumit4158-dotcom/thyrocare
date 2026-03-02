import type { Metadata } from "next";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { SiteProvider } from "@/lib/site-context";

export const metadata: Metadata = {
  title: "Bookmytest - Book Diagnostic Tests Online",
  description:
    "Book blood tests, health checkups and diagnostic packages at home. NABL & CAP accredited labs. Free home sample collection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteProvider>{children}</SiteProvider>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
