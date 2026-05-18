import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";

export const metadata = {
  title: "About — Learn Prompting",
  description: "Tentang Learn Prompting dan cerita di balik pembuatannya.",
};

export default function AboutPage(): React.JSX.Element {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto w-full max-w-[800px] px-md py-section md:px-xl md:py-section-lg">
        <h1 className="text-heading-2 text-charcoal md:text-heading-1">About</h1>

        <section>
          <div className="mt-xl rounded-lg border border-hairline bg-card-tint-lavender p-lg md:p-xxl">
            <div className="flex flex-col items-center gap-lg md:flex-row md:items-start">
              <div className="flex size-20 items-center justify-center rounded-full bg-primary text-[40px] font-bold text-on-dark md:size-28 md:text-[56px]">
                FJ
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-heading-2 text-charcoal">
                  Muhammad Farras Jibran
                </h2>
                <p className="mt-sm text-body-md text-slate">
                  Creator &amp; Maintainer Learn Prompting
                </p>
                <div className="mt-md flex flex-wrap items-center justify-center gap-md md:justify-start">
                  <a
                    className="inline-flex items-center gap-1 rounded-md border border-hairline bg-canvas px-md py-xs text-body-sm text-charcoal transition-colors hover:bg-surface"
                    href="https://github.com/farasjibran"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <svg
                      className="size-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.6 1.35.24 2.39.13 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    className="inline-flex items-center gap-1 rounded-md border border-hairline bg-canvas px-md py-xs text-body-sm text-charcoal transition-colors hover:bg-surface"
                    href="https://www.linkedin.com/in/farrasjibran/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <svg
                      className="size-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    className="inline-flex items-center gap-1 rounded-md border border-hairline bg-canvas px-md py-xs text-body-sm text-charcoal transition-colors hover:bg-surface"
                    href="mailto:farasjibran@gmail.com"
                  >
                    <svg
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            Cerita di Balik Learn Prompting
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Saya mulai serius menggunakan AI tools di awal 2025. Seperti banyak
            orang, pengalaman pertama saya dengan ChatGPT dan Claude penuh
            dengan trial-and-error. Prompt yang terlalu panjang, output yang
            tidak konsisten, retry berkali-kali — semua hal yang membuat
            frustrasi.
          </p>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Setelah berbulan-bulan bereksperimen, saya menyadari ada pola yang
            jelas: prompt yang baik bukan tentang menulis lebih banyak, tapi
            menulis dengan struktur yang tepat. Ketika saya mulai menerapkan
            prinsip context → instruction → format → constraints, output AI
            berubah drastis — lebih akurat, lebih konsisten, dan yang paling
            penting, lebih sedikit token yang digunakan.
          </p>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Sayangnya, saya tidak menemukan sumber belajar dalam Bahasa
            Indonesia yang membahas prompting secara sistematis dan praktis.
            Yang ada, ada yang terlalu teknis (untuk developer saja) atau
            terlalu dasar (tidak menyentuh struktur prompting yang sebenarnya).
          </p>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Maka lahirlah Learn Prompting — sebuah website edukasi yang
            mengumpulkan semua teknik prompting yang saya pelajari,
            distrukturkan dari fundamental hingga advanced, dengan contoh
            before/after yang menunjukkan perbaikan nyata.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            Mengapa Website Ini Dibuat
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Beberapa alasan:
          </p>
          <ul className="mt-md list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
            <li>
              <strong>Belajar dengan mengajar</strong> — cara terbaik memahami
              sesuatu adalah menjelaskannya pada orang lain.
            </li>
            <li>
              <strong>Membantu sesama pengguna AI di Indonesia</strong> — banyak
              yang frustrasi dengan AI tapi tidak tahu caranya menulis prompt
              yang baik.
            </li>
            <li>
              <strong>Portfolio</strong> — menunjukkan kemampuan dalam web
              development dan technical writing sekaligus.
            </li>
            <li>
              <strong>Eksperimen open-source</strong> — semua konten dan kode
              tersedia, siapa pun bisa berkontribusi.
            </li>
          </ul>
        </section>

        <section>
          <div className="mt-xl rounded-lg bg-card-tint-peach p-xxl">
            <h2 className="text-heading-3 text-charcoal">
              Tertarik Berkontribusi?
            </h2>
            <p className="mt-md text-body-md text-charcoal">
              Website ini adalah proyek personal yang open untuk masukan dan
              kolaborasi. Jika Anda menemukan konten yang perlu diperbaiki,
              ingin menambah modul baru, atau sekadar ingin berdiskusi tentang
              prompting — jangan ragu untuk menghubungi saya melalui email atau
              GitHub.
            </p>
            <div className="mt-lg flex flex-wrap gap-md">
              <a
                className="rounded-md bg-primary px-lg py-sm text-button-md text-on-primary transition-colors hover:bg-primary-pressed"
                href="mailto:farasjibran@gmail.com"
              >
                Kirim Email
              </a>
              <Link
                className="rounded-md border bg-surface border-hairline px-lg py-sm text-button-md text-charcoal transition-colors hover:bg-gray-100"
                href="/contact"
              >
                Halaman Kontak
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
