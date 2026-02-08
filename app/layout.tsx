import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "StartHub Academy",
    template: "%s | StartHub Academy",
  },
  description:
    "Learn with StartHub Academy. High-quality courses for your career growth.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "StartHub Academy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
