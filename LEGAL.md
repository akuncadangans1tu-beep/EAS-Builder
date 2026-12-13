# Legal, Lisensi & Klarifikasi Hak Cipta

Dokumen ini menjelaskan status hak cipta setiap komponen di repo ini, merek dagang yang disebut, dan batasan penggunaan. Tidak ada konten di repo ini yang merupakan salinan karya berhak cipta pihak ketiga kecuali dinyatakan eksplisit di bawah.

## Inventaris komponen

| Komponen | Asal | Lisensi / status |
|---|---|---|
| `main.html`, `tests/`, `index.html` | [akuncadangans1tu-beep/easyweb](https://github.com/akuncadangans1tu-beep/easyweb) (EASyWEB) + penambahan di repo ini | Kode sumber tidak menyatakan lisensi formal di repo asalnya; seluruh hak tetap pada penulis aslinya. Digunakan dan dikembangkan atas arahan pemilik repo ini. |
| `unity/` (proyek EAS Builder) | [VineSwingersGames/EASBuilder](https://github.com/VineSwingersGames/EASBuilder) | **GPL-3.0** — lihat [`unity/LICENSE`](unity/LICENSE). Salinan apa adanya; perubahan (pembersihan file temp) tidak mengubah lisensi. |
| `LEGAL.md`, `LICENSES/`, kontribusi baru di repo ini | Repo ini | Mengikuti lisensi komponen yang dilayaninya; teks lisensi font sebagaimana aslinya. |
| Referensi fitur [eas.tools](https://eas.tools/) | Situs web pihak ketiga | **Tidak ada kode yang disalin.** Hanya ide/daftar fitur yang dijadikan acuan implementasi. Layanan TTS remote (Wags' Puzzle Space / eas.tools) adalah layanan pihak ketiga; teks yang Anda kirim tunduk pada kebijakan layanan tersebut. |

## Font

| Font | Penggunaan | Lisensi |
|---|---|---|
| STV5730A (base64 di `main.html`) | Font bawaan CGEN (dari proyek EASyWEB) | Asal/usul lisensi belum diverifikasi. Jika Anda pemegang hak font ini dan keberatan, hubungi pemilik repo; kami akan menghapus/menggantinya. |
| Matrix5x8 (base64 di `main.html`) | Font LCD (dari proyek EASyWEB) | Sama seperti di atas. |
| Cabin (`unity/Assets/Fonts/Cabin-*.ttf`, base64 `Cabin` di `main.html`) | Pilihan font CGEN | **SIL Open Font License 1.1** — teks lengkap di [`LICENSES/Cabin-OFL-1.1.txt`](LICENSES/Cabin-OFL-1.1.txt). © The Cabin Project Authors. |
| Bitstream Vera Sans Bold (`unity/Assets/Fonts/bitstream-vera-sans.bold.ttf`, base64 `VeraSans` di `main.html`) | Pilihan font CGEN | **Bitstream Vera Fonts license** — teks lengkap di [`LICENSES/BitstreamVera-fonts.txt`](LICENSES/BitstreamVera-fonts.txt). © Bitstream, Inc. |
| Font lain di `unity/Assets/Fonts/` (VCREAS, Luxim, dll.) | Hanya untuk proyek Unity | Tunduk pada ketentuan sumbernya masing-masing di repo asal EASBuilder; tidak disertakan dalam aplikasi web. |

## Premade crawl screen & grafis

Seluruh *premade crawl screen* di aplikasi web digambar **secara prosedural di browser** (canvas) sebagai karya orisinal bergaya *stylized*. Inspirasinya adalah daftar latar belakang di eas.tools dan scene perangkat di EASBuilder, tetapi **tidak ada grafis, logo, atau aset vendor yang disalin atau dibundel**. Nama-nama seperti "DASDEC-style", "EASyCAP-style", "EAS-1CG-style", "PSC-902-style", "Cable TV emergency band", "Satellite TV emergency band", dan "Home computer override screen" digunakan secara deskriptif untuk menggambarkan gaya tampilan.

## Merek dagang

Merek dagang berikut disebut **hanya secara deskriptif/nominatif** untuk mengidentifikasi perangkat yang disimulasikan. Tidak ada afiliasi, sponsorship, atau endorsement:

- **Trilithic, EASyPLUS, EASyCAP** — VIAVI, Inc.
- **DASDEC, DASDEC II** — Monroe Electronics, Inc.
- **SAGE, TFT (EAS 911), Gorman Redlich, HollyAnne** — pemiliknya masing-masing.
- **DirecTV, Comcast/Xfinity, Atari, Pelmorex / Alert Ready, NOAA/NWS, WarnGen** — pemiliknya masing-masing.

## Peringatan regulasi EAS

Semua nada EAS/SAME yang dapat dihasilkan simulator ini adalah nada **valid** dan **dilarang keras** disiarkan di udara TV/radio publik (lihat mis. 47 CFR §11.45 di AS dan ketentuan setara di yurisdiksi lain — termasuk Indonesia). Penggunaan hanya untuk hobi, edukasi, dan pengujian di lingkungan tertutup. Simulator ini **bukan** sistem peringatan darurat dan **bukan** penyelamat jiwa.

## Catatan AI

Sebagian kode aplikasi web dibuat dengan bantuan AI generatif (lihat layar About di aplikasi). Ide, arah kreatif, aset, dan dokumentasi berasal dari manusia.
