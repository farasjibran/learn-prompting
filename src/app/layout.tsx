import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Learn Prompting — Kuasai Seni Menulis Prompt AI",
  description:
    "Belajar menulis prompt AI yang efektif dari dasar hingga advanced. Optimasi token, teknik prompting, dan template siap pakai.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-canvas text-charcoal">
        {children}
      </body>
      <GoogleAnalytics gaId="G-E0T0728DH9" />
    </html>
  );
}
