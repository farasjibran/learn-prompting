# Logo Navbar Learn Prompting

**Branch:** `feat/R4821-logo-navbar`
**Tanggal:** 2026-07-25
**Command:** `prompt`
**Tiket:** —

---

## Ringkasan

Navbar sekarang pakai brand mark visual kecil di sebelah wordmark `Learn Prompting`, jadi identitas situs lebih kuat tanpa hilang keterbacaan nama brand.

## Konteks

- **Requirement:** Ganti teks brand plain di navbar dengan logo yang lebih representatif.
- **Acceptance Criteria:** Logo tampil di navbar, tetap aksesibel, dan build/lint tetap lolos.

## Perubahan

| File | Status | Keterangan |
|------|--------|-----------|
| `src/components/Navbar.tsx` | UPDATE | Tambah brand badge visual kecil + wordmark, hover/focus state, dan label aksesibel untuk home link |

## Detail Teknis

- **Arsitektur:** Reuse komponen navbar existing; logo dibuat sebagai helper lokal kecil di file yang sama agar tidak menambah file baru.
- **DB Changes:** Tidak ada.
- **API Changes:** Tidak ada.
- **Dependencies:** Tidak ada.

## Testing

- **Test Results:** PASS — `npm run lint`; PASS — `npm run build`
- **Edge Cases:** Navbar tetap punya teks brand untuk screen reader melalui `aria-label`; logo tidak menambah navigasi baru.
- **Manual Test:** Cek tampilan navbar di desktop dan mobile, terutama spacing logo + wordmark.

## Deployment

- **Migration:** Tidak ada.
- **Environment Variables:** Tidak ada.
- **Config Changes:** Tidak ada.

## Catatan

- Logo pakai badge monogram `LP` dengan warna brand supaya konsisten dengan favicon dan tone visual situs.
- Link home tetap jelas dan accessible; teks brand tidak dihapus, hanya dikemas jadi lockup logo + wordmark.
