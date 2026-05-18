import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Learn Prompting — Kuasai Seni Menulis Prompt AI",
  description:
    "Belajar menulis prompt AI yang efektif dari dasar hingga advanced. Optimasi token, teknik prompting, dan template siap pakai.",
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
    </html>
  );
}
