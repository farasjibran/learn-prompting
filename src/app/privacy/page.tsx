import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata = {
  title: "Privacy Policy — Learn Prompting",
  description:
    "Kebijakan privasi Learn Prompting mengenai penggunaan data pengunjung.",
};

export default function PrivacyPage(): React.JSX.Element {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto w-full max-w-[800px] px-md py-section md:px-xl md:py-section-lg">
        <h1 className="text-heading-2 text-charcoal md:text-heading-1">Privacy Policy</h1>
        <p className="mt-md text-body-sm text-steel">
          Terakhir diperbarui: 18 Mei 2026
        </p>

        <section className="mt-xl">
          <h2 className="mt-xl text-heading-2 text-ink">1. Pendahuluan</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Learn Prompting berkomitmen untuk melindungi privasi pengunjung.
            Halaman ini menjelaskan jenis informasi apa yang kami kumpulkan,
            bagaimana kami menggunakannya, dan hak Anda terkait data pribadi.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            2. Informasi yang Kami Kumpulkan
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Website ini adalah situs edukasi statis. Kami tidak mengumpulkan
            data pribadi seperti nama, email, atau nomor telepon secara
            langsung.
          </p>
          <ul className="mt-md list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
            <li>
              <strong>Data analitik anonim</strong> — kami menggunakan Plausible
              Analytics untuk mengumpulkan statistik kunjungan (halaman yang
              dilihat, durasi kunjungan, perangkat yang digunakan) tanpa cookie
              atau pelacakan lintas situs.
            </li>
            <li>
              <strong>Data teknis otomatis</strong> — browser Anda secara
              otomatis mengirimkan informasi seperti jenis browser, sistem
              operasi, dan alamat IP saat mengakses website. Data ini digunakan
              hanya untuk memastikan website berjalan dengan baik.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            3. Bagaimana Kami Menggunakan Informasi
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Informasi yang dikumpulkan digunakan hanya untuk:
          </p>
          <ul className="mt-md list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
            <li>Meningkatkan pengalaman pengguna dan kualitas konten.</li>
            <li>
              Memantau performa website (kecepatan, error rate, popularitas
              halaman).
            </li>
            <li>Memastikan website tersedia dan berfungsi dengan baik.</li>
          </ul>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">4. Cookie</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Website ini tidak menggunakan cookie pelacakan atau cookie pihak
            ketiga. Kami tidak memerlukan banner persetujuan cookie karena tidak
            ada cookie yang dipasang untuk tujuan pelacakan atau iklan.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">5. Pihak Ketiga</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Kami menggunakan layanan pihak ketiga berikut:
          </p>
          <ul className="mt-md list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
            <li>
              <strong>Plausible Analytics</strong> — analitik web yang
              menghormati privasi, GDPR-compliant, tanpa cookie. Lihat{" "}
              <a
                className="text-link-blue hover:text-link-blue-pressed"
                href="https://plausible.io/privacy"
                rel="noopener noreferrer"
                target="_blank"
              >
                kebijakan privasi Plausible
              </a>
              .
            </li>
            <li>
              <strong>Vercel</strong> — platform hosting. Lihat{" "}
              <a
                className="text-link-blue hover:text-link-blue-pressed"
                href="https://vercel.com/legal/privacy-policy"
                rel="noopener noreferrer"
                target="_blank"
              >
                kebijakan privasi Vercel
              </a>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">6. Keamanan Data</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Website ini di-hosting secara statis melalui CDN (Vercel). Tidak ada
            database, tidak ada form login, dan tidak ada penyimpanan data
            pengguna di server kami. Seluruh komunikasi terenkripsi melalui
            HTTPS.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">7. Hak Anda</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Karena kami tidak mengumpulkan data pribadi, Anda tidak perlu
            melakukan apa pun untuk melindungi data Anda. Jika Anda memiliki
            pertanyaan tentang privasi, silakan hubungi kami melalui halaman
            contact.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            8. Perubahan Kebijakan
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Kami dapat memperbarui kebijakan privasi ini sewaktu-waktu. Setiap
            perubahan akan ditampilkan di halaman ini dengan tanggal pembaruan
            terbaru. Kami menyarankan Anda untuk memeriksa halaman ini secara
            berkala.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">Kontak</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Jika Anda memiliki pertanyaan mengenai kebijakan privasi ini,
            silakan hubungi saya melalui{" "}
            <a
              className="text-link-blue transition-colors hover:text-link-blue-pressed"
              href="mailto:farasjibran@gmail.com"
            >
              farasjibran@gmail.com
            </a>{" "}
            atau halaman{" "}
            <Link
              className="text-link-blue transition-colors hover:text-link-blue-pressed"
              href="/contact"
            >
              Contact
            </Link>.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
