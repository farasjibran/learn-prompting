import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

interface LayoutProps {
  readonly children: React.ReactNode;
}

/**
 * Wraps page content with the shared marketing chrome.
 * @param props - Layout children.
 * @returns Full-height page layout with sticky nav and footer.
 */
export function Layout({ children }: LayoutProps): React.JSX.Element {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-charcoal">
      <Navbar />
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-md md:px-xl">
        {children}
      </main>
      <Footer />
    </div>
  );
}
