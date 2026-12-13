# DESIGN.md — ID Laravel (Astro)

Arah: **Buku catatan**. Situs ini dibaca seperti buku catatan teknis yang dirawat bertahun-tahun: daftar tulisan lebih penting daripada slogan, dan umur tulisan selalu terlihat.

Dasar kode: tema [AstroPaper](https://github.com/satnaing/astro-paper) v7.2.1 (MIT, lihat `LICENSE`), tampilan didesain ulang di atasnya.

## Pembaca dan tugas
- Developer Indonesia yang mencari jawaban Laravel/PHP dalam bahasa sendiri, sering dari mesin pencari, sering di ponsel.
- Tugas utama: menemukan satu catatan (cari judul, kategori, tahun) dan membacanya dengan yakin soal versi Laravel yang dipakai penulis.

## Struktur
- `/` adalah indeks lengkap 42 catatan per tahun (terbaru di atas), tanpa hero. Satu baris = tanggal (mono), judul (serif), kategori + penanda era Laravel (L4..L10).
- Filter: kotak cari judul (JavaScript; tanpa JS kotak disembunyikan dan daftar tetap lengkap) dan chip kategori berupa tautan sungguhan ke `/kategori/<slug>/`. Pencarian isi penuh lewat Pagefind di `/search/`.
- Artikel `/post/<slug>/`: meta satu baris, kategori, catatan umur ("Saat itu Laravel N adalah versi terbaru..."), daftar isi di samping (layar lebar), lebih lama/baru, terkait, ajakan berkontribusi, tautan "Sunting di GitHub".
- Halaman lain: `/sumber-belajar/`, `/tentang/`, `/kontak/`, `/cerita-developer/` (kosong, tidak di navigasi), `/rss.xml`.

## Tipografi
- Newsreader (variabel, serif) untuk judul dan isi (artikel 19px/1.75); JetBrains Mono untuk meta. Keduanya OFL, di-host sendiri di `public/fonts`.

## Warna
- Token di `src/styles/theme.css`. Kertas hangat `#f6f2e8`, tinta `#16150f`; satu aksen **stabilo** `--hl` (`#e4ee5e` terang, `#5d6a18` gelap) hanya sebagai latar di belakang tinta (tautan, chip aktif, hover, penanda nav aktif), tidak pernah warna teks.
- Dark mode memakai mekanisme tema AstroPaper (`data-theme`, localStorage, tanpa kedip).
- Tidak memakai merah/logo Laravel. Logo = monogram "ID". Disclaimer merek dagang tetap di footer (`src/lib/site.ts`).

## Bentuk dan gerak
- Sudut siku, garis tipis, tanpa bayangan dan kartu. Garis tinta tegas untuk header, kotak cari, footer, dan blok ajakan berkontribusi.
- Satu gerak: stabilo menyapu judul/tautan saat hover/fokus (180 ms), mati pada `prefers-reduced-motion`. Target sentuh >= 44px di ponsel.
- Blok kode tetap gelap di kedua tema (night-owl).

## Era Laravel
`src/lib/era.ts`: Laravel 4 sebelum 2015-02-04; 5 sampai 2019-09-02; 6, 7, 8, 9, 10 dari rilis pertama masing-masing. Perkiraan versi terbaru pada tanggal tulis, bukan versi yang disebut artikel. Batas L4/L5 dan L5/L6 dari ingatan (**asumsi**), L6+ dari rilis GitHub laravel/framework. Tambah era baru sebelum artikel yang lebih baru dari L10 masuk.

## Statis di Cloudflare (gratis)
- Dilayani sebagai aset statis Cloudflare Workers (Workers Builds); `wrangler.jsonc` menunjuk ke `dist`, `not_found_handling: 404-page`. Build command `npm run build` (astro check, astro build, indeks Pagefind). Node dipin di `.node-version` (22; image Workers Builds memasang 22.23.4, Astro 7 butuh >= 22.23.4). URL tanpa slash dialihkan 307 ke versi bergaris miring.
- `trailingSlash: "always"` + `build.format: "directory"`: URL `/post/<slug>/` identik dengan 42 URL situs lama (dibandingkan dengan sitemap live), jadi peringkat dan tautan masuk tidak berubah.
- `public/_redirects`: `/arsip`, `/about`, `/contact`, `/blog/feed.atom`, `/feed.atom`, `/post/categories/*`. `public/google5a8bee822df35755.html` = verifikasi Search Console.
- Batas gratis Pages: 20.000 berkas/situs, 25 MiB/berkas, 1 build bersamaan. Saat ini ±190 berkas, 7 MB.
- 28 gambar lama (Dropbox 2013-2015) sudah hilang; tempatnya tampil sebagai kotak "Gambar tidak tersedia" (`remarkMissingImage`).
