import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata = {
  title: "Terms of Service — Learn Prompting",
  description: "Ketentuan layanan penggunaan website Learn Prompting.",
};

export default function TermsPage(): React.JSX.Element {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto w-full max-w-[800px] px-md py-section md:px-xl md:py-section-lg">
        <h1 className="text-heading-2 text-charcoal md:text-heading-1">Terms of Service</h1>
        <p className="mt-md text-body-sm text-steel">
          Terakhir diperbarui: 18 Mei 2026
        </p>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            1. Penerimaan Ketentuan
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Dengan mengakses dan menggunakan website Learn Prompting, Anda
            setuju untuk terikat dengan ketentuan layanan ini. Jika Anda tidak
            setuju, harap tidak menggunakan website ini.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            2. Deskripsi Layanan
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Learn Prompting adalah website edukasi yang menyediakan materi
            pembelajaran tentang teknik menulis prompt AI, optimasi token, dan
            template prompt siap pakai. Seluruh konten bersifat informatif dan
            edukatif. Website ini bukan platform AI chat, bukan marketplace
            prompt, dan tidak menyediakan layanan AI secara langsung.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            3. Penggunaan Konten
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Anda diperbolehkan untuk:
          </p>
          <ul className="mt-md list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
            <li>Membaca dan mempelajari seluruh konten di website ini.</li>
            <li>
              Menyalin prompt template untuk penggunaan pribadi atau komersial
              sesuai kebutuhan Anda.
            </li>
            <li>Membagikan link ke halaman-halaman di website ini.</li>
          </ul>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Anda tidak diperbolehkan untuk:
          </p>
          <ul className="mt-md list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
            <li>
              Menyalin seluruh atau sebagian besar konten artikel/tutorial untuk
              dipublikasikan ulang di platform lain tanpa izin tertulis.
            </li>
            <li>Mengklaim konten website ini sebagai karya Anda sendiri.</li>
            <li>
              Menggunakan konten website ini untuk tujuan yang melanggar hukum
              atau merugikan pihak lain.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            4. Akurasi Informasi
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Konten di website ini disusun berdasarkan pengetahuan dan pengalaman
            terbaik pada saat publikasi. Namun, teknologi AI berkembang pesat
            dan informasi mungkin menjadi tidak akurat seiring waktu. Kami tidak
            menjamin akurasi, kelengkapan, atau ketepatan waktu dari seluruh
            konten. Estimasi token yang ditampilkan bersifat perkiraan edukatif
            dan bukan angka pasti dari provider AI manapun.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            5. Keterbatasan Tanggung Jawab
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Website ini disediakan &quot;sebagaimana adanya&quot; tanpa jaminan
            apapun, baik eksplisit maupun implisit. Kami tidak bertanggung jawab
            atas:
          </p>
          <ul className="mt-md list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
            <li>
              Kerusakan atau kerugian akibat penggunaan informasi di website
              ini.
            </li>
            <li>
              Ketidakakuratan output AI yang dihasilkan dari prompt template
              kami.
            </li>
            <li>Gangguan akses akibat pemeliharaan atau masalah teknis.</li>
            <li>
              Konten pihak ketiga yang dirujuk melalui link eksternal di website
              ini.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            6. Hak Kekayaan Intelektual
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Seluruh konten asli (teks, desain, kode, grafis) di website ini
            adalah hak cipta Learn Prompting kecuali dinyatakan lain. Prompt
            template yang disediakan dapat digunakan secara bebas tanpa
            atribusi, namun artikel dan tutorial tidak boleh dipublikasikan
            ulang tanpa izin.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">7. Link Eksternal</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Website ini mungkin mengandung link ke website pihak ketiga. Kami
            tidak memiliki kendali atas konten atau praktik privasi website
            tersebut dan tidak bertanggung jawab atas kerugian yang timbul dari
            kunjungan ke website pihak ketiga.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            8. Perubahan Ketentuan
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Kami berhak mengubah ketentuan layanan ini sewaktu-waktu tanpa
            pemberitahuan sebelumnya. Perubahan berlaku efektif sejak tanggal
            publikasi di halaman ini. Penggunaan website setelah perubahan
            merupakan penerimaan terhadap ketentuan baru.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">
            9. Hukum yang Berlaku
          </h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Ketentuan layanan ini diatur oleh hukum Republik Indonesia. Setiap
            sengketa yang timbul akan diselesaikan melalui musyawarah terlebih
            dahulu, atau melalui pengadilan yang berwenang di Indonesia jika
            musyawarah tidak mencapai kesepakatan.
          </p>
        </section>

        <section>
          <h2 className="mt-xl text-heading-2 text-ink">Kontak</h2>
          <p className="mt-md text-body-md leading-8 text-charcoal">
            Jika Anda memiliki pertanyaan mengenai ketentuan layanan ini,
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
