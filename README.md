# EAS-Builder

Kumpulan sumber daya **EAS (Emergency Alert System)** untuk membuat, meng-encode, dan mensimulasikan peringatan EAS/SAME — dalam satu repo:

| Bagian | Sumber | Deskripsi |
|---|---|---|
| [`main.html`](#aplikasi-web--easyweb) | [akuncadangans1tu-beep/easyweb](https://github.com/akuncadangans1tu-beep/easyweb) | Aplikasi web **EASyWEB** — simulator Trilithic EASyPLUS lengkap dengan SAME encoder/decoder, CGEN, dan TTS. |
| [`unity/`](#proyek-unity--easbuilder) | [VineSwingersGames/EASBuilder](https://github.com/VineSwingersGames/EASBuilder) | Proyek **Unity 2022.3** "EAS Builder" — mockup tool EAS berbasis Unity (GPL-3.0). |
| [Referensi eas.tools](#referensi-eastools) | [eas.tools](https://eas.tools/) | Suite tool web SAME encoder/decoder — acuan fitur untuk header builder, attention tone, dan ENDEC mode. |

## Struktur repo

```
EAS-Builder/
├── main.html          # Aplikasi web EASyWEB (satu file, font tertanam base64)
├── index.html         # Redirect ke main.html (untuk hosting statis/GitHub Pages)
├── tests/             # Test Node.js untuk main.html
└── unity/             # Proyek Unity EAS Builder (Assets, Packages, ProjectSettings)
```

## Aplikasi web — EASyWEB

Buka `main.html` di browser modern (tidak perlu server/build — cukup buka filenya, atau serve folder ini dengan server statis apa pun, mis. `python3 -m http.server`).

EASyWEB adalah simulator Trilithic EASyPLUS untuk yang tidak memiliki unit asli. Kemampuannya antara lain:

- **SAME encoder** — kirim peringatan dari header SAME yang dimasukkan manual, termasuk tombol RWT manual, *Short RWT*, dan *Local Access Alert*.
- **Guided SAME alert builder** — pilih originator & event, masukkan lokasi SAME 6 digit, durasi, waktu terbit (UTC), dan sender ID; *Build header* mengisi kotak header untuk ditinjau sebelum di-encode.
- **Pilihan attention tone (dari eas.tools)** — EBS/dual 853+960 Hz, NWR 1050 Hz, kombinasi keduanya, atau tanpa tone; durasi 8–25 detik (langkah 0,5 detik). Berlaku untuk encoder dan RWT manual.
- **Pre-roll screen (dari eas.tools)** — layar judul + pesan kustom (0–60 detik) sebelum halaman alert, tone, dan crawl mulai.
- **Text outline kustom (dari eas.tools)** — warna, ketebalan (0–10 px), dan gaya join (round/bevel/miter) untuk teks CGEN.
- **Premade crawl screen (dari eas.tools)** — 12 layar perangkat **asli dari text crawl generator eas.tools** (proyek EAS-Tools, GPL-3.0), diambil langsung dari situs itu: Comcast/Xfinity "EMERGENCY ALERT", DirecTV, EASyPLUS, EASyPLUS Gray, DASDEC, DASDEC (black), DASDEC (blue), Gorman Redlich EAS-1CG, Atari 800XL Override Screen, Trilithic PSC-902 (Texscan-MSI), Trilithic EASyCAP, Trilithic EASyCAP (SDI). Di atas layar premade, easyweb tidak menggambar halaman alertnya sendiri (tampilan alert sudah menjadi bagian dari layar perangkat) \u2014 hanya crawl (dan pre-roll) yang berjalan di atasnya, putih dengan outline gelap agar selalu terbaca.
- **Pilihan font CGEN** — STV5730A (EASyPLUS, bawaan), Vera Sans Bold (broadcast), Cabin (humanist, OFL), Matrix5x8 (LCD pixel), plus font sistem (monospace/sans/serif).
- **SAME decoder** — dekode dari mikrofon, stream URL, atau file audio/video yang diimpor; log peringatan lengkap.
- **CGEN (character generator)** — seperti EASyPLUS asli: semua posisi scroll, pilihan warna (termasuk tema DASDEC & EASyCAP dari scene Unity), motion blur, luma smear, dan interlacing/deinterlacing.
- **Text-to-speech** — buat pesan suara dari teks (menggunakan layanan toolkit EAS Tools; teks dan pilihan voice dikirim ke pihak ketiga tersebut), atau impor/rekam audio sendiri.
- **VTEC/AWIPS Product Normalizer (dari eas.tools)** — bersihkan produk VTEC/AWIPS teks (termasuk dari WarnGen) menjadi teks pengumuman: baca segmen P-VTEC, normalisasi jam ("1030 PM" → "10:30 PM"), opsi zona waktu, baris "Repeating...", dan format TTS-ready ala Broadcast Message Handler ("I-35" → "Interstate 35", nomor telepon dibaca per digit).
- **Phoneme Converter (dari eas.tools)** — konversi kata ↔ fonem antar notasi **VTML, Balabolka, DECtalk, dan Speechify (SPR)**, termasuk mode cross-backend; pelafalan berbasis aturan + kamus kosakata EAS.
- **Custom language & display text** — teks halaman/log/crawl sendiri per event code.
- **CAP alerts**, filter FIPS, RWT otomatis, perekaman layar, screen sharing, dan webhook Discord.
- Pilihan firmware 3.0 / 6.0 / 8.0 dan rasio aspek 4:3 / 16:9. Splash text ala EASBuilder di menu utama.

### Test

```bash
for t in tests/*.test.cjs; do node "$t"; done
```

Test memvalidasi header builder, attention tone encoder (termasuk pilihan tipe & durasi attention tone), mode alert, custom text, product normalizer, phoneme converter, dan performa perekaman. Test yang sama juga berjalan otomatis di GitHub Actions (`.github/workflows/test.yml`) pada setiap push dan pull request.

### GitHub Pages

Semuanya statis — tanpa build step. Setelah merge ke `main`: **Settings → Pages → Build and deployment → Deploy from a branch**, pilih branch `main`, folder `/ (root)`. `index.html` otomatis mengarahkan ke `main.html`, jadi situs aktif di `https://<user>.github.io/EAS-Builder/`. HTTPS aktif otomatis (dibutuhkan untuk akses mikrofon).

## Proyek Unity — EASBuilder

Folder [`unity/`](unity/) berisi proyek Unity **2022.3.62f3** (lihat `unity/ProjectSettings/ProjectVersion.txt`; README aslinya menyebut 2022.3.62f1 atau lebih baru).

Cara membuka:

1. Buka Unity Hub → *Add* → pilih folder `unity/`.
2. Buka scene di `unity/Assets/Scenes/`.
3. Skrip C# ada di `unity/Assets/Scripts/` (MainMenu, DialogWindowController, TextInput, TooltipSystem, dll.).
4. Dependensi: LeanTween dan TextMesh Pro (sudah termasuk di `Assets/` dan `Packages/`).

Proyek ini dilisensikan **GPL-3.0** — lihat [`unity/LICENSE`](unity/LICENSE).

## Referensi eas.tools

[eas.tools](https://eas.tools/) adalah suite tool web untuk SAME encoder & decoder yang menjadi acuan fitur, di antaranya:

- **SAME Encoder**: mode *Build your own EAS Header* (originator, event type, durasi, lokasi FIPS dengan pencarian county/state, sender ID) atau *Generate from EAS Header / AWIPS-VTEC product*; pilihan attention tone (EBS/Dual Frequency, NWR 1050 Hz, Pelmorex, dsb.); ENDEC mode; TTS multi-voice; timing silence; dan ekspor audio multi-format.
- **SAME Decoder**: dekode dari mikrofon/stream/file dengan opsi perekaman dan gaya teks alert ala ENDEC (DASDEC, SAGE, Trilithic EASyPLUS, dll.).

Sebagian fitur eas.tools sudah diporting ke aplikasi web repo ini (guided header builder, pilihan attention tone & durasinya, pre-roll screen, text outline, screen presets, Product Normalizer, Phoneme Converter, TTS via layanan EAS Tools). Fitur eas.tools lain yang belum diporting dan masih sekadar referensi: *Audio Splicer*, *Screen Builder* ekspor GIF/video, unggah font sendiri, gaya teks alert ala ENDEC (Burk, SAGE, TFT, dst.), dan emulasi sample rate ENDEC. Situs eas.tools sendiri adalah layanan web pihak ketiga dan tidak disertakan kodenya di repo ini.

## Lisensi & Hak Cipta

Ringkasan lengkap ada di **[`LEGAL.md`](LEGAL.md)** — inventaris komponen, lisensi font (teks lisensi di [`LICENSES/`](LICENSES/)), kebijakan merek dagang, dan peringatan regulasi EAS. Poin utama:

- [`unity/`](unity/) berlisensi **GPL-3.0** (mengikuti repo asalnya).
- Font **Cabin** (SIL OFL 1.1) dan **Bitstream Vera** (lisensi Bitstream Vera) disertakan dengan teks lisensinya.
- **Premade crawl screen** diambil langsung dari proyek open source [EAS-Tools](https://github.com/wagwan-piffting-blud/EAS-Tools) (GPL-3.0) — aset gambar asli + render kode layarnya; atribusi dan lisensi lengkap di [`LEGAL.md`](LEGAL.md).
- Merek dagang (Trilithic/EASyPLUS/EASyCAP, DASDEC, SAGE, TFT, Gorman Redlich, DirecTV, Comcast/Xfinity, Atari, dll.) adalah milik pemiliknya masing-masing; disebut tanpa afiliasi atau endorsement.
- Kode EASyWEB berasal dari repo easyweb yang tidak menyatakan lisensi formal — seluruh hak tetap pada penulis aslinya.

## Kredit

- **EASyWEB** — [akuncadangans1tu-beep/easyweb](https://github.com/akuncadangans1tu-beep/easyweb) (terima kasih kepada tim dan komunitas yang disebut di README aslinya).
- **EAS Builder (Unity)** — [VineSwingersGames/EASBuilder](https://github.com/VineSwingersGames/EASBuilder), GPL-3.0.
- **EAS Tools** — [eas.tools](https://eas.tools/) sebagai referensi fitur dan layanan TTS.
- Trilithic, EASyPLUS, dan VIAVI adalah merek milik pemiliknya masing-masing; repo ini tidak mengklaim kepemilikan atas merek tersebut.

## Disclaimer

Proyek ini hanya untuk keperluan hobi/edukasi dan **bukan** sistem peringatan nyata atau penyelamat jiwa. Semua nada EAS yang dapat dihasilkan adalah nada yang **valid** dan dapat berakibat hukum jika disiarkan di TV/radio publik. Jangan pernah mentransmisikan nada peringatan di udara publik.
