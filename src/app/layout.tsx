import "@/styles/globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://learn-prompting-id.netlify.app"),
  title: "Learn Prompting — Kuasai Seni Menulis Prompt AI",
  description:
    "Belajar menulis prompt AI yang efektif dari dasar hingga advanced. Optimasi token, teknik prompting, dan template siap pakai.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://learn-prompting-id.netlify.app",
    siteName: "Learn Prompting",
    title: "Learn Prompting — Kuasai Seni Menulis Prompt AI",
    description:
      "Belajar menulis prompt AI yang efektif dari dasar hingga advanced. Optimasi token, teknik prompting, dan template siap pakai.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Learn Prompting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Prompting — Kuasai Seni Menulis Prompt AI",
    description:
      "Belajar menulis prompt AI yang efektif dari dasar hingga advanced.",
    images: ["/og-image.png"],
    creator: "@learnprompting",
  },
  alternates: {
    canonical: "https://learn-prompting-id.netlify.app",
    languages: {
      "id-ID": "https://learn-prompting-id.netlify.app",
    },
  },
  verification: {
    google: "zzCxD5RowHCFIjgaIuyumFvrZcXcSmexQxkiy0crBFc",
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://learn-prompting-id.netlify.app/#organization",
          name: "Learn Prompting",
          url: "https://learn-prompting-id.netlify.app",
          logo: {
            "@type": "ImageObject",
            url: "https://learn-prompting-id.netlify.app/favicon.svg",
          },
        },
        {
          "@type": "WebSite",
          "@id": "https://learn-prompting-id.netlify.app/#website",
          url: "https://learn-prompting-id.netlify.app",
          name: "Learn Prompting",
          description:
            "Belajar menulis prompt AI yang efektif dari dasar hingga advanced. Optimasi token, teknik prompting, dan template siap pakai.",
          publisher: {
            "@id": "https://learn-prompting-id.netlify.app/#organization",
          },
          inLanguage: "id-ID",
        },
      ],
    }),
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
