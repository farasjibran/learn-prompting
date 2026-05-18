import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function NotFound(): React.JSX.Element {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <section className="flex flex-1 items-center justify-center px-xl py-section-lg">
        <div className="mx-auto max-w-[600px] rounded-lg border border-hairline bg-canvas p-xxl text-center shadow-card">
          <h1 className="text-heading-1 text-charcoal">404</h1>
          <p className="mt-lg text-body-md text-slate">
            Halaman yang kamu cari tidak ditemukan. Mungkin link yang salah atau halaman sudah dipindahkan.
          </p>
          <div className="mt-xl flex flex-wrap items-center justify-center gap-md">
            <Link
              className="rounded-md bg-primary px-lg py-sm text-button-md text-on-primary"
              href="/"
            >
              Kembali ke Beranda
            </Link>
            <Link
              className="rounded-md border border-hairline bg-transparent px-lg py-sm text-button-md text-charcoal"
              href="/fundamentals"
            >
              Lihat Semua Modul
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
