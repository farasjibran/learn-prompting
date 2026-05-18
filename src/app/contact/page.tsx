import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata = {
  title: "Contact — Learn Prompting",
  description: "Hubungi kami untuk pertanyaan, saran, atau kolaborasi.",
};

export default function ContactPage(): React.JSX.Element {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto w-full max-w-[800px] px-md py-section md:px-xl md:py-section-lg">
        <h1 className="text-heading-2 text-charcoal md:text-heading-1">Contact</h1>
        <p className="mt-lg text-body-md text-slate">
          Ada pertanyaan, saran, atau ingin berdiskusi tentang prompting? Hubungi
          saya melalui salah satu cara di bawah ini.
        </p>

        <section>
          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2">
            <div className="rounded-lg border border-hairline bg-canvas p-xl shadow-subtle">
              <div className="mb-md flex size-12 items-center justify-center rounded-md bg-card-tint-mint">
                <svg className="size-6 text-brand-green" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="text-heading-4 text-charcoal">Email</h2>
              <p className="mt-sm text-body-md text-slate">
                Untuk pertanyaan umum, masukan konten, atau proposal kolaborasi.
              </p>
              <a
                className="mt-md inline-block text-body-sm-medium text-link-blue transition-colors hover:text-link-blue-pressed"
                href="mailto:farasjibran@gmail.com"
              >
                farasjibran@gmail.com
              </a>
            </div>

            <div className="rounded-lg border border-hairline bg-canvas p-xl shadow-subtle">
              <div className="mb-md flex size-12 items-center justify-center rounded-md bg-card-tint-sky">
                <svg className="size-6 text-brand-teal" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.6 1.35.24 2.39.13 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </div>
              <h2 className="text-heading-4 text-charcoal">GitHub</h2>
              <p className="mt-sm text-body-md text-slate">
                Untuk laporan bug, feature request, atau kontribusi kode.
              </p>
              <a
                className="mt-md inline-block text-body-sm-medium text-link-blue transition-colors hover:text-link-blue-pressed"
                href="https://github.com/farasjibran"
                rel="noopener noreferrer"
                target="_blank"
              >
                github.com/farasjibran
              </a>
            </div>

            <div className="rounded-lg border border-hairline bg-canvas p-xl shadow-subtle">
              <div className="mb-md flex size-12 items-center justify-center rounded-md bg-card-tint-lavender">
                <svg className="size-6 text-brand-purple" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <h2 className="text-heading-4 text-charcoal">LinkedIn</h2>
              <p className="mt-sm text-body-md text-slate">
                Untuk networking profesional dan diskusi industri.
              </p>
              <a
                className="mt-md inline-block text-body-sm-medium text-link-blue transition-colors hover:text-link-blue-pressed"
                href="https://www.linkedin.com/in/farrasjibran/"
                rel="noopener noreferrer"
                target="_blank"
              >
                linkedin.com/in/farrasjibran
              </a>
            </div>

            <div className="rounded-lg border border-hairline bg-card-tint-yellow p-xl shadow-subtle">
              <div className="mb-md flex size-12 items-center justify-center rounded-md bg-card-tint-yellow-bold">
                <svg className="size-6 text-charcoal" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="text-heading-4 text-charcoal">Response Time</h2>
              <p className="mt-sm text-body-md text-charcoal">
                Saya berusaha membalas email dalam 1-2 hari kerja. Untuk GitHub
                issues, biasanya dalam 3-5 hari kerja tergantung prioritas.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="mt-xl rounded-lg bg-surface p-xxl">
            <h2 className="text-heading-3 text-charcoal">Kapan Harus Hubungi Saya?</h2>
            <ul className="mt-md list-disc space-y-2 pl-6 text-body-md text-charcoal">
              <li>Menemukan konten yang salah atau perlu diperbaiki</li>
              <li>Ingin mengusulkan topik modul baru</li>
              <li>Pertanyaan teknis tentang prompting yang belum terjawab</li>
              <li>Proposal kolaborasi atau partnership</li>
              <li>Feedback umum tentang website</li>
            </ul>
            <p className="mt-lg text-body-sm text-slate">
              Tidak perlu ragu — semua masukan sangat berarti untuk proyek ini.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
