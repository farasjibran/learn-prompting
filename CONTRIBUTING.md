# Contributing to Learn Prompting Indonesia

Terima kasih minat kontribusi! Proyek ini platform edukasi prompt engineering dalam Bahasa Indonesia — kontribusi dari komunitas sangat dihargai.

## Cara Kontribusi

### Laporkan Bug
1. Cek [Issues](https://github.com/farasjibran/learn-prompting/issues) — mungkin sudah dilaporkan
2. Buat issue baru, gunakan template **Bug Report**
3. Sertakan: langkah reproduksi, expected vs actual behavior, screenshot kalau relevan

### Usulkan Fitur
1. Buka issue dengan template **Feature Request**
2. Jelaskan use case dan kenapa fitur ini diperlukan

### Pull Request
1. Fork repository
2. Buat branch dari `main`:
   ```
   feat/deskripsi-singkat    # fitur baru
   fix/deskripsi-singkat     # perbaikan bug
   docs/deskripsi-singkat    # dokumentasi
   content/deskripsi-singkat # konten baru
   ```
3. Commit dengan [Conventional Commits](https://www.conventionalcommits.org/):
   ```
   feat: tambah halaman X
   fix: perbaiki error Y
   docs: update README
   ```
4. Push dan buka PR ke `main`
5. Tunggu review — maintainer akan merespons dalam 2-3 hari

## Setup Development

```bash
git clone https://github.com/farasjibran/learn-prompting.git
cd learn-prompting
npm install
npm run dev
```

Pastikan `npm run build && npm run lint` sukses sebelum commit.

## Menulis Konten (MDX)

Konten lesson disimpan di `content/<module>/` sebagai file `.mdx`. Konvensi:
- Nama file: `NN-topic-slug.mdx` (NN = urutan, e.g. `01-intro-prompting.mdx`)
- Gunakan frontmatter sesuai format di README
- Gunakan komponen MDX yang sudah ada (`<BeforeAfter>`, `<Callout>`, `<ComparisonTable>`, `<TokenChart>`)

## Style Guide

- Bahasa Indonesia untuk konten, English untuk kode
- TypeScript strict — hindari `any`
- Reuse komponen existing di `src/components/` dan `src/components/mdx/`
- Pedoman kode: lihat `CLAUDE.md` project

## Code of Conduct

Proyek ini mengadopsi [Contributor Covenant](./CODE_OF_CONDUCT.md). Harap hormati semua kontributor.

## Questions?

Buka [Discussion](https://github.com/farasjibran/learn-prompting/discussions) atau hubungi maintainer via Issues.
