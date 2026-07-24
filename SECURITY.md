# Security Policy

## Reporting a Vulnerability

Jika menemukan kerentanan keamanan, mohon **jangan** membuka issue publik.

Laporkan melalui email ke **farasjibran@gmail.com** dengan subject `[SECURITY] Learn Prompting`.

Harap sertakan:
- Deskripsi kerentanan
- Langkah reproduksi
- Potensi dampak
- Usulan perbaikan (jika ada)

Kami akan merespons dalam **48 jam** dan memberikan estimasi timeline perbaikan.

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| main    | :white_check_mark: |
| latest release | :white_check_mark: |

## Scope

Kerentanan yang relevan:
- XSS pada halaman publik
- Exposure data sensitif
- Dependency vulnerabilities (kritis/tinggi)
- Insecure configuration yang dapat dieksploitasi

Tidak relevan (karena sifat proyek statis):
- Authentication/authorization bypass
- Database injection
- Server-side request forgery
